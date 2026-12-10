"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const reasons = [
  {
    title: "Specialized Expertise:",
    description: "Tile, marble, natural stone and masonry installation.",
  },
  {
    title: "Quality Materials:",
    description: "Attention to material selection and integrity.",
  },
  {
    title: "Precision & Detail:",
    description: "Careful installation and refined finishing.",
  },
  {
    title: "Personal Project Attention:",
    description:
      "Projects personally led from material selection through final detailing.",
  },
  {
    title: "Residential & Commercial Services:",
    description:
      "Solutions for homeowners, businesses, architects and designers.",
  },
  {
    title: "Craftsmanship:",
    description: "A commitment to durable, functional and beautiful results.",
  },
];

const reasonListVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const reasonCardVariants: Variants = {
  hidden: (index: number) => ({
    opacity: 0,
    x: index % 2 === 0 ? -28 : 28,
    rotateY: index % 2 === 0 ? 5 : -5,
  }),
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function WhyChooseMetro() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#f6f0e5] px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-left sm:text-center">
          <motion.h2
            className="motion-reveal-item font-cormorant text-[clamp(38px,4.5vw,64px)] leading-[1.08] text-premium-black"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }
            }
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            Why Choose Metro Group Construction?
          </motion.h2>
          <motion.div
            className="motion-reveal-item mx-auto mt-6 max-w-3xl space-y-4 text-left font-sans text-[17px] leading-8 text-premium-black/80 sm:text-center"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
          >
            <p>
              Choosing the right construction contractor is important for the
              quality and success of your project.
            </p>
            <p>
              At Metro Group Construction, we believe exceptional results begin
              with the right materials, careful planning and professional
              craftsmanship.
            </p>
          </motion.div>
        </div>

        <motion.ul
          className="motion-reveal-item mt-12 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.18 }}
          variants={reasonListVariants}
        >
          {reasons.map((reason, index) => (
            <motion.li
              key={reason.title}
              custom={index}
              variants={reasonCardVariants}
              className="motion-reveal-item flex items-start gap-4 border border-caramel/20 bg-theme-cream p-5"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-caramel"
              />
              <p className="font-sans text-[15px] leading-7 text-premium-black/80">
                <strong className="font-semibold text-premium-black">
                  {reason.title}
                </strong>{" "}
                {reason.description}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          className="motion-reveal-item mx-auto mt-12 max-w-4xl text-left font-sans text-[17px] leading-8 text-premium-black/80 sm:text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={
            prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          Our goal is to create spaces that reflect the quality of the
          materials and the care invested in every detail.
        </motion.p>
      </div>
    </section>
  );
}
