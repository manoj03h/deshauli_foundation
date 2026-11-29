export default function Donate() {
  const amounts = ["₹500", "₹1,000", "₹2,500", "₹5,000"];
  return (
    <section id="donate" className="bg-forest py-20 text-white">
      <div className="container-x grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl md:text-4xl">आपका छोटा सहयोग, किसी का बड़ा सहारा</h2>
          <p className="mt-4 text-lg text-white/85">
            आपका दान सीधे शिक्षा, स्वास्थ्य और राहत कार्यों में लगता है। (80G / 12A की जानकारी यहाँ जोड़ें।)
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 p-6">
          <p className="mb-4 font-medium">राशि चुनिए</p>
          <div className="grid grid-cols-2 gap-3">
            {amounts.map((a) => (
              <a key={a} href="#contact" className="rounded-xl border border-white/30 py-3 text-center text-lg font-semibold hover:bg-marigold hover:text-forest-dark">
                {a}
              </a>
            ))}
          </div>
          <a href="#contact" className="btn btn-primary mt-5 w-full">दान के लिए संपर्क करें</a>
        </div>
      </div>
    </section>
  );
}
