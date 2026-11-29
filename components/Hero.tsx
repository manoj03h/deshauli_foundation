import { site } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-forest text-white">
      {/* हल्का पैटर्न: खेतों की कतारें */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(115deg,#fff 0 2px,transparent 2px 26px)" }}
      />
      <div className="container-x relative grid items-center gap-12 py-20 md:grid-cols-[1.15fr_.85fr] md:py-28">
        <div className="hero-rise">
          <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-sm">{site.name}</p>
          <h1 className="text-4xl leading-tight md:text-6xl md:leading-[1.15]">
            {site.tagline}।<br />
            हर गाँव में उम्मीद की रोशनी।
            <br />
            Deshauli Foundation
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">{site.description}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#donate" className="btn btn-primary">आज ही सहयोग करें</a>
            <a href="#programs" className="btn btn-outline">हमारे कार्यक्रम देखें</a>
          </div>
        </div>

        {/* यादगार हिस्सा: सूरज के नीचे बसा गाँव */}
        <div className="hero-rise relative mx-auto aspect-square w-full max-w-sm" aria-hidden>
          <div className="absolute inset-0 rounded-full bg-marigold" />
          <div className="absolute inset-6 rounded-full bg-marigold-soft" />
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <svg viewBox="0 0 400 400" className="h-full w-full">
              <circle cx="200" cy="150" r="58" fill="#F0A22E" />
              <path d="M0 290 Q100 240 200 280 T400 270 V400 H0Z" fill="#1F6B49" />
              <path d="M0 330 Q120 290 220 325 T400 315 V400 H0Z" fill="#14452F" />
              <g fill="#0C2D1F">
                <path d="M110 285 l30 -30 l30 30z" /><rect x="118" y="285" width="44" height="34" />
                <path d="M235 280 l26 -26 l26 26z" /><rect x="242" y="280" width="38" height="30" />
              </g>
              <rect x="297" y="250" width="8" height="40" fill="#0C2D1F" />
              <circle cx="301" cy="240" r="24" fill="#1F6B49" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
