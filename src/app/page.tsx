import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Costume Rental Platform</h1>
      <p>Browse gowns, suits, and costumes. Reserve on specific dates.</p>
      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <Link href="/catalog">Browse Catalog</Link>
        <Link href="/login">Login</Link>
      </div>
    </main>
  );
}