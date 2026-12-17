"use client";
import ContentSeoFields from "@/components/ContentSeoFields";
import type { SeoMetadata } from "@/lib/api-client";
import RichTextEditor from "@/components/RichTextEditor";
import RichTextContent from "@/components/RichTextContent";
import { ContentImage } from "@/components/ContentImage";
import { serviceContentPath } from "@/lib/content-seo";
import { richTextPlain } from "@/lib/rich-text";
import { ImageUploadField, PendingImage } from "@/components/admin/ImageUploadField";
import { GalleryUploadField, uploadContentImage, uploadGallery, type GalleryImage } from "@/components/admin/GalleryUploadField";

import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Tab, Tabs, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { AdminGridState } from "@/components/admin/AdminGridState";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ContentStatus, Post, postsAPI } from "@/lib/api-client";

type PostForm = { slug: string; seo: SeoMetadata; title: string; excerpt: string; content: string; videoUrl: string; status: ContentStatus };
const emptyForm: PostForm = { slug: "", seo: {}, title: "", excerpt: "", content: "", videoUrl: "", status: "DRAFT" };

export default function PostsAdminPage() {
  const [section, setSection] = useState<"posts" | "services">("posts");
  const [rows, setRows] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Post | null>(null);
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<Post | null>(null);
  const [form, setForm] = useState<PostForm>(emptyForm);
  const [pendingImage, setPendingImage] = useState<PendingImage | null>(null);

  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [saving, setSaving] = useState(false);

  const changeImage = (image: PendingImage | null) => {
    setPendingImage(image);
    if (!image) setForm(current => ({ ...current, seo: { ...current.seo, imageUrl: "" } }));
  };

  const load = () => {
    setLoading(true);
    setError(null);
    postsAPI.getAllAdmin().then((response) => setRows(response.data)).catch(() => setError("Không thể tải danh sách bài viết.")).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const openEditor = (post?: Post) => {
    setPendingImage(null);
    setGallery(post?.galleryImageUrls ?? []);
    setEditing(post ?? null);
    setForm(post ? { slug: post.slug || "", seo: post.seo || {}, title: post.title, excerpt: post.excerpt ?? "", content: post.content, videoUrl: post.videoUrl ?? "", status: post.status ?? "PUBLISHED" } : emptyForm);
    setOpen(true);
  };

  const save = async (status: ContentStatus) => {
    if (saving) return;
    if (!form.title.trim() || !richTextPlain(form.content.trim())) {
      setError("Vui lòng nhập tiêu đề và nội dung bài viết.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const imageUrl = pendingImage ? await uploadContentImage(pendingImage.file) : form.seo.imageUrl || "";
      const galleryImageUrls = await uploadGallery(gallery);
      const data = { slug: form.slug, seo: { ...form.seo, imageUrl, keywords: (form.seo.keywords || []).map(word => word.trim()).filter(Boolean) }, title: form.title.trim(), excerpt: form.excerpt.trim(), content: form.content.trim(), videoUrl: form.videoUrl.trim() || undefined, status, galleryImageUrls };
      if (editing) await postsAPI.update(editing.id, data); else await postsAPI.create(data);
      setOpen(false);
      setPendingImage(null);
      load();
    } catch (error: any) { setError(error.response?.data?.message || "Không thể lưu bài viết."); }
    finally { setSaving(false); }
  };

  const changeStatus = async (post: Post) => {
    const currentStatus = post.status ?? "PUBLISHED";
    try {
      await postsAPI.update(post.id, { status: currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED" });
      load();
    } catch { setError("Không thể cập nhật trạng thái bài viết."); }
  };

  const remove = async (id: string) => {
    if (!window.confirm("Xóa bài viết này?")) return;
    try { await postsAPI.delete(id); load(); } catch { setError("Không thể xóa bài viết."); }
  };

  const columns: GridColDef<Post>[] = [
    { field: "image", headerName: "Image", width: 100, sortable: false, filterable: false, renderCell: (params: GridRenderCellParams<Post>) =>
      params.row.seo?.imageUrl ? <ContentImage src={params.row.seo.imageUrl} alt={params.row.seo.imageAlt || params.row.title} kind="post" sx={{ width: 64, height: 48, borderRadius: 1 }} /> : <Box component="span" sx={{ color: "text.secondary", fontSize: 12 }}>Chưa có ảnh</Box>
    },
    { field: "title", headerName: "Tiêu đề", flex: 1.4 },
    // { field: "content", headerName: "Nội dung", flex: 2.4, valueGetter: (_, row) => richTextPlain(row.content).slice(0, 180) },
    { field: "status", headerName: "Trạng thái", width: 130, renderCell: (params: GridRenderCellParams<Post>) => {
      const status = params.row.status ?? "PUBLISHED";
      return <Chip size="small" label={status === "PUBLISHED" ? "Đã publish" : "Nháp"} color={status === "PUBLISHED" ? "success" : "default"} />;
    } },
    { field: "actions", headerName: "Thao tác", sortable: false, width: 310, renderCell: (params: GridRenderCellParams<Post>) => {
      const status = params.row.status ?? "PUBLISHED";
      return <>
        <Button size="small" startIcon={<VisibilityIcon />} onClick={() => setViewing(params.row)}>Xem</Button>
        <Button size="small" color={status === "DRAFT" ? "success" : "inherit"} onClick={() => changeStatus(params.row)}>{status === "DRAFT" ? "Publish" : "Về nháp"}</Button>
        <IconButton aria-label="Sửa" onClick={() => openEditor(params.row)}><EditIcon /></IconButton>
        <IconButton aria-label="Xóa" color="error" onClick={() => remove(params.row.id)}><DeleteIcon /></IconButton>
      </>;
    } },
  ];

  const services = section === "services";
  const visibleRows = rows.filter(row => Boolean(serviceContentPath(row.id)) === services);

  return <Box>
    <AdminPageHeader title={services ? "Dịch vụ" : "Bài viết"} actions={!services && <Button variant="contained" startIcon={<AddIcon />} onClick={() => openEditor()}>Tạo bài viết</Button>} />
    <Tabs value={section} onChange={(_, value) => setSection(value)} aria-label="Chuyên mục nội dung" sx={{ mb: 2 }}>
      <Tab value="posts" label="Bài viết" />
      <Tab value="services" label="Dịch vụ" />
    </Tabs>
    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
    <AdminGridState loading={loading} error={Boolean(error)} empty={!loading && !error && !visibleRows.length} />
    {!loading && !error && visibleRows.length > 0 && <DataGrid autoHeight rows={visibleRows} columns={columns} rowHeight={64} disableRowSelectionOnClick />}
    <Dialog open={open} onClose={saving ? undefined : () => setOpen(false)} maxWidth="md" fullWidth>
      <DialogTitle>{services ? "Chỉnh sửa dịch vụ" : editing ? "Chỉnh sửa bài viết" : "Tạo bài viết"}</DialogTitle>
      <DialogContent>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <TextField autoFocus required fullWidth label="Tiêu đề" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} sx={{ mt: 1, mb: 2 }} />
        <TextField fullWidth multiline label="Tóm tắt" value={form.excerpt}
          onChange={event => setForm(current => ({ ...current, excerpt: event.target.value }))} sx={{ mb: 2 }} />
        <Box sx={{ mb: 2 }}>
          <ImageUploadField key={editing?.id || "new-post"} label="Ảnh bài viết" value={form.seo.imageUrl || ""} onChange={changeImage} />
          <GalleryUploadField images={gallery} onChange={setGallery} />
        </Box>
        <ContentSeoFields id={editing?.id} kind="blog" title={form.title} content={form.content} slug={form.slug} seo={form.seo} onChange={(data) => setForm(current => ({ ...current, ...data }))} onContentChange={(content) => setForm(current => ({ ...current, content }))} />
        <RichTextEditor label="Nội dung" value={form.content} onChange={(content) => setForm({ ...form, content })} enableMedia />
        <TextField fullWidth label="Video URL (không bắt buộc)" value={form.videoUrl} onChange={(event) => setForm({ ...form, videoUrl: event.target.value })} />
      </DialogContent>
      <DialogActions>
        <Button disabled={saving} onClick={() => setOpen(false)}>Hủy</Button>
        <Button variant="outlined" disabled={saving} onClick={() => save("DRAFT")}>Lưu nháp</Button>
        <Button variant="contained" disabled={saving} onClick={() => save("PUBLISHED")}>Publish</Button>
      </DialogActions>
    </Dialog>
    <Dialog open={Boolean(viewing)} onClose={() => setViewing(null)} maxWidth="md" fullWidth>
      <DialogTitle>{viewing?.title}</DialogTitle>
      <DialogContent>{viewing?.seo?.imageUrl && <ContentImage src={viewing.seo.imageUrl} alt={viewing.seo.imageAlt || viewing.title} kind="post" sx={{ maxHeight: 320, objectFit: "contain", mb: 2 }} />}<RichTextContent value={viewing?.content} />{viewing?.videoUrl && <Box sx={{ mt: 2 }}><a href={viewing.videoUrl} target="_blank" rel="noreferrer">Mở video đính kèm</a></Box>}</DialogContent>
      <DialogActions><Button onClick={() => setViewing(null)}>Đóng</Button><Button variant="contained" onClick={() => { if (viewing) { setViewing(null); openEditor(viewing); } }}>Chỉnh sửa</Button></DialogActions>
    </Dialog>
  </Box>;
}
