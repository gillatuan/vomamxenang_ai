import { Box, Container, Typography } from "@mui/material";
import { notFound } from "next/navigation";
import { cache } from "react";
import { homeDesign } from "@/app/home-design";
import { PostImageGallery } from "@/components/ContentGallery";
import { Footer } from "@/components/Footer";
import { PublicHeader } from "@/components/PublicHeader";
import RichTextContent from "@/components/RichTextContent";
import { SeoBreadcrumbs } from "@/components/SeoBreadcrumbs";
import { ServiceConversion } from "@/components/ServiceConversion";
import { forkliftTirePressingPostId, forkliftTirePressingPath } from "@/lib/content-seo";
import { contentJsonLd, contentMetadata, getPublicSeoItem } from "@/lib/public-seo";

const getPost = cache(() => getPublicSeoItem("posts", forkliftTirePressingPostId));

export async function generateMetadata() {
  const post = await getPost();
  return post ? contentMetadata(post, "blog") : { robots: { index: false } };
}

export default async function Page() {
  const post = await getPost();
  if (!post) notFound();

  return (
    <>
      <PublicHeader />
      <Box component="main" sx={{ bgcolor: homeDesign.colors.surface, py: { xs: 5, md: 9 } }}>
        <Container maxWidth={false} sx={{ maxWidth: homeDesign.containerWidth }}>
          <SeoBreadcrumbs items={[
            { name: "Trang chủ", path: "/" },
            { name: "Dịch vụ", path: "/services" },
            { name: post.title || "Ép vỏ xe nâng", path: forkliftTirePressingPath },
          ]} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: contentJsonLd(post, "blog") }} />
          <Box component="article" sx={{ maxWidth: 850 }}>
            <Typography component="h1" sx={{ mt: 2, mb: 3, fontSize: { xs: "2.1rem", md: "3.2rem" }, fontWeight: 750 }}>
              {post.title}
            </Typography>
            {(post.seo?.imageUrl || Boolean(post.galleryImageUrls?.length)) && (
              <PostImageGallery images={post.galleryImageUrls} src={post.seo?.imageUrl}
                alt={post.seo?.imageAlt || post.title || "Ép vỏ xe nâng"} kind="post"
                priority sx={{ aspectRatio: "16 / 9", mb: 3, borderRadius: 2 }} />
            )}
            <RichTextContent value={post.content} />
          </Box>
          <ServiceConversion service={post.title || "Dịch vụ ép vỏ xe nâng"} />
        </Container>
      </Box>
      <Footer />
    </>
  );
}
