import { connectionData } from "../constant/data";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Contact" title="Let's work together" />

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="space-y-4">
            <p className="mb-6 text-lg leading-relaxed text-slate-400">
              Interested in working together, or have a question? Send me a
              message or reach out through any of these.
            </p>
            {connectionData.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="card card-hover group flex items-center gap-4 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-purple-500/25 text-purple-200 transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-slate-500">{item.name}</span>
                  <span className="block truncate font-medium text-white">
                    {item.infor}
                  </span>
                </span>
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
