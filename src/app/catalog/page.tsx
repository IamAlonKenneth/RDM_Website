import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function CatalogPage() {
  const items = await prisma.item.findMany({
    where: { status: "ACTIVE" },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main style={{ padding: 24 }}>
      <h1>Catalog</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {items.map((item) => (
          <article key={item.id} style={{ border: "1px solid #ddd", padding: 16 }}>
            <h2>{item.name}</h2>
            <p>{item.category.name}</p>
            <p>{item.description}</p>
            <p>Price per day: {String(item.pricePerDay)}</p>
            <Link href={`/catalog/${item.slug}`}>View item</Link>
          </article>
        ))}
      </div>
    </main>
  );
}