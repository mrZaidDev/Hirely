import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Jobs from "./components/Jobs";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="bg-white">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Jobs />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}