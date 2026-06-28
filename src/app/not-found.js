

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-10 text-center shadow-md">

        <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-600">
          404 Error
        </span>

        <h1 className="mt-4 text-5xl font-bold text-slate-900">
          Page not found
        </h1>

        <p className="mt-4 text-slate-500">
          The page you are looking for does not exist or may have been moved.
          Let's get you back to something useful.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-slate-900 px-5 py-2 text-sm text-white hover:bg-slate-800"
          >
            Back to Home
          </Link>

          <Link
            href="/product"
            className="rounded-full border border-slate-300 px-5 py-2 text-sm hover:bg-slate-100"
          >
            Explore Programs
          </Link>
        </div>

      </div>
    </section>
  );
}