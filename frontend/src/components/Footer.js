import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-8">

        <div>
          <h2 className="text-xl font-bold">
            HopOn<span className="text-emerald-400">.</span> ANITS
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
            Making campus transportation more organised,
            accessible and reliable.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-slate-300">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/about">About</Link>
          <Link href="/login">Login</Link>
        </div>

      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/20 pt-6 text-sm text-slate-400">
        © 2026 HopOn ANITS. Academic project.
      </div>
    </footer>
  );
}