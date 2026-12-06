import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiArrowRight } from "react-icons/fi";
import DownloadCv from "./DownloadCv";
import { connectionData } from "../constant/data";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
});

const floatingChips = [
  {
    label: "React",
    className: "-left-2 top-10 animate-float border-cyan-400/40 text-cyan-200 shadow-cyan-500/20 sm:-left-10",
  },
  {
    label: "TypeScript",
    className: "-right-2 top-1/3 animate-float-slow border-blue-400/40 text-blue-200 shadow-blue-500/20 sm:-right-12",
  },
  {
    label: "Next.js",
    className: "-left-2 bottom-12 animate-float-delay border-purple-400/40 text-purple-200 shadow-purple-500/20 sm:-left-8",
  },
  {
    label: "Node.js",
    className: "-right-2 bottom-4 animate-float border-emerald-400/40 text-emerald-200 shadow-emerald-500/20 sm:-right-6",
  },
];

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative flex min-h-screen items-center pb-16 pt-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="text-center lg:text-left">
          <motion.div
            {...fadeUp(0.1)}
            className="glass mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm text-slate-300"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Junior Software Engineer at EPAM Systems
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Hi, I'm Dilbar
            <br />
            Amrahova
          </motion.h1>

          <motion.div
            {...fadeUp(0.3)}
            className="mt-5 h-9 font-display text-xl font-medium text-slate-200 sm:text-2xl"
          >
            <span className="text-purple-400">&gt; </span>
            <TypeAnimation
              sequence={[
                "Frontend Software Engineer",
                1800,
                "React & Next.js Developer",
                1800,
                "TypeScript Enthusiast",
                1800,
                "Growing toward Full-Stack",
                1800,
              ]}
              speed={55}
              deletionSpeed={65}
              repeat={Infinity}
              cursor
            />
          </motion.div>

          <motion.p
            {...fadeUp(0.4)}
            className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-400 lg:mx-0"
          >
            I build responsive, reusable web applications with React,
            TypeScript and Next.js, and I'm adding Node.js, MongoDB and AWS to
            my toolkit.
          </motion.p>

          <motion.div
            {...fadeUp(0.5)}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a href="#projects" className="btn-primary">
              View my work
              <FiArrowRight size={16} />
            </a>
            <DownloadCv />
          </motion.div>

          <motion.div
            {...fadeUp(0.65)}
            className="mt-10 flex items-center justify-center gap-3 lg:justify-start"
          >
            {connectionData.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={item.name}
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/60 hover:text-purple-300 hover:shadow-lg hover:shadow-purple-500/20"
              >
                {item.icon}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          className="relative mx-auto w-[260px] sm:w-[340px] lg:w-full lg:max-w-[430px]"
        >
          <div className="absolute -inset-8 rounded-full bg-[#6b7a8c]/40 blur-3xl" />

          <div className="relative aspect-square rounded-full bg-[#6b7a8c] p-[5px]">
            <img
              src="/myphoto.jpg"
              alt="Dilbar Amrahova"
              className="relative h-full w-full rounded-full border-[6px] border-[color:var(--page-bg)] object-cover object-top"
            />
          </div>

          {floatingChips.map((chip) => (
            <span
              key={chip.label}
              className={`glass absolute rounded-full px-4 py-2 text-sm font-medium shadow-xl ${chip.className}`}
            >
              {chip.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
