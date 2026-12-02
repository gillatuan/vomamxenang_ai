import { contentPath, forkliftTirePressingPath, forkliftTirePressingPostId } from "@/lib/content-seo";
import { topicProducts } from '@/lib/seo/category-seo';
import type { Product } from '@/lib/api-client';
import { getPublicRims, getPublicSeoItem } from '@/lib/public-seo';
import { rimPath } from '@/lib/seo/rim-seo';
import { uniqueProductSizes } from '@/lib/seo/size-seo';
import { publicCases } from '@/lib/case-studies';
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-config";

const apiUrl = (process.env.NEXT_PUBLIC_API_BASE || process.env.NEXT_PUBLIC_BACKEND_URL || "https://vomamxenang-backend.vercel.app/api/v1").replace(/\/$/, "");

async function load(path: string): Promise<Array<{ id: string; slug?: string; createdAt?: string; seo?: { robots?: string } }>> {
  const response = await fetch(`${apiUrl}/${path}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Sitemap source unavailable: ${path}`);
  return response.json();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Keep static and healthy sections crawlable even when a nonessential API
  // source times out. Never generate guessed URLs for unavailable products.
  const sources = await Promise.allSettled([load("products"), load("posts"), getPublicRims(), publicCases(), getPublicSeoItem("posts", forkliftTirePressingPostId)]);
  for (const [i, result] of sources.entries()) {
    if (result.status === "rejected") console.error("[sitemap] Source unavailable:", ["products", "posts", "rims", "cases", "tire pressing service"][i]);
  }
  const products = sources[0].status === "fulfilled" ? sources[0].value : [];
  const posts = sources[1].status === "fulfilled" ? sources[1].value : [];
  const rims = sources[2].status === "fulfilled" ? sources[2].value : [];
  const cases = sources[3].status === "fulfilled" ? sources[3].value : [];
  const service = sources[4].status === "fulfilled" ? sources[4].value : null;
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/products`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.8 },
    ...(service && !service.seo?.robots?.includes("noindex") ? [
      { url: siteUrl + forkliftTirePressingPath, lastModified: service.createdAt, changeFrequency: "monthly" as const, priority: 0.9 },
    ] : []),
    { url: `${siteUrl}/services/thay-vo-xe-nang`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/lien-he`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/cong-viec-da-lam`, changeFrequency: "weekly", priority: 0.85 },
    ...cases.map(item => ({ url: `${siteUrl}/cong-viec-da-lam/${item.slug}`, lastModified: item.completedAt || item.createdAt, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...(['vo-xe-nang', 'lop-dac-xe-nang', 'mam-xe-nang'] as const).filter(slug => topicProducts(slug, products as Product[]).length || slug === 'mam-xe-nang' && rims.length).map(slug => ({ url: `${siteUrl}/${slug}`, changeFrequency: 'weekly' as const, priority: 0.9 })),
    ...rims.map(rim => ({ url: siteUrl + rimPath(rim), lastModified: rim.createdAt, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...uniqueProductSizes(products as Product[]).map(({ slug }) => ({ url: `${siteUrl}/kich-thuoc/${slug}`, changeFrequency: 'daily' as const, priority: 0.85 })),
    ...products.filter(item => !item.seo?.robots?.includes("noindex")).map((item) => ({ url: `${siteUrl}/products/${encodeURIComponent(item.slug || item.id)}`, lastModified: item.createdAt, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...posts.filter(item => item.id !== forkliftTirePressingPostId && !item.seo?.robots?.includes("noindex")).map((item) => ({ url: siteUrl + contentPath(item, "blog"), lastModified: item.createdAt, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
