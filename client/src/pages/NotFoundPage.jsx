import { Link } from "react-router";

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-accent/15 bg-surface p-10 text-center shadow-md">
        <p className="text-7xl font-bold text-accent">404</p>
        <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
        <p className="mt-3 text-muted">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;