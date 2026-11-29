import { site } from "@/lib/content";

export default function Contact() {
  const items = [
    { label: "फ़ोन", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { label: "ईमेल", value: site.email, href: `mailto:${site.email}` },
    { label: "Facebook", value: "/Deshaulifoundation", href: site.facebook },
    { label: "पता", value: site.address },
  ];
  return (
    <section id="contact" className="container-x py-20 md:py-24">
      <h2 className="text-3xl text-forest md:text-4xl">हमसे जुड़िए</h2>
      <p className="mt-3 max-w-xl text-lg text-ink/75">स्वयंसेवक बनना हो, दान करना हो या मदद चाहिए, हमें बताइए।</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i.label} className="rounded-2xl border border-forest/10 bg-white p-6">
            <p className="text-sm text-ink/60">{i.label}</p>
            {i.href ? (
              <a href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="mt-1 block text-lg font-semibold text-forest hover:underline">
                {i.value}
              </a>
            ) : (
              <p className="mt-1 text-lg font-semibold text-forest">{i.value}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
