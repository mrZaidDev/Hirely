const steps = [
  {
    number: "01",
    title: "Create your profile",
    description: "Tell us your skills, experience, and what kind of remote work you are looking for. Takes less than 5 minutes.",
  },
  {
    number: "02",
    title: "Get matched instantly",
    description: "Our system matches you with remote jobs that fit your skills, timezone, and salary expectations.",
  },
  {
    number: "03",
    title: "Apply and get hired",
    description: "Apply to jobs with one click. Companies respond fast — most candidates hear back within 48 hours.",
  },
];

export default function HowItWorks() {
  return (
    <section id="howitworks" className="bg-white py-24 px-6 border-t border-black/10">
      <div className="max-w-6xl mx-auto">

        <div className="max-w-xl mb-16">
          <p className="text-black/30 text-sm uppercase tracking-widest mb-4">How it works</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight">
            Hired in 3 simple steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="border border-black/10 rounded-2xl p-8 hover:border-black/20 transition">
              <p className="text-black/20 text-4xl font-bold mb-6">{step.number}</p>
              <h3 className="text-black text-lg font-semibold mb-3">{step.title}</h3>
              <p className="text-black/40 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}