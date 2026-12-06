import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const stats = [
  { to: 2, prefix: "~", decimals: 0, label: "Years of experience" },
  { to: 4, prefix: "", decimals: 0, label: "Companies worked with" },
  { to: 98.43, prefix: "", decimals: 2, label: "Final university GPA" },
  { to: 5, prefix: "", decimals: 0, label: "Certifications" },
];

const AboutMe: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="About me" title="Building clean, responsive interfaces" />

        <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-slate-400">
            <p>
              I'm a <span>Frontend Software Engineer</span>{" "}
              with nearly 2 years of experience building web applications using
              JavaScript, TypeScript, React.js, and Next.js.
            </p>
            <p>
              I develop reusable, responsive interfaces, integrate REST APIs,
              and work in Agile/Scrum teams. Today I'm a Junior Software
              Engineer at <span>EPAM Systems</span>, where
              I build booking flows, authentication and dashboards, and
              Camunda-powered forms.
            </p>
            <p>
              I'm currently expanding my expertise in{" "}
              <span>Node.js, Express.js, MongoDB, and AWS</span>{" "}
              toward full-stack engineering.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="card card-hover h-full p-6">
                  <p
                    className="font-display text-4xl font-bold text-violet-300"
                  >
                    <CountUp to={stat.to} decimals={stat.decimals} prefix={stat.prefix} />
                  </p>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
