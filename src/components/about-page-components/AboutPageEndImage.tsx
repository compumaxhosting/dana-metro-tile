"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "@/components/TargetBlankLink";

export default function AboutPageEndImage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-theme-cream py-20 md:py-28">
      <div className="mx-auto max-w-[1220px] px-6">
        <motion.div
          className="mx-auto max-w-[900px] text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.8,
            ease: "easeOut",
          }}
        >
          <div className="mx-auto mb-5 w-fit">
            <p className="font-sans text-[12px] uppercase tracking-[5px] text-caramel">
              Serving Northern New Jersey
            </p>
            <motion.span
              aria-hidden="true"
              className="mt-2 block h-px origin-left bg-caramel"
              initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.35,
                ease: "easeOut",
              }}
            />
          </div>
          <h3 className="font-cormorant text-[38px] leading-[1.08] font-light text-premium-black md:text-[48px]">
            Based in Wayne, serving homes and businesses across Northern New Jersey
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {["Passaic County, NJ", "Bergen County, NJ", "Morris County, NJ", "Essex County, NJ"].map(
              (county, index) => (
                <motion.div
                  key={county}
                  className="border border-caramel/30 bg-white px-4 py-5 font-sans text-[14px] text-premium-black"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    delay: prefersReducedMotion ? 0 : index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -4,
                          scale: 1.02,
                          borderColor: "#b07932",
                          boxShadow: "0 10px 24px rgba(17, 12, 9, 0.12)",
                          transition: { duration: 0.2, ease: "easeOut" },
                        }
                  }
                >
                  {county}
                </motion.div>
              ),
            )}
          </div>
          <p className="mx-auto mt-8 max-w-[700px] font-sans text-[16px] leading-[1.7] text-premium-black/80">
            Looking for experienced tile, stone or masonry contractors in Northern New Jersey?
            Contact Metro Group Construction to discuss your project.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex border border-caramel bg-caramel px-8 py-4 font-sans text-[13px] font-semibold uppercase tracking-[2px] text-white transition-colors hover:bg-transparent hover:text-caramel"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}