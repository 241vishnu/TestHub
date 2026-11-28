import { PrismaClient } from "@prisma/client";
import Link from "next/link";

import { connection } from "next/server";
const prisma = new PrismaClient();

export default async function Home() {
  await connection();
  const categories = await prisma.category.findMany({
    orderBy: { order: "asc" },
    include: { _count: { select: { articles: true } } },
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            TestHub 🧪
          </h1>
          <p className="text-zinc-400 text-lg">
            Learn Software Testing from Zero to Job-Ready
          </p>
        </div>

        <h2 className="text-2xl font-bold mb-6">Choose Your Path</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/learn/${cat.slug}`}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-blue-500 hover:scale-[1.02] transition block"
            >
              <div className="text-4xl mb-4">{cat.icon}</div>
              <h3 className="text-xl font-bold mb-2">{cat.title}</h3>
              <p className="text-zinc-400 text-sm mb-4">{cat.description}</p>
              <p className="text-blue-400 text-sm font-medium">
                {cat._count.articles} articles →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}