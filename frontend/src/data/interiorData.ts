export interface ProjectItem {
  name: string;
  location: string;
  category: string;
  image: string;
  slug: string;
  gallery?: string[];
  scope?: string;
  deliverables?: string[];
  description?: string;
}

export interface MetricItem {
  value: string;
  label: string;
  sub: string;
}

export interface ServiceItem {
  num: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  href: string;
}

export interface AdvantageItem {
  id: string;
  shape: 'square' | 'diamond' | 'triangle' | 'circle' | 'polygon' | 'hexagon';
  title: string;
  highlight: string;
  description: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
  role: string;
  brand: string;
  city: string;
  highlight: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const METRICS: MetricItem[] = [
  {
    value: '120+',
    label: 'Projects Delivered',
    sub: 'We have completed offices, restaurants, shops, and other business spaces.',
  },
  {
    value: '12+',
    label: 'Years of Experience',
    sub: 'Our team brings over 12 years of experience in design and construction.',
  },
  {
    value: '50+',
    label: 'Enterprise Clients',
    sub: 'Businesses across different industries have trusted us with their spaces.',
  },
  {
    value: 'Across India',
    label: 'Project Coverage',
    sub: 'We design and build offices, shops, restaurants, and other business spaces across India.',
  },
];

export const ALL_PROJECTS: ProjectItem[] = [
  {
    name: 'BOMBAY BARBEQUE',
    location: 'Malad, Mumbai',
    category: 'Restaurants & Dining',
    image: '/images/bombayB1.webp',
    slug: 'bombay-barbeque',
    gallery: ['/images/bombayB1.webp'],
    scope: 'Turnkey Hospitality',
    deliverables: ['Civil Works', 'MEP & HVAC', 'Custom Furniture', 'Acoustic Ceilings', 'Lighting'],
    description:
      'We built this 6,500 sq. ft. restaurant from start to finish. The work included a practical kitchen layout, wood finishes, wall panels, and custom dining seats.',
  },
  {
    name: 'NETWIN VENTURES',
    location: 'CBD Belapur, Navi Mumbai',
    category: 'Corporate Offices',
    image: '/images/BelapurC2.webp',
    slug: 'netwin-ventures',
    gallery: ['/images/BelapurC2.webp', '/images/BelapurC3.webp', '/images/IMG_2701.webp', '/images/IMG_2702.webp', '/images/IMG_2697.webp', '/images/IMG_2706.webp'],
    scope: 'Turnkey Commercial',
    deliverables: ['Executive Boardrooms', 'Open Workstations', 'Acoustic Partitions', 'Civil & MEP'],
    description:
      'We designed this head office for both teamwork and quiet, focused work. It includes a simple, clean look, comfortable lighting, and power points planned into the layout.',
  },
  {
    name: '99 WOK STREET',
    location: 'Kandivali, Mumbai',
    category: 'Restaurants & Dining',
    image: '/images/Kandivali!.webp',
    slug: '99-wok-street',
    gallery: ['/images/Kandivali!.webp'],
    scope: 'Turnkey F&B Fit-Out',
    deliverables: ['Kitchen MEP & Exhaust', 'Custom Banquet Seating', 'Signage & Facade', 'Designer Tile Flooring'],
    description:
      'This busy restaurant pairs bold finishes with a custom kitchen exhaust system and made-to-fit dining seats.',
  },
  {
    name: 'JUICE CRUSH FLAGSHIP',
    location: 'Kandivali & Kurla, Mumbai',
    category: 'Luxury Retail',
    image: '/images/juice1.webp',
    slug: 'juice-crush',
    gallery: ['/images/juice1.webp', '/images/juice2.webp', '/images/juice3.webp'],
    scope: 'Turnkey Retail',
    deliverables: ['Joinery & Furniture', 'Food Grade Solid Surfaces', 'Illuminated Fascia', 'Civil Works'],
    description:
      'This bright shop makes it easy for customers to order and collect their drinks. Its design also puts the brand front and centre.',
  },
  {
    name: 'CARAVAN LOUNGE',
    location: 'Bandra West, Mumbai',
    category: 'Hospitality & Lounge',
    image: '/images/caravab1.webp',
    slug: 'caravan-lounge',
    gallery: ['/images/caravab1.webp', '/images/carvan2.webp', '/images/carvan3.webp'],
    scope: 'Turnkey Hospitality',
    deliverables: ['Curved Bar Joinery', 'Mood & Scene Lighting', 'Acoustic Baffles', 'Civil & HVAC'],
    description:
      'This lounge features a curved brass bar, textured walls, and custom velvet seats.',
  },
  {
    name: 'RADHAKRISHNA CUISINE',
    location: 'Bhayandar, Mumbai',
    category: 'Restaurants & Dining',
    image: '/images/caffe.webp',
    slug: 'radhakrishna-cuisine',
    gallery: ['/images/caffe.webp'],
    scope: 'Turnkey Dining Interior',
    deliverables: ['Construction', 'Electrical & Plumbing', 'Custom Furniture', 'Lighting'],
    description:
      'This restaurant combines warm, traditional colours with a modern look. It includes wood wall panels and comfortable dining booths.',
  },
  {
    name: 'CHINA AIRLINES CARGO HUB',
    location: 'Navi Mumbai International Airport',
    category: 'Corporate Offices',
    image: '/images/china-airlines-1.webp',
    slug: 'china-airlines',
    gallery: [
      '/images/china-airlines-2.webp',
      '/images/china-airlines-3.webp',
    ],
    scope: 'Aviation Commercial Fit-Out',
    deliverables: ['Modular Workstations', 'Acoustic Glass Partitions', 'Pantry & Storage Units', 'Executive Meeting Pods', 'Civil & MEP'],
    description:
      'We completed the China Airlines office and cargo operations space at Navi Mumbai International Airport. It includes workstations, glass meeting rooms, storage, and coordinated electrical, plumbing, and air-conditioning work.',
  },
];

export const MARQUEE_PROJECTS: ProjectItem[] = ALL_PROJECTS;

export const SERVICES_TOTEM: ServiceItem[] = [
  {
    num: '01',
    phase: 'Phase 01',
    title: 'SPACE PLANNING',
    subtitle: 'A layout that works for your team',
    description:
      'We learn how your team works and what the space needs to do. Then we plan the layout, movement, lighting, and quiet areas before work begins.',
    deliverables: [
      'Space and seating plan',
      'Areas for meetings and quiet work',
      'Project budget and schedule',
      'Site and building checks',
    ],
    image: '/images/BelapurC2.webp',
    href: '#contact',
  },
  {
    num: '02',
    phase: 'Phase 02',
    title: 'ARCHITECTURE & INTERIOR DESIGN',
    subtitle: 'A good-looking space that works well',
    description:
      'We create a design to suit your business, with the right colours, materials, furniture, and lighting for the way you use the space.',
    deliverables: [
      '3D views of the proposed design',
      'Material and colour samples',
      'Electrical, plumbing, and air-conditioning plans',
      'Lighting and sound-control plans',
    ],
    image: '/images/bombayB1.webp',
    href: '#contact',
  },
  {
    num: '03',
    phase: 'Phase 03',
    title: 'CONSTRUCTION & FIT-OUT',
    subtitle: 'One team manages the work',
    description:
      'From an empty site to a finished space, we manage construction, electrical and plumbing work, fire safety, ceilings, and finishing.',
    deliverables: [
      'One team responsible for the work',
      'Fire safety and building rules followed',
      'Regular progress updates',
      'Clear project dates and milestones',
    ],
    image: '/images/IMG_2706.webp',
    href: '#contact',
  },
  {
    num: '04',
    phase: 'Phase 04',
    title: 'CUSTOM FURNITURE & FINISHES',
    subtitle: 'Thoughtful Details, Made for Your Space',
    description:
      'We make furniture and details to fit your space, including reception counters, wall panels, partitions, and storage that are not available ready-made.',
    deliverables: [
      'Made-to-fit furniture and woodwork',
      'Custom metal details',
      'Wall panels and partitions',
      'Furniture made in our workshop and fitted on site',
    ],
    image: '/images/IMG_2695.webp',
    href: '#contact',
  },
];

export const CLIENT_ADVANTAGES: AdvantageItem[] = [
  {
    id: 'single-point',
    shape: 'square',
    title: 'One Team from Start to Finish',
    highlight: 'One Point of Contact',
    description:
      'One team handles the design, materials, construction, and handover. You have one point of contact throughout the project.',
  },
  {
    id: 'factory-direct',
    shape: 'diamond',
    title: 'Coordinated Project Work',
    highlight: 'Work Planned Together',
    description:
      'Civil works, services, and interior finishing are carefully coordinated to keep the project moving and meet agreed timelines.',
  },
  {
    id: 'material-integrity',
    shape: 'triangle',
    title: 'Good Materials',
    highlight: 'Quality Checked',
    description:
      'We choose and check materials for quality and everyday use, including stone, wood, and metal finishes.',
  },
  {
    id: 'strict-deadlines',
    shape: 'circle',
    title: 'Clear Project Dates',
    highlight: 'Agreed Delivery Dates',
    description:
      'We agree on project dates and key steps with you, so you can plan your move or opening.',
  },
  {
    id: 'acoustic-lighting',
    shape: 'polygon',
    title: 'Comfortable Spaces',
    highlight: 'Better Light & Sound',
    description:
      'We plan lighting and sound control to make the space more comfortable for staff and visitors.',
  },
  {
    id: 'statutory-safety',
    shape: 'hexagon',
    title: 'Help with Safety Approvals',
    highlight: 'Fire & Building Rules',
    description:
      'We help arrange the required building permissions and fire safety clearances for the project.',
  },
];

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    quote:
      'OS Interiors transformed our 4,800 sq ft Malad space into a luxury dining destination on an extraordinary 30-day schedule. The coordination of MEP, exhaust ducting, and custom brass woodwork was executed with surgical precision.',
    author: 'Ankit Verma',
    role: 'Managing Director',
    brand: 'Bombay Barbeque',
    city: 'Mumbai',
    highlight: 'Delivered in 30 Days',
  },
  {
    quote:
      'Our corporate headquarters at CBD Belapur required an aesthetic that projected understated power to international investors. The acoustic zoning, natural oak partitions, and executive boardroom suite exceeded all expectations.',
    author: 'Siddharth Singhal',
    role: 'Partner & COO',
    brand: 'NETWIN Ventures',
    city: 'Navi Mumbai',
    highlight: 'Corporate Campus Fit-Out',
  },
  {
    quote:
      'From the raw structural shell to our opening night, OS Interiors demonstrated why single-point turnkey accountability matters. Their in-house joinery produced sculptural counters and light niches that our patrons admire daily.',
    author: 'Rajiv Nair',
    role: 'Co-Founder & Director',
    brand: 'Caravan Lounge & Rooftop',
    city: 'Mumbai',
    highlight: 'Hospitality Architecture',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'What types of spaces does OS Interiors specialize in?',
    answer:
      'We design and build offices, restaurants, shops, hospitality spaces, and luxury homes. We can manage the work from the first plans through construction and final handover.',
  },
  {
    question: 'How do you guarantee fast timelines without compromising architectural quality?',
    answer:
      'We coordinate civil, MEP, and HVAC work with interior finishing so each stage is ready for the next. Regular site reviews help maintain quality, resolve issues early, and keep the project on schedule.',
  },
  {
    question: 'Do you manage execution in-house or outsource to third parties?',
    answer:
      'We manage the design and construction under one contract. You work with one project manager, who keeps you updated and coordinates the teams on site and in our workshop.',
  },
  {
    question: 'Can you work alongside external brand architects or global design manuals?',
    answer:
      'Yes. We can work with your architect or follow your brand’s design guide. Our team will coordinate the work on site and follow the required local building rules.',
  },
  {
    question: 'What happens at the first meeting?',
    answer:
      'We start with a site visit or review of your floor plan. We discuss how you will use the space, your budget, and your schedule, then share a suggested layout and cost estimate.',
  },
];
