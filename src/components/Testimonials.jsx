const testimonials = [
  {
    name: "Alex Turner",
    role: "Frontend Developer",
    body: "I found my current remote job on Hirely in less than 2 weeks. The salary transparency feature alone saved me hours of back and forth.",
    initials: "AT",
  },
  {
    name: "Maria Santos",
    role: "Product Designer",
    body: "Every other job board wastes your time with vague listings. Hirely shows salary upfront and every company is verified. Game changer.",
    initials: "MS",
  },
  {
    name: "David Kim",
    role: "Full Stack Engineer",
    body: "Got 3 interview requests within a week of creating my profile. Landed a $95k remote role. Could not be happier.",
    initials: "DK",
  },
  {
    name: "Fatima Al-Rashid",
    role: "Backend Developer",
    body: "As someone outside the US, finding legitimate remote work was always hard. Hirely made it straightforward and fast.",
    initials: "FA",
  },
  {
    name: "Tom Wheeler",
    role: "React Developer",
    body: "The one click apply feature is brilliant. I applied to 12 jobs in one sitting and heard back from 5 within 48 hours.",
    initials: "TW",
  },
  {
    name: "Chloe Bernard",
    role: "UX Researcher",
    body: "Clean interface, real jobs, real companies. Hirely is the only job board I recommend to anyone looking for remote work.",
    initials: "CB",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-24 px-6 border-t border-black/10">
      <div className="max-w-6xl mx-auto">

        <div className="max-w-xl mb-16">
          <p className="text-black/30 text-sm uppercase tracking-widest mb-4">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight">
            Loved by remote workers worldwide.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="border border-black/10 rounded-2xl p-8 hover:border-black/20 transition flex flex-col gap-6">
              <p className="text-black/60 text-sm leading-relaxed">"{t.body}"</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center text-black/40 text-xs font-medium flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-black text-sm font-medium">{t.name}</p>
                  <p className="text-black/30 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}