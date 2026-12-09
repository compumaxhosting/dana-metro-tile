"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Principles() {
  const prefersReducedMotion = useReducedMotion();
  const revealDuration = prefersReducedMotion ? 0 : 0.8;

  return (
    <section className="bg-[#1e1916] pt-16 pb-24 md:pt-20 md:pb-28">
      <div className="max-w-[1220px] mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: revealDuration, ease: "easeOut" }}
        >
          <div className="mx-auto mb-6 w-fit">
            <h2 className="font-cormorant text-[38px] leading-tight text-premium-beige sm:text-[44px] md:text-[50px]">
              Our Approach to Craftsmanship
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-[820px] space-y-6 font-sans text-[18px] leading-8 text-theme-cream/75">
            <p>
              We partner with a select group of architects, interior designers and homeowners who value
              quality materials, thoughtful design and exceptional workmanship.
            </p>
            <p>
              Every project is personally overseen, from selecting natural stone and tile materials to the
              final installation details and finishing touches.
            </p>
            <p>
              At Metro Group Construction, we believe material integrity, precision and skilled
              craftsmanship are the foundation of exceptional results.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}