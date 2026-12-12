export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
  bio: string;
}

export const agents: Agent[] = [
  {
    id: 'daniel-morgan',
    name: 'Daniel Morgan',
    role: 'Managing Director',
    image: '/images/team-daniel.jpg',
    phone: '(555) 246-7890',
    email: 'daniel@horizonproperties.com',
    bio: 'Eighteen years representing architecturally significant homes across Texas and the West Coast.',
  },
  {
    id: 'olivia-carter',
    name: 'Olivia Carter',
    role: 'Luxury Property Advisor',
    image: '/images/team-olivia.jpg',
    phone: '(555) 246-7891',
    email: 'olivia@horizonproperties.com',
    bio: 'Specialises in waterfront and coastal residences, with a background in interior architecture.',
  },
  {
    id: 'james-wilson',
    name: 'James Wilson',
    role: 'Investment Consultant',
    image: '/images/team-james.jpg',
    phone: '(555) 246-7892',
    email: 'james@horizonproperties.com',
    bio: 'Advises private clients and family offices on income property and long-hold acquisitions.',
  },
  {
    id: 'sophia-bennett',
    name: 'Sophia Bennett',
    role: 'Senior Property Specialist',
    image: '/images/team-sophia.jpg',
    phone: '(555) 246-7893',
    email: 'sophia@horizonproperties.com',
    bio: 'Leads private previews and relocation for buyers arriving from Europe and the Gulf.',
  },
];

export interface Service {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
  image: string;
}

export const services: Service[] = [
  {
    id: 'luxury-home-sales',
    index: '01',
    title: 'Luxury Home Sales',
    description: 'Curated representation for exceptional homes, from private preview to closing.',
    detail:
      'We position each residence with architectural photography, considered copy and a private network of qualified buyers. Negotiation is handled quietly and in your interest.',
    image: '/images/lakeside-modern-villa.jpg',
  },
  {
    id: 'property-investment',
    index: '02',
    title: 'Property Investment',
    description: 'Data-led acquisition and portfolio strategy for income-producing real estate.',
    detail:
      'Yield modelling, comparable analysis and hold-period planning, so every acquisition is measured against a clear financial thesis rather than a market mood.',
    image: '/images/downtown-penthouse.jpg',
  },
  {
    id: 'property-marketing',
    index: '03',
    title: 'Property Marketing',
    description: 'Architectural photography, film and editorial campaigns that position your home.',
    detail:
      'A dedicated creative team shoots at blue hour, edits in-house and places your property in the titles your buyer actually reads.',
    image: '/images/gallery-living-1.jpg',
  },
  {
    id: 'real-estate-advisory',
    index: '04',
    title: 'Real Estate Advisory',
    description: 'Market intelligence and counsel for owners, developers and family offices.',
    detail:
      'Independent advice on timing, pricing, structuring and disposition, informed by transactions we see before they reach the public market.',
    image: '/images/gallery-hall.jpg',
  },
  {
    id: 'property-valuation',
    index: '05',
    title: 'Property Valuation',
    description: 'Precise appraisals grounded in comparable sales and current demand.',
    detail:
      'A defensible valuation built from verified comparables, condition assessment and absorption data for your specific submarket.',
    image: '/images/gallery-kitchen-2.jpg',
  },
  {
    id: 'relocation-services',
    index: '06',
    title: 'Relocation Services',
    description: 'Seamless moves for buyers arriving from another city or country.',
    detail:
      'Neighbourhood orientation, school and staffing introductions, and a single point of contact from first viewing to keys in hand.',
    image: '/images/interior-living.jpg',
  },
];

export interface Principle {
  index: string;
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    index: '01',
    title: 'Architectural Eye',
    description:
      'We represent homes for their design, materiality and setting — not simply their address.',
  },
  {
    index: '02',
    title: 'Discreet Representation',
    description:
      'Private previews and considered negotiation for buyers and sellers who value discretion.',
  },
  {
    index: '03',
    title: 'Local Intelligence',
    description:
      'Deep market knowledge across Austin, the coasts and the mountain markets we know street by street.',
  },
  {
    index: '04',
    title: 'End-to-End Care',
    description:
      'From the first viewing to the final signature, one senior team stays with you throughout.',
  },
];

export const stats = [
  { value: '18', label: 'Years of practice' },
  { value: '$2.4B', label: 'Property sold' },
  { value: '640', label: 'Homes placed' },
  { value: '96%', label: 'Client referrals' },
];

export const site = {
  name: 'Horizon Properties',
  tagline: 'Exceptional homes & investments',
  phone: '(555) 246-7890',
  phoneHref: 'tel:+15552467890',
  email: 'hello@horizonproperties.com',
  address: '1800 Westlake Avenue, Suite 400\nAustin, Texas 78701',
  hours: 'Monday – Friday, 9am – 6pm CT',
  description:
    'Horizon Properties is an architectural real estate practice representing exceptional homes and considered investments in prime locations.',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
  ],
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];
