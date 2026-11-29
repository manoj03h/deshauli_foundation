import { site, stories } from "@/lib/content";

export default function Stories() {
  return (
    <section id="stories" className="container-x py-20 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl text-forest md:text-4xl">ताज़ा गतिविधियाँ</h2>
        <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-4 hover:text-forest-light">
          Facebook पर सभी देखें
        </a>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {stories.map((s) => (
          <article key={s.title} className="flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white">
            <div className="h-36 bg-gradient-to-br from-forest to-forest-light" aria-hidden />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm text-ink/60">{s.tag} · {s.date}</p>
              <h3 className="mt-2 text-xl text-forest">{s.title}</h3>
              <p className="mt-2 text-ink/75">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
