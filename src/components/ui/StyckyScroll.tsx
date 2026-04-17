import { useScroll } from "framer-motion";
import { useRef } from "react";
import StickyStep from "./StickyStep";
import VisualMock from "./VisualMock";

export default function StickyScroll({
  steps,
}: {
  steps: {
    title: string;
    description: string;
  }[];
}) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="relative h-[300vh]">

      {/* STICKY CONTAINER */}
      <div className="sticky top-0 h-screen flex items-center">

        <div className="grid md:grid-cols-2 gap-10 px-8 max-w-6xl mx-auto w-full">

          {/* TEXT */}
          <div className="space-y-16">
  {steps.map((step, i) => (
    <StickyStep
      key={i}
      title={step.title}
      description={step.description}
      progress={scrollYProgress}
      index={i}
      total={steps.length}
    />
  ))}
</div>

          {/* VISUAL */}
          <div className="flex items-center justify-center">
            <VisualMock scrollYProgress={scrollYProgress} />
          </div>

        </div>
      </div>
    </section>
  );
}