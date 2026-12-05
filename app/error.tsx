"use client";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="wrap narrow spaced">
      <p className="eyebrow">L-itee</p>
      <h1>Something went wrong</h1>
      <p>Try loading this page again.</p>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
