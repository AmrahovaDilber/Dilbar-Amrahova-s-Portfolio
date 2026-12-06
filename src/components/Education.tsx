import { FiAward, FiBookOpen, FiExternalLink } from "react-icons/fi";
import { certificationsData, educationData } from "../constant/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const eduColors = [
  "bg-violet-500/15 text-violet-300",
  "bg-purple-500/15 text-purple-300",
  "bg-amber-500/15 text-amber-300",
];

const certColors = [
  "bg-cyan-400/10 text-cyan-300",
  "bg-emerald-400/10 text-emerald-300",
  "bg-purple-400/10 text-purple-300",
  "bg-amber-400/10 text-amber-300",
  "bg-violet-400/10 text-violet-300",
];

const Education: React.FC = () => {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title="Learning & certifications" />

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            {educationData.map((item, i) => (
              <Reveal key={item.title + item.date} delay={i * 0.08}>
                <div className="card card-hover flex gap-4 p-6">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${eduColors[i % eduColors.length]}`}
                  >
                    <FiBookOpen size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500">{item.date}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="space-y-4">
            {certificationsData.map((item, i) => (
              <Reveal key={item.issuer + item.title} delay={i * 0.08}>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group flex items-center gap-4 p-5"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:rotate-12 ${certColors[i % certColors.length]}`}
                  >
                    <FiAward size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {item.issuer}
                      {item.date ? ` · ${item.date}` : ""}
                    </p>
                  </div>
                  <FiExternalLink
                    size={16}
                    className="shrink-0 text-slate-500 transition-colors group-hover:text-purple-300"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
