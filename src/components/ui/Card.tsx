import { Link } from "react-router-dom";
import { motion } from "framer-motion";

type Props = {
  title: string;
  description: string;
  to: string;
  tags?: string[];
};

const Card =({
  title,
  description,
  to,
  tags = [],
}: Props) => {
  return (
    <Link to={to} className="block group">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="
          relative
          p-6
          rounded-2xl
          bg-white/5
          border border-white/10
          overflow-hidden
        "
      >
        {/* GLOW HOVER */}
        <div
          className="
            absolute inset-0
            opacity-0
            group-hover:opacity-100
            transition
            duration-300
            bg-[radial-gradient(circle_at_top,rgba(217,140,164,0.15),transparent_60%)]
          "
        />

        {/* CONTENT */}
        <div className="relative z-10">

          {/* TITLE */}
          <h4 className="
            text-xl font-semibold text-pink
            transition
            group-hover:translate-x-1
          ">
            {title}
          </h4>

          {/* DESCRIPTION */}
          <p className="text-white/60 mt-2">
            {description}
          </p>

          {/* TAGS */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4 text-xs text-white/50">
              {tags.map((tag, i) => (
                <span
                  key={i}
                  className="
                    px-2 py-1
                    rounded-md
                    bg-white/5
                    border border-white/10
                  "
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="
            mt-6
            text-sm
            text-white/40
            flex items-center gap-2
            transition
            group-hover:text-pink
          ">
            View case study
            <span className="transition group-hover:translate-x-1">
              →
            </span>
          </div>

        </div>

        {/* BORDER HOVER */}
        <div
          className="
            absolute inset-0 rounded-2xl
            border border-transparent
            group-hover:border-pink/40
            transition
          "
        />

      </motion.div>
    </Link>
  );
}

export default Card;