import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-blue-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">

        <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Campus Transportation Made Simple
        </p>

        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          Your Campus Journey,
          <span className="text-emerald-400"> Simplified.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
          Manage your bus allocations, explore routes and stay informed
          about transportation updates at ANITS.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/dashboard"
            className="rounded-lg bg-emerald-500 px-7 py-3 font-semibold text-blue-950 hover:bg-emerald-400"
          >
            Explore Dashboard →
          </Link>

          <Link
            href="/about"
            className="rounded-lg border border-white/30 px-7 py-3 font-semibold hover:bg-white/10"
          >
            Learn More
          </Link>
        </div>

      </div>
    </section>
  );
}