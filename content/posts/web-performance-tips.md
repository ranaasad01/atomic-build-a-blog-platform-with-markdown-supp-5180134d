---
title: "Web Performance Optimization: A Practical Guide"
excerpt: "Actionable techniques to improve Core Web Vitals, reduce bundle sizes, optimize images, and deliver faster experiences to your users."
date: "2024-02-18"
author: "Alex Morgan"
authorImage: "/images/author-alex-morgan.jpg"
tags: ["Performance", "Web Development", "Core Web Vitals"]
featured: false
coverImage: "/images/web-performance-optimization.jpg"
---

# Web Performance Optimization: A Practical Guide

Performance is a feature. Studies consistently show that every 100ms of latency costs conversion rates, and users abandon sites that take more than 3 seconds to load. Here's how to build fast.

## Understanding Core Web Vitals

Google's Core Web Vitals are the key metrics to optimize:

| Metric | What it measures | Good threshold |
|--------|-----------------|----------------|
| LCP | Largest Contentful Paint | < 2.5s |
| FID/INP | Interaction to Next Paint | < 200ms |
| CLS | Cumulative Layout Shift | < 0.1 |

## Image Optimization

Images are typically the largest assets on a page. Next.js's `<Image>` component handles most of this automatically:

```tsx
import Image from 'next/image';

export function HeroImage() {
  return (
    <Image
      src="/images/hero.jpg"
      alt="Hero image"
      width={1200}
      height={600}
      priority // Preload above-the-fold images
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,..."
    />
  );
}
```

Key image optimization techniques:
- Use WebP or AVIF formats (40-50% smaller than JPEG)
- Serve appropriately sized images with `srcset`
- Lazy load below-the-fold images
- Always specify `width` and `height` to prevent layout shift

## JavaScript Bundle Optimization

### Code Splitting

Next.js automatically code-splits by route. For large components, use dynamic imports:

```tsx
import dynamic from 'next/dynamic';

// Only load the chart library when needed
const Chart = dynamic(() => import('./Chart'), {
  loading: () => <ChartSkeleton />,
  ssr: false, // Skip server-side rendering for client-only libs
});
```

### Analyzing Your Bundle

```bash
npm install @next/bundle-analyzer
```

```javascript
// next.config.mjs
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer({});
```

```bash
ANALYZE=true npm run build
```

## Font Optimization

Use `next/font` to eliminate layout shift and reduce font loading time:

```tsx
import { Inter, Merriweather } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const merriweather = Merriweather({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-merriweather',
});
```

## Caching Strategies

### HTTP Caching Headers

```typescript
// app/api/posts/route.ts
export async function GET() {
  const posts = await getPosts();
  return Response.json(posts, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
```

### React Cache

```typescript
import { cache } from 'react';

// Deduplicate requests within a single render pass
export const getPost = cache(async (slug: string) => {
  return await db.post.findUnique({ where: { slug } });
});
```

## Reducing Layout Shift (CLS)

Common causes of layout shift and how to fix them:

```tsx
// Bad: Image without dimensions causes layout shift
<img src="/hero.jpg" alt="Hero" />

// Good: Reserve space with explicit dimensions
<Image src="/hero.jpg" alt="Hero" width={1200} height={600} />

// Bad: Dynamic content inserted above existing content
// Good: Reserve space with skeleton loaders
<div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
```

## Measuring Performance

Use Lighthouse in Chrome DevTools, or the `web-vitals` library:

```typescript
import { onCLS, onFID, onLCP } from 'web-vitals';

function sendToAnalytics(metric) {
  const body = JSON.stringify(metric);
  navigator.sendBeacon('/api/analytics', body);
}

onCLS(sendToAnalytics);
onFID(sendToAnalytics);
onLCP(sendToAnalytics);
```

## Conclusion

Performance optimization is an ongoing process, not a one-time task. Start by measuring with real user data, identify your biggest bottlenecks, fix them, and measure again. Focus on Core Web Vitals — they directly impact both user experience and search rankings.
