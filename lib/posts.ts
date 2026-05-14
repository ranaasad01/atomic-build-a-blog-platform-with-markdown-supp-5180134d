import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Post, PostMeta, PostFrontmatter } from "./types";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

function estimateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR);
  return files
    .filter(function (f) {
      return f.endsWith(".md") || f.endsWith(".mdx");
    })
    .map(function (f) {
      return f.replace(/\.(md|mdx)$/, "");
    });
}

export function getPostBySlug(slug: string): Post | null {
  const mdPath = path.join(POSTS_DIR, slug + ".md");
  const mdxPath = path.join(POSTS_DIR, slug + ".mdx");
  let filePath: string | null = null;
  if (fs.existsSync(mdPath)) {
    filePath = mdPath;
  } else if (fs.existsSync(mdxPath)) {
    filePath = mdxPath;
  }
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const parsed = matter(raw);
  const frontmatter = parsed.data as PostFrontmatter;
  const content = parsed.content;
  const readingTime = estimateReadingTime(content);

  return { slug, frontmatter, content, readingTime };
}

export function getAllPosts(): PostMeta[] {
  const slugs = getAllPostSlugs();
  const posts: PostMeta[] = [];
  for (const slug of slugs) {
    const post = getPostBySlug(slug);
    if (post) {
      posts.push({ slug, frontmatter: post.frontmatter, readingTime: post.readingTime });
    }
  }
  posts.sort(function (a, b) {
    return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime();
  });
  return posts;
}

export function getFeaturedPost(): PostMeta | null {
  const posts = getAllPosts();
  const featured = posts.find(function (p) {
    return p.frontmatter.featured;
  });
  return featured ?? posts[0] ?? null;
}

export function getPostsByTag(tag: string): PostMeta[] {
  const all = getAllPosts();
  return all.filter(function (p) {
    return p.frontmatter.tags.map(function (t) {
      return t.toLowerCase();
    }).includes(tag.toLowerCase());
  });
}

export function getAllTags(): { tag: string; count: number }[] {
  const posts = getAllPosts();
  const tagMap: Record<string, number> = {};
  for (const p of posts) {
    for (const t of p.frontmatter.tags) {
      tagMap[t] = (tagMap[t] ?? 0) + 1;
    }
  }
  const result = Object.entries(tagMap).map(function (entry) {
    return { tag: entry[0], count: entry[1] };
  });
  result.sort(function (a, b) {
    return b.count - a.count;
  });
  return result;
}

export function searchPosts(query: string): PostMeta[] {
  const q = query.toLowerCase().trim();
  if (!q) return getAllPosts();
  return getAllPosts().filter(function (p) {
    const title = p.frontmatter.title.toLowerCase();
    const excerpt = p.frontmatter.excerpt.toLowerCase();
    const author = p.frontmatter.author.toLowerCase();
    const tags = p.frontmatter.tags.map(function (t) {
      return t.toLowerCase();
    });
    return (
      title.includes(q) ||
      excerpt.includes(q) ||
      author.includes(q) ||
      tags.some(function (t) {
        return t.includes(q);
      })
    );
  });
}

export function getAdjacentPosts(slug: string): {
  prev: PostMeta | null;
  next: PostMeta | null;
} {
  const posts = getAllPosts();
  const idx = posts.findIndex(function (p) {
    return p.slug === slug;
  });
  return {
    prev: idx < posts.length - 1 ? posts[idx + 1] : null,
    next: idx > 0 ? posts[idx - 1] : null,
  };
}
