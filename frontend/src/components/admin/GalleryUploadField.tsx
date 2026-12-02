"use client";

import { Alert, Box, Button, IconButton, Stack, Typography } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useEffect, useState } from "react";
import apiClient from "@/lib/api";

export type GalleryImage = string | File;

const galleryLimit = 12;
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const uploadedImages = new WeakMap<File, Promise<string>>();

export function uploadContentImage(file: File): Promise<string> {
  const previous = uploadedImages.get(file);
  if (previous) return previous;
  const body = new FormData();
  body.append("file", file, file.name);
  const upload = apiClient.post<{ url: string }>("/admin/media/image", body, {
    headers: { "Content-Type": undefined },
    transformRequest: [(data) => data],
  }).then(({ data }) => data.url).catch(error => {
    uploadedImages.delete(file);
    throw error;
  });
  uploadedImages.set(file, upload);
  return upload;
}

export async function uploadGallery(images: GalleryImage[]) {
  const urls: string[] = [];
  for (const image of images) {
    urls.push(typeof image === "string" ? image : await uploadContentImage(image));
  }
  return urls;
}

function GalleryThumbnail({ image, index }: { image: GalleryImage; index: number }) {
  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (typeof image === "string") return;
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);
  return <Box component="img" src={(typeof image === "string" ? image : preview) || undefined}
    alt={`Ảnh album ${index + 1}`} sx={{ width: 80, height: 80, objectFit: "cover", borderRadius: 1 }} />;
}

export function GalleryUploadField({ images, onChange }: {
  images: GalleryImage[];
  onChange: (images: GalleryImage[]) => void;
}) {
  const [error, setError] = useState("");
  const append = (files: File[]) => {
    if (!files.length) return;
    if (images.length + files.length > galleryLimit) {
      setError(`Album hỗ trợ tối đa ${galleryLimit} ảnh.`);
      return;
    }
    if (files.some(file => !allowedTypes.includes(file.type) || file.size > 4 * 1024 * 1024)) {
      setError("Chọn ảnh JPG, PNG hoặc WebP, tối đa 4 MB mỗi ảnh.");
      return;
    }
    setError("");
    onChange([...images, ...files]);
  };

  return <Stack spacing={1} sx={{ mt: 2 }}>
    <Typography fontWeight={700}>Album ảnh</Typography>
    <Box>
      <Button component="label" variant="outlined" disabled={images.length >= galleryLimit}>
        Chọn nhiều ảnh
        <input hidden type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={event => {
          append(Array.from(event.currentTarget.files ?? []));
          event.currentTarget.value = "";
        }} />
      </Button>
    </Box>
    <Typography variant="caption" color="text.secondary">Ảnh album hiển thị sau ảnh đại diện theo thứ tự đã chọn.</Typography>
    {error && <Alert severity="error">{error}</Alert>}
    <Stack direction="row" flexWrap="wrap" gap={1}>
      {images.map((image, index) => <Box key={`${typeof image === "string" ? image : image.name}-${index}`} sx={{ position: "relative" }}>
        <GalleryThumbnail image={image} index={index} />
        <IconButton size="small" aria-label={`Xóa ảnh album ${index + 1}`}
          onClick={() => { setError(""); onChange(images.filter((_, position) => position !== index)); }}
          sx={{ position: "absolute", top: 0, right: 0, bgcolor: "background.paper", "&:hover": { bgcolor: "background.paper" } }}>
          <DeleteOutlineIcon fontSize="small" />
        </IconButton>
      </Box>)}
    </Stack>
  </Stack>;
}
