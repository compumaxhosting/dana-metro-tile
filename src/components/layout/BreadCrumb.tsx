"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface BreadCrumbProps {
  label: string;
  title: string;
  highlight: string;
  primaryButton?: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
  animateOnScroll?: boolean;
}

const breadCrumbContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const breadCrumbTextVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const breadCrumbActionsVariants: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function BreadCrumb({
  label,
  title,
  highlight,
  primaryButton,
  secondaryButton,
  animateOnScroll = false,
}: BreadCrumbProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animateOnScroll && !prefersReducedMotion;

  return (
    <section className="bg-premium-black/80 py-10 lg:py-10">
      <div className="max-w-[1220px] mx-auto px-6">
        <motion.div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-16"
          initial={shouldAnimate ? "hidden" : false}
          whileInView={shouldAnimate ? "visible" : undefined}
          viewport={{ once: true, amount: 0.3 }}
          variants={breadCrumbContainerVariants}
        >
          {/* Left */}
          <motion.div
            className="motion-reveal-item"
            variants={breadCrumbTextVariants}
          >
            <p className="font-sans text-[12px] uppercase tracking-[5px] text-premium-beige mb-8">
              {label}
            </p>

            <h3 className="font-cormorant text-theme-cream text-[40px] lg:text-[68px] leading-[1.05]">
              {title}{" "}
              <span className="italic text-premium-beige">{highlight}</span>
            </h3>
          </motion.div>

          {/* Right */}
<motion.div
  className="motion-reveal-item flex flex-col sm:flex-row gap-4 w-full lg:w-auto lg:shrink-0"
  variants={breadCrumbActionsVariants}
>
  {primaryButton && (
    <a
      href={primaryButton.href}
      className="w-full sm:w-auto sm:min-w-[300px] bg-caramel hover:bg-premium-black text-theme-cream transition text-white uppercase tracking-[3px] md:tracking-[4px] text-[10px] md:text-[12px] font-sans px-6 md:px-10 py-4 flex items-center justify-start gap-3 sm:justify-center"
    >
      {primaryButton.text}
      <span className="text-base"><ArrowUpRight aria-hidden="true" /></span>
    </a>
  )}

  {secondaryButton && (
    <a
      href={secondaryButton.href}
      className="w-full sm:w-auto sm:min-w-[200px] border border-white/25 text-theme-cream hover:bg-white/5 transition uppercase tracking-[3px] md:tracking-[4px] text-[10px] md:text-[12px] font-sans px-6 md:px-10 py-4 flex items-center justify-start sm:justify-center"
    >
      {secondaryButton.text}
    </a>
  )}
</motion.div>
        </motion.div>
      </div>
    </section>
  );
}