const jobs = [
  {
    company: "Streamline",
    role: "Frontend Developer",
    type: "Full time",
    salary: "$60k — $90k",
    tags: ["React", "Tailwind", "TypeScript"],
    initials: "SL",
  },
  {
    company: "Notion Labs",
    role: "Product Designer",
    type: "Contract",
    salary: "$80k — $110k",
    tags: ["Figma", "UI/UX", "Prototyping"],
    initials: "NL",
  },
  {
    company: "Vercel",
    role: "Node.js Engineer",
    type: "Full time",
    salary: "$90k — $130k",
    tags: ["Node.js", "REST APIs", "AWS"],
    initials: "VC",
  },
  {
    company: "Lemon Squeezy",
    role: "Full Stack Developer",
    type: "Part time",
    salary: "$50k — $70k",
    tags: ["React", "Node.js", "PostgreSQL"],
    initials: "LS",
  },
  {
    company: "Framer",
    role: "React Developer",
    type: "Contract",
    salary: "$70k — $100k",
    tags: ["React", "Animation", "CSS"],
    initials: "FR",
  },
  {
    company: "Linear",
    role: "Backend Engineer",
    type: "Full time",
    salary: "$100k — $140k",
    tags: ["Node.js", "GraphQL", "TypeScript"],
    initials: "LN",
  },
];

export default function Jobs() {
  return (
    <section id="jobs" className="bg-white py-24 px-6 border-t border-black/10">
      <div className="max-w-6xl mx-auto">

        <div className="max-w-xl mb-16">
          <p className="text-black/30 text-sm uppercase tracking-widest mb-4">Open roles</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight">
            Latest remote jobs.
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {jobs.map((job, i) => (
            <div key={i} className="border border-black/10 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-black/20 transition">

              <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center text-black/40 text-xs font-semibold flex-shrink-0">
                {job.initials}
              </div>

              <div className="flex-1">
                <p className="text-black font-semibold text-sm">{job.role}</p>
                <p className="text-black/40 text-xs mt-0.5">{job.company}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag, j) => (
                  <span key={j} className="text-xs border border-black/10 text-black/40 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-black text-sm font-medium">{job.salary}</p>
                <p className="text-black/30 text-xs mt-0.5">{job.type}</p>
              </div>

              <a href="#" className="flex-shrink-0 bg-black text-white text-xs px-4 py-2 rounded-full hover:bg-black/80 transition">
                Apply
              </a>

            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#" className="border border-black/10 text-black/50 text-sm px-6 py-3 rounded-full hover:border-black/30 hover:text-black transition">
            Browse all 2,400+ jobs →
          </a>
        </div>

      </div>
    </section>
  );
}