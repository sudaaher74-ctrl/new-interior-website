import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact OS Interior | Discuss Your Interior Project',
  description:
    'Contact OS Interior to discuss an office, restaurant, shop, or other business interior project. Our team can help with design and construction across India.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact OS Interior | Discuss Your Interior Project',
    description:
      'Tell us about your interior project and request a design or construction estimate from OS Interior.',
    url: 'https://osinterior.in/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
