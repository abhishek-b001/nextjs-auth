"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white px-8 py-12 text-center shadow-lg shadow-slate-900/5">
        <div className="mb-4 text-8xl font-extrabold tracking-tighter text-indigo-600">
          404
        </div>
        <h1 className="mb-3 text-2xl font-bold text-slate-800">
          Page not found
        </h1>
        <p className="mb-8 text-base leading-relaxed text-slate-500">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It
          might have been moved or deleted.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Go back home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="rounded-lg bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Previous page
          </button>
        </div>
      </div>
    </main>
  );
}
