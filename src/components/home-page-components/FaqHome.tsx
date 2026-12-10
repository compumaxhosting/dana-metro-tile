"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const faqListVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const faqItemVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const faqs = [
  {
    question: "What services does Metro Group Construction provide?",
    answer:
      "Metro Group Construction specializes in ceramic and porcelain tile installation, marble installation, natural stone installation, custom stonework and masonry services for residential and commercial projects.",
  },
  {
    question: "Where is Metro Group Construction located?",
    answer:
      "Metro Group Construction is based in Wayne, New Jersey, and serves customers throughout Northern New Jersey.",
  },
  {
    question: "Which counties does Metro Group Construction serve?",
    answer:
      "We serve Passaic County, Bergen County, Morris County and Essex County, NJ.",
  },
  {
    question:
      "Does Metro Group Construction provide residential and commercial services?",
    answer:
      "Yes. We work with homeowners, businesses, architects and interior designers on residential and commercial tile, stone and masonry projects.",
  },
  {
    question: "Do you install marble and porcelain tile?",
    answer:
      "Yes. Our services include marble installation, porcelain tile installation, ceramic tile installation and natural stone installation.",
  },
  {
    question: "How can I request a project consultation?",
    answer:
      "Contact Metro Group Construction by phone or email to discuss your project requirements and arrange a consultation.",
  },
];

export default function FaqHome() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-black px-5 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          className="motion-reveal-item text-left font-cormorant text-[clamp(38px,4.5vw,64px)] leading-[1.08] text-white sm:text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -18 }}
          whileInView={
            prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          Frequently Asked Questions
        </motion.h2>

        <motion.div
          className="motion-reveal-item mt-10 border-t border-caramel/30"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.12 }}
          variants={faqListVariants}
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <motion.article
                key={faq.question}
                variants={faqItemVariants}
                className="motion-reveal-item border-b border-caramel/30"
              >
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-cormorant text-[23px] leading-[1.25] text-white transition-colors hover:text-caramel sm:text-[26px]"
                  >
                    {faq.question}
                    <ChevronDown
                      aria-hidden="true"
                      size={22}
                      className={`shrink-0 text-caramel transition-transform duration-[250ms] ease-in-out motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-[250ms] ease-in-out motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-6 pr-8 font-sans text-[16px] leading-7 text-white/80">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
