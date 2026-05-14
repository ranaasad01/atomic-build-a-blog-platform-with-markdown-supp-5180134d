export interface PostFrontmatter {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorImage?: string;
  tags: string[];
  featured?: boolean;
  coverImage?: string;
  readingTime?: number;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
  readingTime: number;
}

export interface PostMeta {
  slug: string;
  frontmatter: PostFrontmatter;
  readingTime: number;
}

export interface Author {
  name: string;
  bio: string;
  avatar: string;
  role: string;
  twitter?: string;
  github?: string;
  website?: string;
}
