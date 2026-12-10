"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "@/components/TargetBlankLink";
import { ArrowUpRight } from "lucide-react";

const servicesHeadingVariants: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const servicesGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const serviceCardVariants: Variants = {
  hidden: { opacity: 0, y: 34, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const servicesActionVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.42, ease: "easeOut" },
  },
};

const Disciplines = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-premium-black py-24 lg:py-32"
      style={{
        backgroundImage: "url('/images/gallery-foyer.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/55 to-black/80" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.h2
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.2 }}
          variants={servicesHeadingVariants}
          className="motion-reveal-item mx-auto mb-12 max-w-5xl text-left font-cormorant text-[clamp(38px,5vw,68px)] leading-[1.1] text-white sm:text-center"
        >
          Our Professional Construction &amp; Installation Services
        </motion.h2>

        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.15 }}
          variants={servicesGridVariants}
          className="motion-reveal-item grid gap-6 lg:grid-cols-3"
        >
          <motion.article variants={serviceCardVariants} className="motion-reveal-item flex h-full flex-col border border-premium-beige/25 bg-premium-black/80 p-7 sm:p-9">
            <h3 className="font-cormorant text-[32px] leading-[1.15] text-white">
              Tile Installation Services
            </h3>
            <p className="mt-5 font-sans text-[16px] leading-7 text-white/80">
              Looking for professional tile contractors in Wayne, NJ? Metro Group Construction provides quality ceramic and porcelain tile installation for residential and commercial spaces.
            </p>
            <p className="mt-6 font-sans text-[15px] font-semibold leading-6 text-premium-beige">
              Our tile installation services include:
            </p>
            <ul className="services-list mt-3 space-y-2 font-sans text-[15px] leading-6 text-white/85">
              <li>Ceramic tile installation</li>
              <li>Porcelain tile installation</li>
              <li>Floor and wall tile installation</li>
              <li>Bathroom and shower tile installation</li>
              <li>Kitchen tile installation</li>
              <li>Custom tile layouts and detailing</li>
            </ul>
            <p className="mt-6 font-sans text-[16px] leading-7 text-white/80">
              We focus on precision, clean finishes and quality workmanship to create attractive and durable tiled surfaces.
            </p>
          </motion.article>

          <motion.article variants={serviceCardVariants} className="motion-reveal-item flex h-full flex-col border border-premium-beige/25 bg-premium-black/80 p-7 sm:p-9">
            <h3 className="font-cormorant text-[32px] leading-[1.15] text-white">
              Marble &amp; Natural Stone Installation
            </h3>
            <p className="mt-5 font-sans text-[16px] leading-7 text-white/80">
              We specialize in marble and natural stone installation, bringing natural materials and refined craftsmanship together to create distinctive interior spaces.
            </p>
            <p className="mt-6 font-sans text-[15px] font-semibold leading-6 text-premium-beige">
              Our stone services include:
            </p>
            <ul className="services-list mt-3 space-y-2 font-sans text-[15px] leading-6 text-white/85">
              <li>Marble installation</li>
              <li>Natural stone installation</li>
              <li>Travertine installation</li>
              <li>Stone slab installation</li>
              <li>Custom stone surfaces</li>
              <li>Stone detailing and finishing</li>
            </ul>
            <p className="mt-6 font-sans text-[16px] leading-7 text-white/80">
              From material selection to final installation, we emphasize the natural beauty, character and integrity of every stone.
            </p>
          </motion.article>

          <motion.article variants={serviceCardVariants} className="motion-reveal-item flex h-full flex-col border border-premium-beige/25 bg-premium-black/80 p-7 sm:p-9">
            <h3 className="font-cormorant text-[32px] leading-[1.15] text-white">
              Custom Masonry Services
            </h3>
            <div className="mt-5 space-y-5 font-sans text-[16px] leading-7 text-white/80">
              <p>
                Metro Group Construction provides custom masonry solutions for residential and commercial projects.
              </p>
              <p>
                Our masonry work combines quality materials, precise installation and attention to architectural details to deliver durable and visually appealing results.
              </p>
              <p>
                We approach every masonry project with a focus on craftsmanship, functionality and lasting quality.
              </p>
            </div>
          </motion.article>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.2 }}
          variants={servicesActionVariants}
          className="motion-reveal-item mt-12 flex justify-start sm:justify-center"
        >
          <Link
            href="/services"
            className="group inline-flex min-h-12 items-center justify-center gap-3 bg-caramel px-8 font-sans text-[13px] uppercase tracking-[0.25em] text-white transition-colors hover:bg-[#9f6a25]"
          >
            Explore Our Services
            <ArrowUpRight
              aria-hidden="true"
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Disciplines;