"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "@/components/TargetBlankLink";
import { ArrowUpRight } from "lucide-react";

const aboutContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09 },
  },
};

const aboutLabelVariants: Variants = {
  hidden: { opacity: 0, y: -14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const aboutHeadingVariants: Variants = {
  hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0 0 0)",
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const aboutCopyVariants: Variants = {
  hidden: { opacity: 0, x: 22 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const aboutActionVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const About = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#f6f0e5] pt-12 pb-20 md:pt-16 md:pb-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          className="motion-reveal-item mx-auto max-w-7xl text-left sm:text-center"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.2 }}
          variants={aboutContainerVariants}
        >
          <motion.p
            variants={aboutLabelVariants}
            className="motion-reveal-item mb-6 inline-block border-b border-caramel pb-2 text-[11px] uppercase tracking-[0.38em] text-caramel font-sans font-semibold"
          >
            About Metro Group Construction
          </motion.p>

          <motion.h2
            variants={aboutHeadingVariants}
            className="motion-reveal-item font-cormorant text-[clamp(22px,3.5vw,46px)] leading-[1.1] text-premium-black md:whitespace-nowrap"
          >
            Quality Materials{" "}
            <span className="font-bold">•</span>
            {" "}Exceptional Craftsmanship{" "}
            <span className="font-bold">•</span>
            {" "}Thoughtful Design
          </motion.h2>

          <motion.div
            variants={aboutCopyVariants}
            className="motion-reveal-item mx-auto mt-10 max-w-4xl space-y-4 text-left text-[17px] leading-8 text-premium-black/80 font-sans sm:text-center sm:text-[18px] sm:leading-9"
          >
            <p>
              Metro Group Construction is a Wayne, NJ-based tile, stone and masonry contractor specializing in residential and commercial projects.
            </p>

            <p>
              We partner with a select group of architects, interior designers, homeowners and businesses who share our appreciation for quality materials, thoughtful design and exceptional workmanship.
            </p>

            <p>
              Our services include ceramic and porcelain tile installation, marble installation, natural stone installation, custom stonework and masonry solutions.
            </p>

            <p>
              Every project is personally led, from the first slab selection at the yard to the final polish on the last grout line.
            </p>

            <p>
              We believe material integrity, precision and skilled craftsmanship are the foundation of beautiful, functional and lasting spaces.
            </p>
          </motion.div>

          <motion.div variants={aboutActionVariants} className="motion-reveal-item mt-14 inline-block">
            <Link href="/about" className="group inline-flex min-h-12 items-center justify-center gap-3 bg-caramel px-7 text-[13px] uppercase tracking-[0.25em] text-white transition-colors hover:bg-[#9f6a25] font-sans">
              Discover Our Story
              <ArrowUpRight aria-hidden="true"
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;