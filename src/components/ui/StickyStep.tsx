import { motion, MotionValue, useTransform } from "framer-motion";

export default function StickyStep({
  title,
  description,
  progress,
  index,
  total,
}: {
  title: string;
  description: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const start = index / total;
  const end = (index + 1) / total;

  const opacity = useTransform(progress, [start, end], [1, 0.2]);
  const y = useTransform(progress, [start, end], [0, -20]);

  return (
    <motion.div style={{ opacity, y }}>
      <h3 className="text-xl font-semibold text-pink">
        {title}
      </h3>
      <p className="text-white/60 mt-2">
        {description}
      </p>
    </motion.div>
  );
}