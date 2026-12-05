import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap narrow spaced">
      <p className="eyebrow">L-itee</p>
      <h1>Page not found</h1>
      <p>We couldn’t find that page in the shop.</p>
      <Link className="btn" href="/shop">
        Back to the collection
      </Link>
    </main>
  );
}
