import { Link } from "react-router-dom";

export default function Placeholder({ title = "Coming Soon" }: { title?: string }) {
  return (
    <section className="container py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-muted-foreground">
          This page is a placeholder. Ask to generate its content and we’ll tailor it to your needs while keeping the shared site layout.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-medium text-white shadow hover:opacity-90"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
