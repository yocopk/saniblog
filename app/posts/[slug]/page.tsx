/* eslint-disable @typescript-eslint/no-explicit-any */
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { PortableText } from "next-sanity";
import { portableTextComponents } from "@/app/components/PortableTextComponents";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  mainImage?: any;
  author?: {
    name: string;
    image?: any;
    bio?: any;
  };
  publishedAt?: string;
  categories?: Array<{ title: string }>;
  body?: any;
}

async function getPost(slug: string): Promise<Post | null> {
  const query = `*[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    mainImage {
      asset,
      alt
    },
    author-> {
      name,
      image,
      bio
    },
    publishedAt,
    categories[]-> {
      title
    },
    body
  }`;

  return client.fetch(query, { slug });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Post non trovato",
    };
  }

  return {
    title: `${post.title} | SaniBlog`,
    description: `Leggi ${post.title} su SaniBlog`,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Torna alla home
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Intestazione */}
        <header className="mb-8">
          <h1 className="mb-4 text-4xl font-bold text-zinc-900 dark:text-zinc-50 md:text-5xl">
            {post.title}
          </h1>

          {post.categories && post.categories.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {post.categories.map((category, index) => (
                <span
                  key={index}
                  className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {category.title}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400">
            {post.author && (
              <div className="flex items-center gap-3">
                {post.author.image && (
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={urlFor(post.author.image).width(48).height(48).url()}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-50">
                    {post.author.name}
                  </p>
                  {post.publishedAt && (
                    <p className="text-sm">
                      {new Date(post.publishedAt).toLocaleDateString("it-IT", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Immagine principale */}
        {post.mainImage && (
          <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={urlFor(post.mainImage).width(1200).height(675).url()}
              alt={post.mainImage.alt || post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Contenuto */}
        {post.body && (
          <div className="prose prose-zinc mx-auto max-w-none dark:prose-invert">
            <PortableText
              value={post.body}
              components={portableTextComponents}
            />
          </div>
        )}

        {/* Informazioni autore */}
        {post.author && post.author.bio && (
          <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
            <h3 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Sull&apos;autore
            </h3>
            <div className="flex gap-4">
              {post.author.image && (
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={urlFor(post.author.image).width(64).height(64).url()}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <p className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  {post.author.name}
                </p>
                <div className="text-zinc-600 dark:text-zinc-400">
                  <PortableText value={post.author.bio} />
                </div>
              </div>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
