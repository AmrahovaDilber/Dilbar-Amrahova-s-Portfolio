import { useEffect } from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import Marquee from "../components/Marquee";
import AboutMe from "../components/AboutMe";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Education from "../components/Education";
import { Projects } from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import ProgressBar from "../components/ProgressBar";

const Home: React.FC = () => {
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("mousemove", onMove, { passive: true });
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="page-bg relative min-h-screen overflow-x-hidden text-slate-200">
      <div className="page-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" />

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 top-1/4 h-[26rem] w-[26rem] animate-blob rounded-full bg-purple-600/15 blur-[110px]" />
        <div className="absolute -right-32 top-1/2 h-[28rem] w-[28rem] animate-blob-slow rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] animate-blob rounded-full bg-violet-600/15 blur-[110px]" />
      </div>

      <ProgressBar />
      <Header />
      <main className="relative z-10">
        <HeroSection />
        <Marquee />
        <AboutMe />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <BackToTop />
    </div>
  );
};

export default Home;
