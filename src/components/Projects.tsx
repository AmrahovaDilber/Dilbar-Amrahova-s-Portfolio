import { FiArrowUpRight } from "react-icons/fi";
import { projectsData } from "../constant/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Projects" title="Selected work" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover group flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="project-fade absolute inset-0" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-purple-300">
                      {project.title}
                    </h3>
                    <FiArrowUpRight
                      size={20}
                      className="shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"
                    />
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.des}
                  </p>
                  <div className="mt-5 flex items-center gap-2">
                    {project.icons.map((icon) => (
                      <span
                        key={icon}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05]"
                      >
                        <img src={icon} alt="" className="h-5 w-5 object-contain" />
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
