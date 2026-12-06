import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { experienceData } from "../constant/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";


const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 70%"],
  });

  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div ref={containerRef} className="relative">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute bottom-2 left-[6px] top-2 w-[3px] origin-top rounded-full bg-violet-500"
          />

          <div className="space-y-8">
            {experienceData.map((item) => {
              const current = item.date.includes("Present");
              return (
                <Reveal key={`${item.info.company}-${item.date}`} className="relative pl-10">
                  <span
                    className={`absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-2 border-violet-400 bg-violet-500 ${
                      current ? "animate-pulse-ring" : ""
                    }`}
                  />
                  <div className="card card-hover p-6 sm:p-7">
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-white">
                          {item.info.job}
                        </h3>
                        <p className="mt-1 font-medium text-violet-300">
                          {item.info.company}
                        </p>
                      </div>
                      <span className="flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300">
                        {current && (
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        )}
                        {item.date}
                      </span>
                    </div>
                    <ul className="space-y-3 text-[15px] leading-relaxed text-slate-400">
                      {item.info.description.map((line) => (
                        <li key={line} className="flex gap-3">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
