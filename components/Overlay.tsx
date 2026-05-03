"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  // Section 1: Name and Title (Center)
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.20, 1], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.20, 1], [0, -100, -100]);

  // Section 2: Automation (Left aligned)
  const opacity2 = useTransform(scrollYProgress, [0, 0.20, 0.25, 0.40, 0.45, 1], [0, 0, 1, 1, 0, 0]);
  const y2 = useTransform(scrollYProgress, [0, 0.20, 0.45, 1], [100, 100, -100, -100]);

  // Section 3: AI Agents (Right aligned)
  const opacity3 = useTransform(scrollYProgress, [0, 0.45, 0.50, 0.65, 0.70, 1], [0, 0, 1, 1, 0, 0]);
  const y3 = useTransform(scrollYProgress, [0, 0.45, 0.70, 1], [100, 100, -100, -100]);

  // Section 4: Commerce & Business (Center aligned)
  const opacity4 = useTransform(scrollYProgress, [0, 0.70, 0.75, 0.9, 1], [0, 0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0, 0.70, 1], [100, 100, -100]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-center text-white px-8 md:px-24">
      
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          Abdullah Ibrahim
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-lg">
          Web Developer, AI Specialist & Vibe Coder.
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col items-start justify-center max-w-2xl mx-auto md:ml-24"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
          I build intelligent <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
            automation systems.
          </span>
        </h2>
        <p className="mt-6 text-xl text-gray-400 font-light max-w-md">
          Streamlining complex workflows with high-conversion outreach pipelines.
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col items-end justify-center max-w-2xl mx-auto md:mr-24 text-right"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Deploying autonomous <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
            AI agents.
          </span>
        </h2>
        <p className="mt-6 text-xl text-gray-400 font-light max-w-md text-right ml-auto">
          Creating digital workers that scale operations, make decisions, and grow businesses organically.
        </p>
      </motion.div>

      {/* Section 4 */}
      <motion.div
        style={{ opacity: opacity4, y: y4 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-3xl mx-auto"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Bridging tech & <br />
          <span className="text-gray-400">commerce logic.</span>
        </h2>
        <p className="mt-6 text-xl text-gray-400 font-light max-w-lg mx-auto">
          Combining a formal study of commerce with 1+ years of real-time client experience to ensure every line of code delivers measurable ROI.
        </p>
      </motion.div>

    </div>
  );
}
