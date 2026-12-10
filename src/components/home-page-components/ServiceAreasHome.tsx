"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "@/components/TargetBlankLink";

const serviceAreas = [
  {
    county: "Passaic County, NJ",
    description:
      "Professional tile installation, marble, natural stone and masonry services throughout Passaic County.",
  },
  {
    county: "Bergen County, NJ",
    description:
      "Quality tile, stone and masonry solutions for residential and commercial projects throughout Bergen County.",
  },
  {
    county: "Morris County, NJ",
    description:
      "Professional installation and custom stonework services throughout Morris County.",
  },
  {
    county: "Essex County, NJ",
    description:
      "Specialized tile installation, stonework and masonry services throughout Essex County.",
  },
];

const serviceAreaGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09 },
  },
};

const serviceAreaCardVariants: Variants = {
  hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0 0 0)",
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function ServiceAreasHome() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-theme-cream px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="motion-reveal-item mx-auto max-w-4xl text-left sm:text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -18 }}
          whileInView={
            prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="font-cormorant text-[clamp(38px,4.5vw,64px)] leading-[1.08] text-premium-black">
            Our Service Areas in Northern New Jersey
          </h2>
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-left font-sans text-[17px] leading-8 text-premium-black/80 sm:text-center">
            <p>
              Metro Group Construction proudly provides professional tile
              installation, stonework and masonry services throughout Northern
              New Jersey.
            </p>
            <p>
              Based in Wayne, NJ, we serve residential and commercial customers
              across four counties.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="motion-reveal-item mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.18 }}
          variants={serviceAreaGridVariants}
        >
          {serviceAreas.map((area) => (
            <motion.article
              key={area.county}
              variants={serviceAreaCardVariants}
              className="motion-reveal-item border border-caramel/20 bg-white/70 p-6 sm:p-7"
            >
              <h3 className="flex items-center gap-3 font-cormorant text-[27px] leading-[1.15] text-caramel">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-caramel"
                />
                {area.county}
              </h3>
              <p className="mt-4 font-sans text-[15px] leading-7 text-premium-black/80">
                {area.description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="motion-reveal-item mx-auto mt-12 max-w-4xl space-y-4 text-left font-sans text-[17px] leading-8 text-premium-black/80 sm:text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={
            prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <p>
            Whether you are planning a new installation, upgrading an existing
            space or working on a custom architectural project, Metro Group
            Construction is ready to discuss your requirements.
          </p>
          <p>
            Looking for a tile, stone or masonry contractor in Wayne, NJ or
            surrounding counties?
            <br />
            <Link
              href="/contact"
              className="font-semibold text-caramel underline decoration-caramel/60 underline-offset-4 transition-colors hover:text-[#9f6a25]"
            >
              Contact our team
            </Link>{" "}
            to discuss your project and confirm service availability.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
