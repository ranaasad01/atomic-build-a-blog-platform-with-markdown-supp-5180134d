---
title: "Getting Started with Next.js 14 App Router"
excerpt: "A comprehensive guide to building modern web applications with Next.js 14's App Router, server components, and the new data fetching patterns."
date: "2024-01-15"
author: "Alex Morgan"
authorImage: "/images/author-alex-morgan.jpg"
tags: ["Next.js", "React", "Web Development"]
featured: true
coverImage: "/images/nextjs-app-router-guide.jpg"
---

# Getting Started with Next.js 14 App Router

Next.js 14 introduces a powerful new paradigm for building React applications. The App Router, built on React Server Components, fundamentally changes how we think about data fetching, layouts, and rendering strategies.

## What is the App Router?

The App Router is Next.js's new routing system that lives in the `app/` directory. Unlike the Pages Router, it embraces React Server Components by default, meaning your components run on the server unless you explicitly opt into client-side rendering.

```tsx
// app/page.tsx — Server Component by default
export default async function HomePage() {
  const data = await fetch('https://api.example.com/posts');
  const posts = await data.json();

  return (
    <main>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </main>
  );
}
```

## Key Concepts

### Server Components vs Client Components

Server Components are the default in the App Router. They can:
- Fetch data directly without useEffect
- Access backend resources securely
- Reduce JavaScript bundle size

Client Components need the `"use client"` directive:

```tsx
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

### Layouts and Nested Routing

The App Router supports nested layouts that persist across route changes:

```
app/
  layout.tsx        ← Root layout (always rendered)
  page.tsx          ← Home page
  blog/
    layout.tsx      ← Blog layout (rendered for all /blog/* routes)
    page.tsx        ← Blog listing
    [slug]/
      page.tsx      ← Individual post
```

### Data Fetching Patterns

Next.js 14 extends the native `fetch` API with caching and revalidation:

```tsx
// Static data (cached indefinitely)
const data = await fetch('/api/posts', { cache: 'force-cache' });

// Dynamic data (never cached)
const data = await fetch('/api/posts', { cache: 'no-store' });

// Revalidated every 60 seconds
const data = await fetch('/api/posts', { next: { revalidate: 60 } });
```

## Setting Up Your First App Router Project

```bash
npx create-next-app@latest my-app --typescript --tailwind --app
cd my-app
npm run dev
```

## generateStaticParams for SSG

For dynamic routes, use `generateStaticParams` to pre-render pages at build time:

```tsx
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
```

## Conclusion

The App Router represents a significant evolution in how we build React applications. By embracing server-first rendering and React Server Components, Next.js 14 enables faster, more efficient applications with less client-side JavaScript.

Start small — migrate one route at a time if you're coming from the Pages Router, and gradually adopt the new patterns as you become comfortable with the mental model.
