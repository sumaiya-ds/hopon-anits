import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

        <Link href="/" className="text-2xl font-extrabold text-blue-950">
          HopOn<span className="text-emerald-500">.</span>
          <span className="ml-2 text-xs font-medium text-slate-500">
            ANITS
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-emerald-600">Home</Link>
          <Link href="/dashboard" className="hover:text-emerald-600">Dashboard</Link>
          <Link href="/about" className="hover:text-emerald-600">About</Link>
          <Link href="/login" className="rounded-lg bg-blue-950 px-5 py-2.5 text-white hover:bg-blue-900">
            Login
          </Link>
        </div>

      </div>
    </nav>
  );
}