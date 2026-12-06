const Logo: React.FC = () => (
  <a href="#home" className="group flex items-center gap-3" aria-label="Home">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 on-accent font-display text-base font-bold text-white shadow-lg shadow-violet-900/40 transition-transform duration-300 group-hover:rotate-6">
      DA
    </span>
    <span className="hidden font-display text-base font-semibold text-white sm:block">
      Dilbar Amrahova
    </span>
  </a>
);

export default Logo;
