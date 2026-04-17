import { motion, MotionValue, useTransform } from "framer-motion";

export default function VisualMock({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  return (
    <motion.div
      style={{ scale, opacity }}
      className="
        w-[320px]
        h-[500px]
        rounded-2xl
        bg-white/5
        border border-white/10
        backdrop-blur-md
        shadow-xl
      "
    >
      <div className="p-4 text-white/40 text-sm">
        UI Preview
      </div>
    </motion.div>
  );
}