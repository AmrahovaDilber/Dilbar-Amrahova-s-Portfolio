import { connectionData } from "../constant/data";

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Dilbar Amrahova. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          {connectionData.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={item.name}
              className="text-slate-500 transition-colors hover:text-violet-300"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
