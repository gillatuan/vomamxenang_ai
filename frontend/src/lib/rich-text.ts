import sanitizeHtml from "sanitize-html";
import { marked } from "marked";

function safeMediaSource(src: string = "") {
  if (src.startsWith("/") && !src.startsWith("//") && !src.includes("\\")) return true;
  try { return new URL(src).protocol === "https:"; } catch { return false; }
}

// Accept existing plain text/Markdown as well as HTML saved by the editor.
export function richTextHtml(value: string = "") {
  return sanitizeHtml(marked.parse(value, { async: false, breaks: true }), {
    allowedTags: ["p", "br", "strong", "b", "em", "i", "u", "s", "h2", "h3", "h4", "ul", "ol", "li", "blockquote", "pre", "code", "hr", "table", "thead", "tbody", "tr", "th", "td", "a", "figure", "figcaption", "img", "video"],
    allowedAttributes: {
      a: ["href", "title", "rel"], ol: ["start"], th: ["scope"],
      img: ["src", "alt", "loading", "decoding"],
      video: ["src", "poster", "controls", "preload", "playsinline"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
      img: (_tag, attrs) => ({ tagName: "img", attribs: { ...attrs, loading: "lazy", decoding: "async" } }),
      video: (_tag, attrs) => ({
        tagName: "video",
        attribs: { ...attrs, ...(attrs.poster && !safeMediaSource(attrs.poster) ? { poster: "" } : {}), controls: "", preload: "metadata", playsinline: "" },
      }),
    },
    exclusiveFilter: frame => ["img", "video"].includes(frame.tag) && !safeMediaSource(frame.attribs.src),
  });
}

export function richTextPlain(value: string = "") {
  const html = richTextHtml(value).replace(/<\/(?:p|h[2-4]|li|blockquote|td|th)>|<br\s*\/?\s*>/gi, " ");
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").trim();
}

export const richTextStyles = {
  overflowWrap: "anywhere",
  lineHeight: 1.8,
  "& p": { my: 1 },
  "& a": { color: "primary.main", textDecoration: "underline" },
  "& blockquote": { borderLeft: "3px solid", borderColor: "divider", pl: 2, ml: 0 },
  "& table": { width: "100%", borderCollapse: "separate", borderSpacing: 0, my: 2, border: "1px solid", borderColor: "divider", borderRadius: 3, overflow: "hidden", bgcolor: "background.paper" },
  "& th, & td": { px: { xs: 1, sm: 2.5 }, py: 1.5, borderBottom: "1px solid", borderColor: "divider", textAlign: "start" },
  "& tr:first-of-type:has(th[scope=col])": { bgcolor: "#17324d", color: "white" },
  "& td": { fontWeight: 700, fontVariantNumeric: "tabular-nums" },
  "& th p, & td p": { m: 0 },
  "& pre": { bgcolor: "action.hover", p: 2, overflowX: "auto" },
  "& figure": { m: "24px 0" },
  "& figure img": { display: "block", width: "100%", height: "auto", borderRadius: 2 },
  "& img": { display: "block", width: "100%", height: "auto" },
  "& video": { display: "block", width: "100%", maxHeight: "75vh", bgcolor: "black", borderRadius: 2 },
  "& figcaption": { mt: 1, color: "text.secondary", fontSize: 14 },
};
