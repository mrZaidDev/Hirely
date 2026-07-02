import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-black/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <a href="/" className="text-black text-xl font-bold tracking-tight">
          Hire<span className="text-black/30">ly</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-black/50">
          <li><a href="#howitworks" className="hover:text-black transition">How it works</a></li>
          <li><a href="#features" className="hover:text-black transition">Features</a></li>
          <li><a href="#jobs" className="hover:text-black transition">Jobs</a></li>
          <li><a href="#testimonials" className="hover:text-black transition">Testimonials</a></li>
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-sm text-black/50 hover:text-black transition">Log in</a>
          <a href="#" className="text-sm bg-black text-white px-4 py-2 rounded-full font-medium hover:bg-black/80 transition">
            Get started free
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-black/50 hover:text-black transition">
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-black/10 px-6 py-6 flex flex-col gap-6">
          <ul className="flex flex-col gap-4 text-sm text-black/50">
            <li><a href="#howitworks" onClick={() => setOpen(false)} className="hover:text-black transition">How it works</a></li>
            <li><a href="#features" onClick={() => setOpen(false)} className="hover:text-black transition">Features</a></li>
            <li><a href="#jobs" onClick={() => setOpen(false)} className="hover:text-black transition">Jobs</a></li>
            <li><a href="#testimonials" onClick={() => setOpen(false)} className="hover:text-black transition">Testimonials</a></li>
          </ul>
          <div className="flex flex-col gap-3">
            <a href="#" className="text-sm text-black/50 hover:text-black transition">Log in</a>
            <a href="#" className="text-sm bg-black text-white px-4 py-2 rounded-full font-medium text-center hover:bg-black/80 transition">
              Get started free
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}