import { motion, useScroll } from "framer-motion";

const ProgressBar = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-300"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default ProgressBar;
