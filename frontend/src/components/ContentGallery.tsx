"use client";

import { Box, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useState, type ComponentProps, type ReactNode } from "react";
import { ContentImage } from "@/components/ContentImage";
import { ProductImage } from "@/components/ProductImage";

type GalleryProps = { images?: string[] };

function Gallery({ cover, images = [], renderImage }: GalleryProps & {
  cover?: string | null;
  renderImage: (src: string | undefined, index: number) => ReactNode;
}) {
  const slides = [...new Set([cover, ...images].map(url => url?.trim()).filter((url): url is string => Boolean(url)))];
  const [selected, setSelected] = useState(0);
  const index = selected < slides.length ? selected : 0;
  const image = renderImage(slides[index], index);
  if (slides.length < 2) return image;

  const move = (step: number) => setSelected((index + step + slides.length) % slides.length);

  return <Box role="group" aria-label="Album ảnh" sx={{ position: "relative" }}>
    {image}
    <Box sx={{ position: "absolute", inset: "50% 8px auto", transform: "translateY(-50%)", display: "flex", justifyContent: "space-between", pointerEvents: "none" }}>
      <IconButton aria-label="Ảnh trước" onClick={() => move(-1)} sx={controlStyle}><ChevronLeftIcon /></IconButton>
      <IconButton aria-label="Ảnh tiếp theo" onClick={() => move(1)} sx={controlStyle}><ChevronRightIcon /></IconButton>
    </Box>
    <Typography component="span" aria-live="polite" aria-atomic="true" sx={{
      position: "absolute", bottom: 8, left: 8, px: 1, py: .25, borderRadius: 1, bgcolor: "rgba(0,0,0,.72)", color: "white", fontSize: ".75rem",
    }}>
      Ảnh {index + 1}/{slides.length}
    </Typography>
  </Box>;
}

const controlStyle = {
  pointerEvents: "auto", bgcolor: "rgba(0,0,0,.72)", color: "white",
  "&:hover, &.Mui-focusVisible": { bgcolor: "rgba(0,0,0,.9)" },
};

export function PostImageGallery({ images, ...props }: GalleryProps & ComponentProps<typeof ContentImage>) {
  return <Gallery cover={props.src} images={images} renderImage={(src, index) =>
    <ContentImage key={src} {...props} src={src} alt={index ? `${props.alt} – ảnh ${index + 1}` : props.alt} priority={props.priority && index === 0} />
  } />;
}

export function ProductImageGallery({ images, ...props }: GalleryProps & ComponentProps<typeof ProductImage>) {
  return <Gallery cover={props.src} images={images} renderImage={(src, index) =>
    <ProductImage key={src} {...props} src={src} alt={index ? `${props.alt} – ảnh ${index + 1}` : props.alt} priority={props.priority && index === 0} />
  } />;
}
