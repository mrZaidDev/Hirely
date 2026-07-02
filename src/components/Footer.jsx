const links = {
  Product: ["Browse Jobs", "Post a Job", "Pricing", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy", "Terms", "Cookies"],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-black/10 px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="text-black text-xl font-bold tracking-tight">
              Hire<span className="text-black/30">ly</span>
            </a>
            <p className="text-black/30 text-sm mt-4 leading-relaxed">
              Remote jobs for people who want to work from anywhere.
            </p>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-black text-sm font-medium mb-4">{category}</p>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-black/30 text-sm hover:text-black transition">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-black/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-black/20 text-xs">© 2025 Hirely. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-black/20 text-xs hover:text-black/50 transition">Twitter</a>
            <a href="#" className="text-black/20 text-xs hover:text-black/50 transition">LinkedIn</a>
            <a href="#" className="text-black/20 text-xs hover:text-black/50 transition">GitHub</a>
          </div>
        </div>

      </div>
    </footer>
  );
}