import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export interface InsightPostMeta {
  slug: string;
  title: string;
  date: string;
  formattedDate: string;
  category: string;
  readTime: string;
  excerpt: string;
  author: string;
}

export interface InsightPost extends InsightPostMeta {
  contentHtml: string;
}

const INSIGHTS_DIR = path.join(process.cwd(), "content", "insights");

function formatDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function getInsightSlugs(): string[] {
  if (!fs.existsSync(INSIGHTS_DIR)) return [];
  return fs
    .readdirSync(INSIGHTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getAllInsights(): InsightPostMeta[] {
  const slugs = getInsightSlugs();
  const posts = slugs.map((slug) => {
    const filePath = path.join(INSIGHTS_DIR, `${slug}.md`);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data } = matter(raw);
    const date = String(data.date || "");
    return {
      slug,
      title: String(data.title || slug),
      date,
      formattedDate: formatDate(date),
      category: String(data.category || "Advisory"),
      readTime: String(data.readTime || "5 min read"),
      excerpt: String(data.excerpt || ""),
      author: String(data.author || "Valueforth Advisory"),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getInsightBySlug(slug: string): InsightPost | null {
  const filePath = path.join(INSIGHTS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const date = String(data.date || "");
  const contentHtml = marked.parse(content, { async: false }) as string;

  return {
    slug,
    title: String(data.title || slug),
    date,
    formattedDate: formatDate(date),
    category: String(data.category || "Advisory"),
    readTime: String(data.readTime || "5 min read"),
    excerpt: String(data.excerpt || ""),
    author: String(data.author || "Valueforth Advisory"),
    contentHtml,
  };
}
