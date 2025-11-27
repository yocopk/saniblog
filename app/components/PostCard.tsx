/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";

interface PostCardProps {
  post: {
    _id: string;
    title: string;
    slug: { current: string };
    mainImage?: any;
    author?: {
      name: string;
      image?: any;
    };
    publishedAt?: string;
    categories?: Array<{ title: string }>;
  };
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link
      href={`/posts/${post.slug.current}`}
      className="group block overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      {post.mainImage && (
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src={urlFor(post.mainImage).width(600).height(400).url()}
            alt={post.mainImage.alt || post.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-6">
        <h2 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          {post.title}
        </h2>
        {post.categories && post.categories.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {post.categories.map((category, index) => (
              <span
                key={index}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {category.title}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
          {post.author && (
            <>
              {post.author.image && (
                <div className="relative h-8 w-8 overflow-hidden rounded-full">
                  <Image
                    src={urlFor(post.author.image).width(32).height(32).url()}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <span>{post.author.name}</span>
            </>
          )}
          {post.publishedAt && (
            <span>
              {new Date(post.publishedAt).toLocaleDateString("it-IT", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
