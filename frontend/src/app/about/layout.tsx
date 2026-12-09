import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About OS Interior | Business Interior Design and Construction',
  description:
    'Learn about OS Interior, based in Kandivali, Mumbai. Our team designs and builds offices, shops, restaurants, and other business spaces across India.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About OS Interior | Business Interior Design and Construction',
    description:
      'One team manages the design, construction, and handover of business interiors across India.',
    url: 'https://osinterior.in/about',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
