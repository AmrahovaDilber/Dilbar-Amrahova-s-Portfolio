import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ eyebrow, title }) => (
  <Reveal className="mb-12 sm:mb-14">
    <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]">
      <span className="h-px w-8 bg-violet-400" />
      <span className="gradient-text">{eyebrow}</span>
    </p>
    <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
      {title}
    </h2>
    <span className="mt-5 block h-1 w-20 rounded-full bg-violet-500" />
  </Reveal>
);

export default SectionHeading;
