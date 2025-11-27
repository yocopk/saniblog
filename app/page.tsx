/* eslint-disable @typescript-eslint/no-explicit-any */
import { client } from "@/sanity/lib/client";
import PostCard from "./components/PostCard";
import Link from "next/link";

interface Post {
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
}

async function getPosts(): Promise<Post[]> {
  const query = `*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    mainImage {
      asset,
      alt
    },
    author-> {
      name,
      image
    },
    publishedAt,
    categories[]-> {
      title
    }
  }`;

  return client.fetch(query);
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            SaniBlog
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            Un blog moderno con Sanity CMS e Next.js
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {posts.length === 0 ? (
          <div className="text-center">
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Nessun post disponibile. Vai su{" "}
              <Link
                href="/studio"
                className="font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
              >
                /studio
              </Link>{" "}
              per creare il tuo primo post!
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
