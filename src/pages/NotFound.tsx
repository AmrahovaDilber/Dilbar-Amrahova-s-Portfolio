import { useEffect } from "react";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import ThemeToggle from "../components/ThemeToggle";

const NotFound: React.FC = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = "Page not found | Dilbar Amrahova";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="page-bg relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center">
      <div className="page-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 animate-blob rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="absolute right-6 top-6 z-10">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 max-w-lg"
      >
        <p className="gradient-text font-display text-[7rem] font-bold leading-none sm:text-[10rem]">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
          This page doesn't exist
        </h1>
        <p className="mt-3 text-slate-400">
          The link may be broken or the page may have moved. Let's get you back
          to the portfolio.
        </p>
        <a href="/" className="btn-primary mt-8">
          <FiArrowLeft size={16} />
          Back to home
        </a>
      </motion.div>
    </div>
  );
};

export default NotFound;
