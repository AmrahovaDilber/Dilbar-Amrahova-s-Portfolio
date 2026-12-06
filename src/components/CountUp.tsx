import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

interface CountUpProps {
  to: number;
  decimals?: number;
  prefix?: string;
}

const CountUp: React.FC<CountUpProps> = ({ to, decimals = 0, prefix = "" }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (value) => {
        if (ref.current) ref.current.textContent = prefix + value.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, to, decimals, prefix]);

  return <span ref={ref}>{prefix + (0).toFixed(decimals)}</span>;
};

export default CountUp;
