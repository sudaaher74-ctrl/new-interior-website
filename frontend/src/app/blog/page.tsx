import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { BLOG_POSTS, SITE_URL } from '@/seo';

export const metadata: Metadata = {
  title: 'Interior Design and Cost Guides | OS Interior',
  description:
    'Helpful guides on office design costs, planning a workspace, choosing a contractor, and renovating a business space.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Interior Design and Cost Guides | OS Interior',
    description:
      'Read our guides on project costs, office layouts, and interior design and construction.',
    url: `${SITE_URL}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#0F0F12] pt-28 sm:pt-36 pb-24">
      {/* Soft Ambient Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-[#8F6E38]/5 blur-[160px] rounded-full pointer-events-none" />

      {/* Hero Header */}
      <div className="container-px relative z-10 mb-16 sm:mb-20">
        <Breadcrumbs
          items={[
            { name: 'Advisory Guides', path: '/blog' },
          ]}
        />

        <div className="max-w-4xl">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#8F6E38] block mb-3">
            ✦ PLANNING YOUR SPACE ✦
          </span>
          <h1 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#0F0F12] leading-[1.05]">
            BUSINESS INTERIOR <br />
            <span className="font-serif italic font-normal text-[#8F6E38]">
              COSTS, IDEAS &amp; ADVICE
            </span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-stone-600 font-light max-w-2xl leading-relaxed">
            Clear, useful information to help you plan an office, restaurant, shop, or other business space.
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="container-px relative z-10 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-[24px] bg-white border border-stone-200/90 overflow-hidden flex flex-col justify-between hover:border-[#8F6E38]/50 hover:shadow-lg transition-all duration-300 shadow-sm group"
            >
              <div className="relative h-60 w-full overflow-hidden bg-stone-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#0F0F12] border border-stone-200 shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs text-stone-500 mb-3">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#8F6E38]" />
                      {post.readTime}
                    </span>
                    <span>&bull;</span>
                    <span>{post.author}</span>
                  </div>

                  <h2 className="font-display font-light text-2xl uppercase tracking-tight text-[#0F0F12] group-hover:text-[#8F6E38] transition-colors leading-snug mb-3">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8F6E38] group-hover:text-[#0F0F12] transition-colors"
                  >
                    Read Guide
                    <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Cross-Link Conversion Banner */}
      <div className="container-px relative z-10">
        <div className="rounded-[32px] bg-[#F5F3EE] border border-stone-200/90 p-8 sm:p-14 text-center max-w-4xl mx-auto shadow-sm">
          <span className="text-xs uppercase tracking-[0.25em] font-medium text-[#8F6E38] block mb-3">
            ✦ PLANNING A NEW SPACE? ✦
          </span>
          <h2 className="font-display font-light text-3xl sm:text-4xl uppercase tracking-tight text-[#0F0F12] mb-4">
            Ask for a Layout and Cost Estimate
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-light max-w-xl mx-auto mb-8 leading-relaxed">
            Share your floor plan or the address of a space you are considering. Our team will review it and prepare a cost estimate within 48 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#0F0F12] text-white hover:bg-[#8F6E38] transition-all duration-300 shadow-md"
            >
              Talk to Our Team
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] bg-white text-[#0F0F12] hover:border-[#8F6E38] hover:text-[#8F6E38] border border-stone-300 transition-colors shadow-sm"
            >
              See Our Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
