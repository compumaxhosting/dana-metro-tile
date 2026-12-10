"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "@/components/TargetBlankLink";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const contactCardGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09 },
  },
};

const contactCardVariants: Variants = {
  hidden: { opacity: 0, rotateX: 10, y: 16, scale: 0.97 },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function BlogsHome() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-theme-cream px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="motion-reveal-item mx-auto max-w-4xl text-left sm:text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -18 }}
          whileInView={
            prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-caramel underline decoration-caramel/60 underline-offset-4 font-sans">
            Contact Metro Group Construction
          </p>
          <h2 className="font-cormorant text-[clamp(40px,5vw,68px)] leading-[1.08] text-premium-black">
            Let&apos;s Bring Your Project to Life
          </h2>
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-left font-sans text-[17px] leading-8 text-premium-black/80 sm:text-center">
            <p>
              Looking for a professional tile, stone or masonry contractor in
              Wayne, NJ?
            </p>
            <p>
              Whether you are planning a residential improvement, commercial
              installation or custom stonework project, Metro Group
              Construction is ready to discuss your ideas.
            </p>
            <p>
              Contact our team to learn more about our services and request a
              project consultation.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="motion-reveal-item mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: 900 }}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.18 }}
          variants={contactCardGridVariants}
        >
          <motion.div
            variants={contactCardVariants}
            className="motion-reveal-item flex min-h-[145px] flex-col items-start justify-start gap-3 border border-caramel/20 bg-white/70 p-6 text-left sm:items-center sm:text-center"
          >
            <MapPin aria-hidden="true" className="text-caramel" size={22} />
            <div className="flex flex-col items-start gap-1 sm:items-center">
              <p className="font-cormorant text-[23px] leading-7 text-premium-black">
                Metro Group Construction
              </p>
              <p className="font-sans text-[15px] leading-6 text-premium-black/75">
                Wayne, New Jersey
              </p>
            </div>
          </motion.div>

          <motion.a
            href="tel:5512067097"
            variants={contactCardVariants}
            className="motion-reveal-item flex min-h-[145px] flex-col items-start justify-start gap-3 border border-caramel/20 bg-white/70 p-6 text-left sm:items-center sm:text-center transition-colors hover:border-caramel"
          >
            <Phone aria-hidden="true" className="text-caramel" size={22} />
            <p className="font-sans text-[15px] leading-6 text-premium-black/75">
              Phone: 551-206-7097
            </p>
          </motion.a>

          <motion.a
            href="mailto:info@metrogroupconstruction.com"
            aria-label="Email Metro Group Construction at info@metrogroupconstruction.com"
            variants={contactCardVariants}
            className="motion-reveal-item flex min-h-[145px] flex-col items-start justify-start gap-3 border border-caramel/20 bg-white/70 p-6 text-left transition-colors hover:border-caramel sm:col-span-2 sm:items-center sm:text-center lg:col-span-1"
          >
            <Mail aria-hidden="true" className="text-caramel" size={22} />
            <span className="break-all font-sans text-[15px] leading-6 text-premium-black/75">
              info@metrogroupconstruction.com
            </span>
          </motion.a>
        </motion.div>

        <motion.div
          className="motion-reveal-item mt-10 flex justify-start sm:justify-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.94 }}
          whileInView={
            prefersReducedMotion
              ? undefined
              : { opacity: 1, y: 0, scale: 1 }
          }
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
        >
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-caramel px-8 font-sans text-[13px] uppercase tracking-[0.25em] text-white transition-colors hover:bg-[#9f6a25]"
          >
            Request a Consultation
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}