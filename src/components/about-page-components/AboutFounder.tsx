"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function AboutFounder() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-theme-cream">
      <div className="mx-auto max-w-[1200px] px-6 py-20 text-center md:py-24">
        <p className="about-text-reveal underline-reveal mb-6 font-sans text-[12px] font-medium uppercase tracking-[5px] text-caramel">
          About Metro Group Construction
        </p>

        <h2 className="about-text-reveal about-text-reveal-delayed font-cormorant text-[42px] leading-[1.08] text-premium-black sm:text-[52px] md:text-[68px]">
          Professional Tile, Stone &amp;{" "}
          <span className="block sm:whitespace-normal md:whitespace-nowrap">
            Masonry Contractors in{" "}
            <span className="italic text-caramel">Wayne, NJ</span>
          </span>
        </h2>

        <motion.div
          className="mx-auto mt-8 max-w-[850px] space-y-6 text-center font-sans text-[18px] leading-[1.8] text-premium-black/80 md:text-[19px]"
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            ease: "easeOut",
          }}
        >
          <p>
            Metro Group Construction is a professional tile, stone and masonry contractor based in Wayne,
            New Jersey, specializing in high-quality residential and commercial projects. Our services
            include tile installation, marble installation, porcelain tile installation, natural stone
            installation, custom stonework and masonry solutions.
          </p>
          <p>
            We proudly serve homeowners, businesses, architects and interior designers throughout Passaic
            County, Bergen County, Morris County and Essex County, NJ.
          </p>
          <p>
            With a commitment to quality craftsmanship, precision and attention to detail, we deliver
            customized, durable and beautifully finished spaces tailored to each project.
          </p>
        </motion.div>
      </div>
    </section>
  );
}