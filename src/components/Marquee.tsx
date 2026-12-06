import { skillGroups } from "../constant/data";

const dotColors = ["bg-violet-400", "bg-purple-400", "bg-cyan-400", "bg-amber-400", "bg-emerald-400"];

const names = skillGroups.flatMap((group) => group.items.map((item) => item.name));

const Marquee: React.FC = () => {
  const row = [...names, ...names];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-5"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
      }}
    >
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {row.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="flex items-center gap-10 font-display text-xl font-semibold text-slate-500"
          >
            {name}
            <span className={`h-2 w-2 rounded-full ${dotColors[i % dotColors.length]}`} />
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
