import { stats } from "@/lib/content";

export default function Impact() {
  return (
    <section id="impact" className="bg-marigold py-16">
      <div className="container-x">
        <h2 className="text-2xl text-forest-dark md:text-3xl">अब तक का सफ़र</h2>
        <dl className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl text-forest-dark md:text-5xl">{s.value}</dd>
              <dd className="mt-1 font-medium text-forest-dark/80">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
