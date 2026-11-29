import { programs } from "@/lib/content";

export default function Programs() {
  return (
    <section id="programs" className="bg-white py-20 md:py-24">
      <div className="container-x">
        <h2 className="max-w-2xl text-3xl text-forest md:text-4xl">हम इन क्षेत्रों में काम करते हैं</h2>
        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <article key={p.title} className="border-t-4 border-marigold pt-5">
              <div className="text-3xl" aria-hidden>{p.icon}</div>
              <h3 className="mt-3 text-xl text-forest">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
