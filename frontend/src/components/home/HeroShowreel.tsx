'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function HeroShowreel() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#FAFAF9] flex items-center justify-center">
      {/* Background Media Container */}
      <div className="absolute inset-0 z-0">
        {/* Architectural Background Media */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
          poster="/images/bombayB1.webp"
          className={`h-full w-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-70' : 'opacity-0'
          }`}
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-interior-design-34204-large.mp4" type="video/mp4" />
        </video>

        {/* High-Resolution Architectural Fallback Image if video is buffering */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-80'
          }`}
        >
          <Image
            src="/images/bombayB1.webp"
            alt="OS Interiors architectural showreel"
            fill
            priority
            sizes="100vw"
            className="object-cover scale-105 filter brightness-[0.75] contrast-[1.1]"
          />
        </div>

        {/* Cinematic Edge Overlays: Top navbar fade, bottom canvas transition into #FAFAF9 */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAF9] via-[#0A0A0B]/40 to-black/60 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 pointer-events-none" />
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      </div>

      {/* Hero Center Editorial Content */}
      <div className="relative z-10 container-px text-center flex flex-col items-center">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/40 border border-white/20 backdrop-blur-md mb-6"
        >
          <span className="text-[#E8CD9B] text-xs">✦</span>
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-medium text-[#E8CD9B]">
            Corporate Fit-Out &bull; Turnkey Contracting &bull; In-House Millwork
          </span>
          <span className="text-[#E8CD9B] text-xs">✦</span>
        </motion.div>

        {/* Master Heading Pairing */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <span className="font-display font-light text-[32px] sm:text-[50px] md:text-[66px] lg:text-[78px] tracking-tight uppercase text-white block leading-[1.05]">
            Corporate &amp; Commercial
          </span>
          <span className="font-serif italic font-normal text-[36px] sm:text-[56px] md:text-[72px] lg:text-[88px] text-[#E8CD9B] block -mt-1 sm:-mt-2">
            Interior Designers Across India
          </span>
        </motion.h1>

        {/* Supporting description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-sm sm:text-base text-stone-200 font-light leading-relaxed drop-shadow"
        >
          From offices and headquarters to hospitality and retail spaces, we plan and deliver turnkey interiors across India—from the first design discussion to final handover.
        </motion.p>

        {/* Hero Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/services"
            className="rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-white text-[#0F0F12] hover:bg-[#8F6E38] hover:text-white transition-all duration-300 shadow-xl"
          >
            Explore Services
          </Link>
          <Link
            href="/contact"
            className="rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] border border-white/30 text-white hover:border-[#8F6E38] hover:text-white transition-all duration-300 bg-black/40 backdrop-blur-sm"
          >
            Request Consultation
          </Link>
        </motion.div>
      </div>

      {/* Floating Bottom HUD Bar */}
      <div className="absolute bottom-6 sm:bottom-10 inset-x-0 z-20 container-px flex items-center justify-center pointer-events-none">
        <div className="hidden md:flex flex-col items-center gap-1 text-center">
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-600 font-medium">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#8F6E38]" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
