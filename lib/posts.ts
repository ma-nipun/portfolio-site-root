import fs from 'node:fs'
import path from 'node:path'
import type { ComponentType } from 'react'

export interface PostMetadata {
  title: string
  date: string
  summary: string
  tags: string[]
}

export interface PostSummary extends PostMetadata {
  slug: string
}

export interface PostModule {
  default: ComponentType
  metadata: PostMetadata
}

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts')

export function getPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return []
  }

  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''))
}

export async function getPostBySlug(slug: string): Promise<PostModule | null> {
  if (!getPostSlugs().includes(slug)) {
    return null
  }

  const mod = (await import(`@/content/posts/${slug}.mdx`)) as PostModule
  return mod
}

export async function getAllPosts(): Promise<PostSummary[]> {
  const slugs = getPostSlugs()
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await getPostBySlug(slug)
      const metadata = mod?.metadata

      return {
        slug,
        title: metadata?.title ?? slug,
        date: metadata?.date ?? '',
        summary: metadata?.summary ?? '',
        tags: metadata?.tags ?? [],
      }
    }),
  )

  return posts.sort((a, b) => {
    const timeA = Date.parse(a.date) || 0
    const timeB = Date.parse(b.date) || 0
    return timeB - timeA
  })
}
