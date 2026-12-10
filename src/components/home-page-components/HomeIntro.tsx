"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "@/components/TargetBlankLink";
import { ArrowUpRight } from "lucide-react";

const introContainerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.1,
    },
  },
};

const introItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function HomeIntro() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-theme-cream px-5 pt-12 pb-20 sm:pt-14 sm:pb-24 md:pt-16 md:pb-28">
      <motion.div
        className="motion-reveal-item mx-auto max-w-[1200px] text-left sm:text-center"
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2 }}
        variants={introContainerVariants}
      >
        <motion.h3
          variants={introItemVariants}
          className="motion-reveal-item mx-auto max-w-[900px] text-left font-cormorant text-[28px] leading-[1.2] text-caramel sm:text-center sm:text-[34px] md:text-[40px]"
        >
          Professional Construction, Tile Installation, Stonework &amp; Masonry Services Across
          Northern New Jersey
        </motion.h3>

        <motion.div
          variants={introItemVariants}
          className="motion-reveal-item mx-auto mt-8 max-w-[800px] space-y-5 text-left font-sans text-[16px] leading-8 text-premium-black/80 sm:text-center sm:text-[17px]"
        >
          <p>
            Welcome to Metro Group Construction, a professional construction company based in Wayne,
            New Jersey, specializing in high-quality tile installation, natural stone, marble, porcelain
            tile and custom masonry services.
          </p>
          <p>
            We provide residential and commercial installation solutions for homeowners, businesses,
            architects and interior designers throughout Northern New Jersey. From elegant bathroom
            tile installations and custom stone surfaces to detailed masonry work, our focus is on
            quality craftsmanship, precision and lasting results.
          </p>
          <p>
            As a trusted specialty construction contractor in Wayne, NJ, we approach every project with
            attention to detail, carefully selected materials and personalized service.
          </p>
        </motion.div>

        <motion.div
          variants={introItemVariants}
          className="motion-reveal-item mt-10 flex flex-col items-start justify-center gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-caramel px-7 font-sans text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#9f6a25]"
          >
            Request a Consultation
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          <Link
            href="/gallery"
            className="inline-flex min-h-12 items-center justify-center gap-3 border border-caramel px-7 font-sans text-xs uppercase tracking-[0.2em] text-premium-black transition-colors hover:bg-caramel hover:text-white"
          >
            Explore Our Projects
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
