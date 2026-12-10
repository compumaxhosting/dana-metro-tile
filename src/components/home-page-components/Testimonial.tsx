"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Testimonial() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#f2eee7] px-5 py-20 lg:py-32">
      <div className="mx-auto max-w-4xl text-left sm:text-center">
        <motion.h2
          className="motion-reveal-item font-cormorant text-[clamp(40px,5vw,64px)] leading-[1.08] text-premium-black"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, scale: 0.9, rotate: -1.5 }
          }
          whileInView={
            prefersReducedMotion
              ? undefined
              : { opacity: 1, scale: 1, rotate: 0 }
          }
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          What Our Clients Say
        </motion.h2>

        <div className="mx-auto mt-8 max-w-3xl space-y-5 text-left font-sans text-[17px] leading-8 text-premium-black/80 sm:text-center">
          <motion.p
            className="motion-reveal-item"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, x: 0 }
            }
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.06 }}
          >
            Our clients value quality craftsmanship, attention to detail and
            professional project execution.
          </motion.p>
          <motion.p
            className="motion-reveal-item"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, x: 0 }
            }
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.12 }}
          >
            We take pride in building lasting relationships with homeowners,
            architects and interior designers through thoughtful collaboration
            and carefully completed projects.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
