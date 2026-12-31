export default function Login() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-7xl items-center justify-center px-6 py-16">

      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <h1 className="text-3xl font-extrabold text-blue-950">
          Welcome to HopOn
        </h1>

        <p className="mt-3 text-slate-600">
          Sign in to access your campus transportation information.
        </p>

        <div className="mt-8 space-y-4">

          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
          />

          <button
            type="button"
            className="w-full rounded-lg bg-blue-950 py-3 font-semibold text-white hover:bg-blue-900"
          >
            Sign In
          </button>

        </div>

        <p className="mt-5 text-xs text-slate-500">
          Authentication functionality will be implemented in a later phase.
        </p>

      </div>

    </section>
  );
}