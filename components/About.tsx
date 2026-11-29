import { site } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="container-x grid gap-10 py-20 md:grid-cols-2 md:py-24">
      <div>
        <h2 className="text-3xl text-forest md:text-4xl">हम कौन हैं</h2>
        <p className="mt-5 text-lg leading-relaxed text-ink/80">
          {site.nameHi} गाँव के लोगों द्वारा, गाँव के लिए शुरू की गई पहल है। हमारा मानना है कि बदलाव ऊपर से नहीं, समुदाय के भीतर से आता है।
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">
          (यहाँ अपनी संस्था की स्थापना, उद्देश्य और रजिस्ट्रेशन की असली जानकारी लिखें।)
        </p>
      </div>
      <div className="grid gap-5">
        <div className="rounded-2xl bg-forest p-7 text-white">
          <h3 className="text-xl text-marigold">हमारा मिशन</h3>
          <p className="mt-2 text-white/90">शिक्षा, स्वास्थ्य और रोज़गार के अवसर हर परिवार तक पहुँचाना।</p>
        </div>
        <div className="rounded-2xl bg-marigold-soft p-7">
          <h3 className="text-xl text-forest">हमारा विज़न</h3>
          <p className="mt-2 text-ink/85">एक आत्मनिर्भर, स्वस्थ और शिक्षित गाँव जो दूसरों के लिए मिसाल बने।</p>
        </div>
      </div>
    </section>
  );
}
