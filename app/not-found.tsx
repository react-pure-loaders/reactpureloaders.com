import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>This page doesn’t exist</h1>
      <p>
        <Link href="/">See all 32 loaders</Link>
      </p>
    </main>
  );
}
