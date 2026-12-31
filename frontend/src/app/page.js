import Hero from "@/components/Hero";
import Card from "@/components/Card";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="mb-12">
          <p className="font-semibold uppercase tracking-wider text-emerald-600">
            Explore HopOn
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
            Everything you need for your campus commute.
          </h2>

          <p className="mt-4 max-w-2xl text-slate-600">
            Access your transportation information and stay
            connected with campus bus services.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          <Card
            title="Bus Routes"
            description="Explore available campus bus routes, stops and transportation information."
            href="/dashboard"
            action="Explore routes"
          />

          <Card
            title="My Dashboard"
            description="View your allocated bus, assigned route and important travel updates."
            href="/dashboard"
            action="Open dashboard"
          />

          <Card
            title="AI Transport Assistant"
            description="Get assistance with campus transportation questions through an AI-powered interface."
            href="/dashboard"
            action="Explore assistant"
          />

        </div>

      </section>
    </>
  );
}