import React from 'react';
import type { Metadata } from 'next';
import HeroShowreel from '@/components/home/HeroShowreel';
import EditorialManifesto from '@/components/home/EditorialManifesto';
import FiguresMetrics from '@/components/home/FiguresMetrics';
import RunningMarquee from '@/components/home/RunningMarquee';
import ServicesTotem from '@/components/home/ServicesTotem';
import ClientAdvantages from '@/components/home/ClientAdvantages';
import VerifiedReviews from '@/components/home/VerifiedReviews';
import EditorialCTA from '@/components/home/EditorialCTA';
import FAQAccordion from '@/components/home/FAQAccordion';
import { FAQS } from '@/data/interiorData';
import Link from 'next/link';
import { ArrowUpRight, Building2 } from 'lucide-react';
import { getFAQSchema, SERVICES_CATALOG } from '@/seo';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Business Interior Designers Across India | OS Interior',
  description:
    'OS Interior designs and builds offices, restaurants, shops, and business spaces across India, from planning and construction to final handover.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const faqSchema = getFAQSchema(FAQS);

  return (
    <div className="w-full bg-[#FAFAF9] selection:bg-[#8F6E38] selection:text-white">
      {/* FAQ Schema for Rich Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Fullscreen Cinematic Hero Showreel */}
      <HeroShowreel />

      {/* Commercial Services Fast-Track Nav for B2B Crawlers & Users */}
      <section className="bg-[#F5F3EE] border-y border-stone-200/80 py-10 px-5 sm:px-8">
        <div className="container-px">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8F6E38] font-semibold block">
                Interior Services for Businesses
              </span>
              <h2 className="font-display text-xl sm:text-2xl uppercase tracking-tight text-[#0F0F12] mt-1">
                Spaces We Design and Build
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs text-[#8F6E38] hover:text-[#0F0F12] uppercase tracking-wider font-semibold"
            >
              <span>View All Services</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SERVICES_CATALOG.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group p-4 rounded-xl bg-white border border-stone-200/90 hover:border-[#8F6E38] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <Building2 className="h-4 w-4 text-[#8F6E38] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold text-[#0F0F12] block uppercase tracking-wide group-hover:text-[#8F6E38] transition-colors leading-snug">
                    {service.shortTitle}
                  </span>
                </div>
                <span className="text-[10px] text-stone-500 uppercase tracking-wider mt-3 block group-hover:text-[#8F6E38] transition-colors">
                  Explore Scope &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Editorial Signature Manifesto */}
      <EditorialManifesto />

      {/* 3. By the Numbers Metrics ("In Figures") */}
      <FiguresMetrics />

      {/* 4. Infinite Running Line Marquee */}
      <RunningMarquee />

      {/* 5. Stacking Services Totem (Sticky Card Sequence) */}
      <ServicesTotem />

      {/* India-wide project coverage */}
      <section className="bg-[#FAFAF9] py-20 px-5 sm:px-8 border-b border-stone-200/80">
        <div className="container-px flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#8F6E38] block mb-2">
              ✦ WHERE WE WORK ✦
            </span>
            <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#0F0F12]">
              Business Interiors <span className="font-serif italic text-[#8F6E38]">Across India</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-600 font-light max-w-xl leading-relaxed">
              We design and build offices, restaurants, shops, and other business spaces for clients across India.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F0F12] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#8F6E38]"
          >
            Discuss Your Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 6. Client Advantages / Disciplines Grid */}
      <ClientAdvantages />

      {/* 7. Verified Client Reviews */}
      <VerifiedReviews />

      {/* 8. High-Impact Editorial CTA Banner */}
      <EditorialCTA />

      {/* 9. FAQ Accordion */}
      <FAQAccordion />
    </div>
  );
}
