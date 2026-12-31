import Link from "next/link";

export default function Card({ title, description, href, action }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <h3 className="text-xl font-bold text-blue-950">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-600">
        {description}
      </p>

      <Link
        href={href}
        className="mt-6 inline-block font-semibold text-emerald-600 hover:text-emerald-700"
      >
        {action} →
      </Link>

    </div>
  );
}