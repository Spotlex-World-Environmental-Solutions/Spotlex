export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://spotlexworld.com';

export const COMPANY = {
  brandName: 'Spotlex World',
  fullName: 'Spotlex World Environmental Solutions',
  legalName: 'Spotlex World Environmental Solution Ltd',
  tagline: 'Leading a Clean Culture in Your Interest',
  mission:
    'To raise environmental consciousness through advocacy, with excellent and cost-effective environmental management service delivery.',
  vision:
    'To be the leading provider of environmental management solutions that protect our planet and create a sustainable future for all.',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/spotlexworld' },
    { label: 'X (Twitter)', href: 'https://twitter.com/spotlexworld1' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/spotlexworld/' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCV9GXg0UZ91S74sDnwtB8jA' },
    { label: 'Instagram', href: 'https://www.instagram.com/spotlexworld/' },
  ],
  foundedYear: 2001,
  yearsActiveLabel: '25+',
  address: {
    street: '1 Dagwom Du Way, Fwavwei, Rayfield',
    landmark: 'Fwavwei By Transformer, 1 Rayfield Road',
    city: 'Jos',
    state: 'Plateau State',
    country: 'Nigeria',
    countryCode: 'NG',
    postalCode: '930103',
    formatted: '1 Dagwom Du Way, Fwavwei, Rayfield, Jos, Plateau State, Nigeria',
    geo: {
      latitude: 9.8398,
      longitude: 8.8879,
    },
  },
  contact: {
    primaryPhoneDisplay: '+234 803 209 7795',
    primaryPhoneHref: 'tel:+2348032097795',
    localPhoneDisplay: '0803 209 7795',
    secondaryPhoneDisplay: '+234 803 700 2250',
    secondaryPhoneHref: 'tel:+2348037002250',
    whatsappHref:
      'https://wa.me/2348032097795?text=Hello%20Spotlex%20World%2C%20I%20would%20like%20to%20request%20a%20service%20quote.',
    email: 'customercare@spotlexworld.com',
    emailHref: 'mailto:customercare@spotlexworld.com',
    secondaryEmail: 'spotlexworld@gmail.com',
    secondaryEmailHref: 'mailto:spotlexworld@gmail.com',
    mapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=1+Dagwom+Du+Way+Fwavwei+Rayfield+Jos+Plateau+State+Nigeria',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=1%20Dagwom%20Du%20Way%2C%20Fwavwei%2C%20Rayfield%2C%20Jos%2C%20Plateau%20State%20Nigeria&t=m&z=15&output=embed',
  },
  hours: [
    {
      days: 'Monday – Friday',
      hours: '8:00 AM – 5:00 PM',
      schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
    {
      days: 'Saturday',
      hours: '8:00 AM – 2:00 PM',
      schemaDays: ['Saturday'],
      opens: '08:00',
      closes: '14:00',
    },
    {
      days: 'Sunday',
      hours: 'Closed (Emergency Hotline Available)',
      schemaDays: [],
      opens: '',
      closes: '',
    },
  ],
  subdomains: {
    portalUrl: 'https://app.spotlexworld.com',
    shopUrl: 'https://office.spotlexworld.com/shop',
  },
  leadership: {
    name: 'Femi Kinrin G.S.',
    credentials: 'CWMgr, MIEPN',
    role: 'Managing Consultant & CEO',
    bio: 'Chartered Waste Manager (CWMgr), Member of the Institute of Environmental Practitioners of Nigeria (MIEPN), and environmental sanitation advocate with over 25 years of active field, regulatory, and healthcare-waste sector leadership across Nigeria and West Africa.',
  },
  metrics: {
    heroTrust: [
      { value: '7,050+', label: 'Cumulative jobs & households served' },
      { value: '9', label: 'Integrated service lines' },
      { value: '1,023', label: 'Lifetime trees planted' },
      { value: '25+', label: 'Years active (Est. 2001)' },
    ],
    impactBoard: [
      { value: '235', label: 'Active Corporate & Retainer Clients' },
      { value: '34', label: 'Trees Planted (Current Rayfield Drive)' },
      { value: '25+', label: 'Years Active Field Experience' },
      { value: '13', label: 'Industry Awards & Recognitions' },
    ],
  },
  complianceCases: [
    {
      tag: 'Food Manufacturing',
      title: 'Honeyking Foods — Zero-Violation Compliance',
      summary:
        'Ongoing regulatory updates and preventive sanitation planning helping food-processing operations avoid costly statutory penalties.',
      href: '/services/environmental-consultancy',
    },
    {
      tag: 'Industrial & Chemical',
      title: 'Comart Chemical Industry — Low-Impact Model',
      summary:
        'Technical environmental advisory and structured waste-handling guidance building sustainable industrial workflows.',
      href: '/services/waste-management',
    },
    {
      tag: 'Commercial & Estates',
      title: 'Rayfield & Bukuru — Multi-Service Protection',
      summary:
        'Scheduled fumigation, septic desludging, grounds care, and supervised janitorial teams tracked via app.spotlexworld.com.',
      href: '/services/fumigation-pest-control',
    },
  ],
  careValues: [
    {
      letter: 'C',
      title: 'Cooperation',
      summary:
        'We align seamlessly with your facility managers, HSE leads, and staff toward one shared outcome: zero-friction sanitation and compliance.',
    },
    {
      letter: 'A',
      title: 'Authenticity',
      summary:
        'Transparent scoping, upfront service schedules, and honest regulatory guidance with zero hidden fees or cut corners.',
    },
    {
      letter: 'R',
      title: 'Respect',
      summary:
        'Every residence, commercial complex, technician, and community stakeholder is treated with dignity, courtesy, and care.',
    },
    {
      letter: 'E',
      title: 'Ethics',
      summary:
        'Compliant waste handling, eco-safe chemical standards, and full statutory accountability—even when shortcuts look tempting.',
    },
  ],
  cleanCulturePrograms: [
    {
      id: 'conference',
      title: 'Conference',
      summary:
        'Annual gathering uniting regulators, practitioners, and business leaders on environmental standards and sustainable practice.',
    },
    {
      id: 'clinic',
      title: 'Clinic',
      summary:
        'Free on-site environmental health inspections and hygiene diagnostics for schools, religious centers, and local groups.',
    },
    {
      id: 'campaign',
      title: 'Campaign',
      summary:
        'Public advocacy drives educating communities against open waste burning and unsafe sanitation across Plateau State.',
    },
    {
      id: 'club',
      title: 'Club',
      summary:
        'Standing membership network empowering everyday citizens, youth, and partner firms to champion clean-culture habits.',
    },
    {
      id: 'contest',
      title: 'Contest',
      summary:
        'Community recognition awards celebrating measurable sanitation and greening improvements across neighborhoods.',
    },
  ],
  testimonials: [
    {
      sector: 'Operations & Support',
      quote:
        'Spotlex is a service provider that you cannot live without. Spotlex World has been a game-changer for our operations—easy to work with, reliable scheduling, and top-notch customer support.',
      author: 'Pwajok J.',
      role: 'Quality, Operations & Customer Support Client',
    },
    {
      sector: 'Food Manufacturing',
      quote:
        'Spotlex is a trusted partner in our environmental compliance efforts. They keep us up to date on environmental regulations and implement concrete action plans that helped us avoid costly violations.',
      author: 'Honeyking Foods',
      role: 'Environmental Compliance Client',
    },
    {
      sector: 'Chemical Industry',
      quote:
        'Spotlex is an indispensable resource for our company. Always available to guide us on complex industrial environmental questions, they helped us build a sustainable, low-impact business model.',
      author: 'Comart Chemical Industry',
      role: 'Industrial & Sustainability Client',
    },
    {
      sector: 'Commercial Cleaning',
      quote:
        'Spotlex World Environmental Solutions is the best professional cleaning company I have ever worked with. Disciplined teams, thorough checklists, and consistent delivery every visit.',
      author: 'John D.',
      role: 'Professional Cleaning Client',
    },
    {
      sector: 'Multi-Service Retainer',
      quote:
        'I have relied on Spotlex World for waste management, janitorial services, pest control, and gardening for years without a single disappointment. Reliable, trustworthy, and thorough.',
      author: 'Sarah T.',
      role: 'Multi-Service Retainer Client',
    },
  ],
  vacancies: [
    {
      title: 'Field Sanitation & Cleaning Technician (Jos Metro)',
      type: 'Full-Time • Operations',
      location: 'Rayfield / Jos, Plateau State',
      summary:
        'Execute commercial, estate, and post-construction cleaning checklists using certified PPE and eco-safe agents.',
    },
    {
      title: 'Licensed Fumigation & Pest Control Operator',
      type: 'Full-Time • Technical Services',
      location: 'Jos South / Industrial Corridors',
      summary:
        'Conduct site pest assessments, chemical dosing, and preventive commercial fumigation protocols.',
    },
    {
      title: 'Environmental Compliance & HSE Field Officer',
      type: 'Full-Time • Advisory & Audits',
      location: 'Plateau State & North-Central',
      summary:
        'Support client environmental audits, NESREA documentation, and Clean Culture Clinic community checks.',
    },
  ],
};