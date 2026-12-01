'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function EditorialManifesto() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#FAFAF9] text-[#0F0F12] py-24 md:py-36 px-5 sm:px-8 border-b border-stone-200/80">
      <span id="philosophy" className="sr-only" />
      {/* Subtle ambient radial background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#8F6E38]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] font-medium text-[#8F6E38] mb-8"
        >
          <span>✦</span>
          <span>OUR SIGNATURE</span>
          <span>✦</span>
        </motion.div>

        {/* Giant Cormorant Garamond Italic Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-[28px] sm:text-[40px] md:text-[52px] lg:text-[58px] leading-[1.25] font-normal text-[#0F0F12]"
        >
          <span className="text-[#8F6E38] font-serif not-italic mr-2 text-3xl sm:text-5xl lg:text-6xl select-none">
            &ldquo;
          </span>
          Good design starts with understanding how people work. We plan every space for comfort, collaboration and the needs of a growing business, then bring it to life with care and precision.
          <span className="text-[#8F6E38] font-serif not-italic ml-2 text-3xl sm:text-5xl lg:text-6xl select-none">
            &rdquo;
          </span>
        </motion.blockquote>

        {/* Refined supporting paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-2xl mx-auto text-sm sm:text-base text-stone-600 font-light leading-relaxed"
        >
          From the first site visit to the final handover, our team works closely with you to create practical, welcoming spaces that serve your people and your business for years to come.
        </motion.p>
      </div>
    </section>
  );
}
