import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import { notFound } from "next/navigation";

import { connection } from "next/server";
const prisma = new PrismaClient();

export default async function ArticlePage({ params }: { params: Promise<{ slug: string; articleSlug: string }> }) {
  await connection();
  const { slug, articleSlug } = await params;

  const article = await prisma.article.findUnique({
    where: { slug: articleSlug },
    include: { category: true },
  });

  if (!article) notFound();

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Link href={`/learn/${slug}`} className="text-zinc-400 text-sm">← Back to {article.category.title}</Link>
        <h1 className="text-4xl font-bold mt-6 mb-2">{article.title}</h1>
        <p className="text-zinc-400 mb-6">{article.excerpt} • {article.readTime} min • {article.difficulty}</p>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 whitespace-pre-line leading-relaxed">
          {article.content}
        </div>
      </div>
    </main>
  );
}