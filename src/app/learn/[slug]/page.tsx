import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import { notFound } from "next/navigation";

import { connection } from "next/server";
const prisma = new PrismaClient();

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: { articles: { orderBy: { createdAt: "asc" } } },
  });

  if (!category) notFound();

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-zinc-400 text-sm">← Back to Home</Link>
        <div className="text-5xl my-6">{category.icon}</div>
        <h1 className="text-4xl font-bold mb-2">{category.title}</h1>
        <p className="text-zinc-400 mb-8">{category.description}</p>

        <div className="space-y-4">
          {category.articles.map((a) => (
            <Link
              key={a.id}
              href={`/learn/${category.slug}/${a.slug}`}
              className="block bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-blue-500"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold">{a.title}</h3>
                <span className="text-xs bg-blue-600 px-2 py-1 rounded">{a.difficulty}</span>
              </div>
              <p className="text-zinc-400 text-sm mt-1">{a.excerpt}</p>
              <p className="text-zinc-500 text-xs mt-2">{a.readTime} min read</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}