"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "@/components/TargetBlankLink";
import { ArrowUpRight } from "lucide-react";
import PortfolioProjectGallery from "./PortfolioProjectGallery";

const portfolioContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const portfolioEyebrowVariants: Variants = {
  hidden: { opacity: 0, scaleX: 0.82 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const portfolioTitleVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const portfolioCopyVariants: Variants = {
  hidden: { opacity: 0, x: -22 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const portfolioGalleryVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const portfolioActionVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.42, ease: "easeOut" },
  },
};

export default function PortfolioHome() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-theme-cream px-5 py-20 md:py-28">
      <motion.div
        className="motion-reveal-item mx-auto max-w-5xl text-left sm:text-center"
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.15 }}
        variants={portfolioContainerVariants}
      >
        <motion.p
          variants={portfolioEyebrowVariants}
          className="motion-reveal-item mb-5 inline-block border-b border-caramel pb-2 text-xs uppercase tracking-[0.4em] text-caramel font-sans"
        >
          Our Recent Construction &amp; Installation Projects
        </motion.p>

        <motion.h2
          variants={portfolioTitleVariants}
          className="motion-reveal-item font-cormorant text-[clamp(36px,4.5vw,64px)] leading-[1.08] text-premium-black"
        >
          <span className="block">Craftsmanship You Can See.</span>
          <span className="block">Quality You Can Appreciate.</span>
        </motion.h2>

        <motion.div
          variants={portfolioCopyVariants}
          className="motion-reveal-item mx-auto mt-8 max-w-4xl space-y-5 text-left font-sans text-[17px] leading-8 text-premium-black/80 sm:text-center"
        >
          <p>
            Explore selected projects completed by Metro Group Construction,
            showcasing our expertise in tile installation, marble, natural
            stone and custom masonry.
          </p>
          <p>
            From luxury bathroom installations and elegant kitchen tilework to
            distinctive stone features and detailed flooring, our portfolio
            reflects our commitment to precision and thoughtful craftsmanship.
          </p>
          <p>
            Each project is approached with careful attention to materials,
            design and finishing details.
          </p>
        </motion.div>

        <motion.div variants={portfolioGalleryVariants} className="motion-reveal-item">
          <PortfolioProjectGallery />
        </motion.div>

        <motion.div variants={portfolioActionVariants} className="motion-reveal-item mt-10">
          <Link
            href="/gallery"
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-caramel px-8 font-sans text-[13px] uppercase tracking-[0.25em] text-white transition-colors hover:bg-[#9f6a25]"
          >
            View Our Project Gallery
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
