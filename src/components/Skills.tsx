import { motion } from "framer-motion";
import { skillGroups } from "../constant/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const color = {
  dot: "bg-violet-400",
  chip: "hover:border-violet-400/70 hover:bg-violet-500/15 hover:shadow-violet-500/20",
};

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const chipVariant = {
  hidden: { opacity: 0, scale: 0.7, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 18 },
  },
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Skills" title="Tools I work with" />

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, i) => {
            return (
              <Reveal
                key={group.title}
                delay={(i % 2) * 0.1}
                className={i === 0 ? "md:col-span-2" : ""}
              >
                <div className="card h-full p-6 sm:p-7">
                  <h3 className="mb-5 flex items-center gap-3 font-display text-lg font-semibold text-white">
                    <span className={`h-2.5 w-2.5 rounded-full ${color.dot}`} />
                    {group.title}
                  </h3>
                  <motion.div
                    className="flex flex-wrap gap-2.5"
                    variants={list}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                  >
                    {group.items.map((item) => (
                      <motion.span
                        key={item.name}
                        variants={chipVariant}
                        className={`chip hover:shadow-lg ${color.chip}`}
                      >
                        {"icon" in item && item.icon && (
                          <img
                            src={item.icon}
                            alt=""
                            width={18}
                            height={18}
                            className="h-[18px] w-[18px] object-contain"
                          />
                        )}
                        {item.name}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
