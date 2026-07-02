const features = [
  {
    icon: "🌍",
    title: "100% remote jobs only",
    description: "Every single job on Hirely is fully remote. No hybrid, no office. Remote only.",
  },
  {
    icon: "💰",
    title: "Salary transparency",
    description: "Every job listing shows the salary range upfront. No wasted time on lowball offers.",
  },
  {
    icon: "⚡",
    title: "One click apply",
    description: "Your profile does the work. Apply to any job in one click — no cover letters needed.",
  },
  {
    icon: "🎯",
    title: "Smart job matching",
    description: "We match you based on your skills, experience level, timezone, and salary expectations.",
  },
  {
    icon: "🔔",
    title: "Instant alerts",
    description: "Get notified the moment a job matching your profile is posted. Be first to apply.",
  },
  {
    icon: "🛡️",
    title: "Verified companies only",
    description: "Every company on Hirely is verified. No scams, no fake listings, no time wasters.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-24 px-6 border-t border-black/10">
      <div className="max-w-6xl mx-auto">

        <div className="max-w-xl mb-16">
          <p className="text-black/30 text-sm uppercase tracking-widest mb-4">Features</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight">
            Everything you need to land remote work.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="border border-black/10 rounded-2xl p-8 hover:border-black/20 transition">
              <div className="text-3xl mb-5">{feature.icon}</div>
              <h3 className="text-black font-semibold text-base mb-2">{feature.title}</h3>
              <p className="text-black/40 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}