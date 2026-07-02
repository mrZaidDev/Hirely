export default function Hero() {
  return (
    <section className="min-h-screen bg-white flex items-center justify-center px-6 pt-24 pb-16">
      <div className="max-w-4xl mx-auto text-center">

        <div className="inline-flex items-center gap-2 border border-black/10 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-black inline-block"></span>
          <span className="text-black/40 text-sm">Remote jobs that actually pay well</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-black leading-tight tracking-tight mb-6">
          Find remote jobs{" "}
          <span className="text-black/20">that fit</span>{" "}
          your life.
        </h1>

        <p className="text-black/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Hirely connects top remote talent with startups and companies worldwide.
          No commute. No office. Just great work and great pay.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Job title or keyword..."
            className="w-full px-5 py-3.5 rounded-full border border-black/10 text-sm text-black placeholder-black/30 outline-none focus:border-black/30 transition"
          />
          <button className="w-full sm:w-auto bg-black text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-black/80 transition whitespace-nowrap">
            Search jobs
          </button>
        </div>

        <p className="text-black/30 text-sm mb-10">
          2,400+ remote jobs from 800+ companies worldwide
        </p>

        <div className="flex items-center justify-center gap-2 mb-16">
          {["JK", "AM", "SR", "TL", "BO"].map((initials, i) => (
            <div key={i} className="w-8 h-8 rounded-full bg-black/5 border border-black/10 flex items-center justify-center text-black/40 text-xs font-medium">
              {initials}
            </div>
          ))}
          <span className="ml-2 text-black/30 text-sm">+8k hired this year</span>
        </div>

        <div className="border border-black/10 rounded-2xl bg-black/5 p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-black/20"></div>
            <div className="w-3 h-3 rounded-full bg-black/20"></div>
            <div className="w-3 h-3 rounded-full bg-black/20"></div>
          </div>
          <div className="space-y-3">
            <div className="h-3 bg-black/10 rounded-full w-3/4"></div>
            <div className="h-3 bg-black/10 rounded-full w-full"></div>
            <div className="h-3 bg-black/10 rounded-full w-5/6"></div>
            <div className="h-3 bg-black/10 rounded-full w-2/3"></div>
            <div className="mt-4 h-8 bg-black/10 rounded-lg w-32"></div>
          </div>
        </div>

      </div>
    </section>
  );
}