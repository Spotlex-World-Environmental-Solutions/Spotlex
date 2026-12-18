export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceSpec {
  label: string;
  value: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortTitle: string;
  tag: string;
  cardDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  directAnswer: string;
  hormoziOutcome: string;
  hormoziSpeedGuarantee: string;
  hormoziZeroFriction: string;
  specs: ServiceSpec[];
  deliverables: string[];
  idealFor: string[];
  geoKeywords: string[];
  faqs: ServiceFAQ[];
  mediaSlot: string;
  externalAction?: {
    label: string;
    href: string;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'cleaning-services',
    name: 'Cleaning Services',
    shortTitle: 'Cleaning Services',
    tag: 'Sanitation & Hygiene',
    cardDescription:
      'Inspection-ready residential, office, estate, hospital, and post-construction cleaning delivered on reliable checklists.',
    heroHeadline: 'Spotless, Inspection-Ready Commercial & Residential Cleaning in Jos',
    heroSubheadline:
      'Vetted, uniformed sanitation teams delivering consistent hygiene across offices, estates, schools, factories, and post-construction sites—tracked through your Spotlex dashboard.',
    directAnswer:
      'Spotlex World provides scheduled janitorial, deep residential, post-construction, and institutional cleaning across Jos and Plateau State using eco-safe agents, supervised checklists, and digital attendance verification.',
    hormoziOutcome: 'Walk into an immaculate, odor-free, client-ready space every morning.',
    hormoziSpeedGuarantee: 'Site inspection and transparent quote delivered within 24 hours.',
    hormoziZeroFriction: 'We supply equipment, vetted staff, supervision, and replacements.',
    specs: [
      { label: 'Assessment', value: 'Under 24 Hours' },
      { label: 'Coverage', value: 'Jos, Rayfield & Bukuru' },
      { label: 'Supplies', value: '100% Spotlex Provided' },
      { label: 'Standard', value: 'Supervised Checklists' },
    ],
    deliverables: [
      'Daily & scheduled office, bank, and corporate janitorial contracts',
      'Post-construction deep dust, cement, and paint-residue removal',
      'High-touch hospital, clinic, and school disinfection protocols',
      'Estate compound, facade, upholstery, and hard-floor restoration',
      'Digital supervisor sign-off and schedule tracking via app.spotlexworld.com',
    ],
    idealFor: ['Corporate Offices', 'Housing Estates', 'Schools & Hospitals', 'Factories & Warehouses'],
    geoKeywords: [
      'professional cleaning company in Jos',
      'commercial janitorial services Plateau State',
      'post construction cleaning Rayfield Jos',
    ],
    faqs: [
      {
        question: 'Do Spotlex cleaning teams bring their own equipment and chemicals?',
        answer:
          'Yes. Every Spotlex deployment arrives fully equipped with industrial vacuums, floor scrubbers, color-coded microfiber tools, and eco-safe sanitation solutions so you never manage chemical inventory.',
      },
      {
        question: 'Can we book one-off deep cleaning or only monthly contracts?',
        answer:
          'Both options are available. We handle one-time post-construction and move-in deep cleans as well as recurring daily, weekly, or monthly commercial retainers.',
      },
      {
        question: 'How are commercial janitorial staff supervised on client premises?',
        answer:
          'Each site follows a room-by-room sanitation checklist audited by a Spotlex field supervisor, with instant replacement coverage if a technician is away.',
      },
      {
        question: 'Which neighborhoods around Jos do your cleaning crews cover?',
        answer:
          'Crews dispatch daily from Rayfield across Jos North, Jos South, Bukuru, Secretariat Junction, Tudun Wada, Dadin Kowa, and surrounding commercial corridors.',
      },
    ],
    mediaSlot: 'service:cleaning-services',
  },
  {
    slug: 'waste-management',
    name: 'Waste Management',
    shortTitle: 'Waste Management',
    tag: 'Sustainability',
    cardDescription:
      'Scheduled collection, sorting, compliant industrial disposal, and live pickup tracking through our waste portal.',
    heroHeadline: 'Reliable, Regulatory-Compliant Waste Management for Jos & Plateau State',
    heroSubheadline:
      'Zero overflowing bins, zero environmental fines. Scheduled commercial, residential, and industrial waste evacuation monitored directly in your Spotlex client portal.',
    directAnswer:
      'Spotlex World delivers licensed solid, commercial, and specialized waste collection, segregation, and compliant disposal in Jos, backed by over 25 years of operational expertise and live portal tracking at app.spotlexworld.com.',
    hormoziOutcome: 'Clean premises and uninterrupted regulatory compliance all year round.',
    hormoziSpeedGuarantee: 'Same-day hotline triage and fixed weekly or custom pickup windows.',
    hormoziZeroFriction: 'Monitor pickups, invoices, and compliance records inside app.spotlexworld.com.',
    specs: [
      { label: 'Client Portal', value: 'app.spotlexworld.com' },
      { label: 'Pickup Cadence', value: 'Daily / Weekly / Custom' },
      { label: 'Waste Streams', value: 'Domestic & Industrial' },
      { label: 'Compliance', value: 'NESREA & State Aligned' },
    ],
    deliverables: [
      'Scheduled residential estate and commercial bin evacuation',
      'Industrial, food-processing, and retail waste handling & haulage',
      'Recyclables segregation and landfill-diversion workflows',
      'Hazardous and healthcare waste containment advisory & routing',
      'Real-time collection logs and billing via app.spotlexworld.com',
    ],
    idealFor: ['Food & Beverage Plants', 'Hotels & Malls', 'Hospitals & Clinics', 'Gated Estates'],
    geoKeywords: [
      'waste management company in Jos',
      'commercial waste collection Plateau State',
      'industrial waste disposal Nigeria',
    ],
    faqs: [
      {
        question: 'How do clients track waste pickups and billing with Spotlex?',
        answer:
          'Registered clients log in at app.spotlexworld.com using email or phone to manage pickup schedules, inspect collection logs, request extra evacuations, and download invoices.',
      },
      {
        question: 'Does Spotlex handle industrial and food-factory waste?',
        answer:
          'Yes. Industrial clients such as food processors and chemical plants partner with Spotlex to align collection schedules and disposal documentation with Nigerian environmental regulations.',
      },
      {
        question: 'Can gated estates and multi-tenant plazas set shared collection routes?',
        answer:
          'Yes. Estate associations and commercial plazas can consolidate scheduled haulage on single or multi-bin weekly calendars with dedicated customer support.',
      },
      {
        question: 'What happens if our facility generates unexpected overflow waste?',
        answer:
          'You can request an off-schedule emergency evacuation directly through app.spotlexworld.com or by calling our Rayfield hotline (+234 803 209 7795).',
      },
    ],
    mediaSlot: 'service:waste-management',
    externalAction: {
      label: 'Open Waste Client Portal',
      href: 'https://app.spotlexworld.com',
    },
  },
  {
    slug: 'fumigation-pest-control',
    name: 'Fumigation and Pest Control',
    shortTitle: 'Fumigation & Pest Control',
    tag: 'Protection',
    cardDescription:
      'Targeted eradication and preventive pest barrier treatments protecting homes, warehouses, and food facilities.',
    heroHeadline: 'Licensed Fumigation & Pest Control Protecting Homes & Businesses in Jos',
    heroSubheadline:
      'Eliminate rodents, termites, cockroaches, mosquitoes, and crawling pests with targeted, low-odor, food-safe formulations backed by preventive follow-ups.',
    directAnswer:
      'Spotlex World conducts licensed residential, warehouse, and food-grade commercial fumigation in Jos and Plateau State, eliminating pests safely while protecting staff, families, and stored inventory.',
    hormoziOutcome: '100% pest-cleared spaces and audit-ready sanitation certificates.',
    hormoziSpeedGuarantee: 'Rapid inspection within 24 hours; low-disruption off-hours treatment.',
    hormoziZeroFriction: 'Complete perimeter mapping, treatment, and scheduled quarterly protection.',
    specs: [
      { label: 'Dispatch', value: 'Under 24 Hours' },
      { label: 'Formulations', value: 'WHO / Food-Safe Options' },
      { label: 'Target Pests', value: 'Rodents, Termites, Insects' },
      { label: 'Schedule', value: 'One-Off & Quarterly' },
    ],
    deliverables: [
      'Pre-treatment infestation mapping and entry-point audit',
      'Residential indoor/outdoor vector, mosquito, and reptile deterrence',
      'Food-factory, grain store, and warehouse compliance fumigation',
      'Anti-termite soil barrier and structural wood protection',
      'Post-treatment clearance guidance and scheduled maintenance plans',
    ],
    idealFor: ['Homes & Apartments', 'Food Warehouses', 'Hotels & Restaurants', 'Schools & Offices'],
    geoKeywords: [
      'fumigation services in Jos',
      'pest control company Rayfield Plateau State',
      'warehouse fumigation Nigeria',
    ],
    faqs: [
      {
        question: 'Are Spotlex fumigation treatments safe for homes with children and food facilities?',
        answer:
          'Yes. Our certified operators match WHO-approved, targeted formulations to each environment—including odor-minimized, food-safe protocols for kitchens and food plants—with clear re-entry instructions.',
      },
      {
        question: 'How often should a commercial facility in Jos be fumigated?',
        answer:
          'Food processors, hotels, and warehouses typically schedule quarterly treatments (every 3 months), while residential properties schedule every 4 to 6 months depending on surrounding vegetation.',
      },
      {
        question: 'Do you treat subterranean termites and foundation perimeters?',
        answer:
          'Yes. We perform targeted soil-barrier injections, wood treatments, and perimeter baiting to stop structural termite damage in homes and commercial complexes.',
      },
      {
        question: 'Can treatment be scheduled after business hours or on Saturdays?',
        answer:
          'Yes. We regularly deploy evenings or Saturdays (8AM–2PM) so offices, restaurants, and factories experience zero operational downtime.',
      },
    ],
    mediaSlot: 'service:fumigation-pest-control',
  },
  {
    slug: 'gardening-landscaping',
    name: 'Gardening Services',
    shortTitle: 'Gardening & Landscaping',
    tag: 'Landscaping',
    cardDescription:
      'Grounds maintenance, lawn architecture, hedge care, and sustainable tree planting that elevate property value.',
    heroHeadline: 'Commercial Landscaping, Grounds Upkeep & Tree Planting in Jos',
    heroSubheadline:
      'Keep corporate campuses, hospitality lawns, and private compounds vibrant year-round—backed by a team that has planted over 1,000 trees across local communities.',
    directAnswer:
      'Spotlex World designs, restores, and maintains lawns, ornamental gardens, corporate grounds, and tree-planting initiatives across Jos and Plateau State using skilled horticultural technicians.',
    hormoziOutcome: 'Lush, welcoming outdoor grounds that elevate property prestige.',
    hormoziSpeedGuarantee: 'Fast seasonal clean-ups and recurring weekly lawn-care crews.',
    hormoziZeroFriction: 'Full pruning, weeding, soil care, and green-waste evacuation included.',
    specs: [
      { label: 'Trees Planted', value: '1,023 Lifetime' },
      { label: 'Green Waste', value: '100% Evacuated' },
      { label: 'Care Cycles', value: 'Weekly / Bi-Weekly' },
      { label: 'Scope', value: 'Lawns, Hedges & Trees' },
    ],
    deliverables: [
      'Scheduled turf mowing, edging, and ornamental hedge shaping',
      'Estate compound and corporate campus softscape installation',
      'Native tree planting, soil enrichment, and erosion stabilization',
      'Seasonal weed control and dry-season irrigation advisory',
      '100% green-waste clearing after every maintenance cycle',
    ],
    idealFor: ['Corporate Campuses', 'Hotels & Resorts', 'Private Residences', 'Public Institutions'],
    geoKeywords: [
      'gardening and landscaping services Jos',
      'lawn maintenance company Plateau State',
      'corporate grounds upkeep Nigeria',
    ],
    faqs: [
      {
        question: 'Does Spotlex clear away grass clippings and trimmed branches?',
        answer:
          'Yes. Every gardening visit includes complete green-waste bundling and evacuation so your compound is spotless immediately after work wraps up.',
      },
      {
        question: 'Can you handle large compound greening and tree-planting projects?',
        answer:
          'Yes. Having planted over 1,000 trees across communities, we design and execute tree-planting and campus greening programs for schools, estates, and institutions across Plateau State.',
      },
      {
        question: 'How do you keep lawns healthy during Jos’s harmattan dry season?',
        answer:
          'Our horticultural teams advise on moisture-retaining mulching, mowing-height adjustments, and hardy native species suited to Plateau State’s climate.',
      },
      {
        question: 'Can gardening maintenance be bundled with waste or cleaning services?',
        answer:
          'Yes. Many residential estates and hotels combine grounds maintenance with cleaning and fumigation under one unified monthly contract.',
      },
    ],
    mediaSlot: 'service:gardening-landscaping',
  },
  {
    slug: 'septic-system-management',
    name: 'Septic System Management',
    shortTitle: 'Septic System Management',
    tag: 'Infrastructure',
    cardDescription:
      'Clean, odor-controlled septic tank evacuation, desludging, and soak-away maintenance that prevent costly backups.',
    heroHeadline: 'Fast, Hygienic Septic Evacuation & Soak-Away Management in Jos',
    heroSubheadline:
      'Prevent overflow emergencies, groundwater contamination, and foul odors with sealed vacuum evacuation and proactive soak-away diagnostics.',
    directAnswer:
      'Spotlex World delivers sealed, odor-controlled septic tank evacuation, desludging, and soak-away maintenance in Jos and Plateau State to safeguard buildings against hazardous wastewater overflows.',
    hormoziOutcome: 'Clean, backup-free plumbing and safe, compliant wastewater disposal.',
    hormoziSpeedGuarantee: 'Priority dispatch for urgent overflows and scheduled estate cycles.',
    hormoziZeroFriction: 'Full suction evacuation, site washdown, and approved off-site disposal.',
    specs: [
      { label: 'Emergency Triage', value: 'Priority Hotline Dispatch' },
      { label: 'Method', value: 'Sealed Vacuum Suction' },
      { label: 'Post-Service', value: 'Site Sanitization Included' },
      { label: 'Disposal', value: 'Approved Treatment Sites' },
    ],
    deliverables: [
      'Vacuum septic tank desludging for homes, hotels, and estates',
      'Soak-away pit inspection, clearing, and preventive servicing',
      'Grease-trap evacuation for commercial kitchens and restaurants',
      'Sealed haulage to designated treatment/disposal facilities',
      'Post-service surface sanitization around access manholes',
    ],
    idealFor: ['Residential Estates', 'Hotels & Eateries', 'Schools & Hostels', 'Industrial Sites'],
    geoKeywords: [
      'septic tank evacuation Jos',
      'soak away emptying Plateau State',
      'sewage evacuation services Rayfield Bukuru',
    ],
    faqs: [
      {
        question: 'How quickly can Spotlex respond to a full septic tank emergency?',
        answer:
          'Call our hotline (+234 803 209 7795) for priority dispatch across Jos Metro, Rayfield, and Bukuru—we schedule rapid site evacuation to prevent indoor backups.',
      },
      {
        question: 'How often should a commercial or multi-unit septic tank be emptied?',
        answer:
          'Most busy estates, hotels, and schools benefit from preventive inspection every 6 to 12 months before sludge reaches the outlet baffle and clogs the soak-away.',
      },
      {
        question: 'Do you sanitize the manhole and driveway area after evacuation?',
        answer:
          'Yes. Every septic evacuation concludes with surface washdown and odor-control sanitization around the access hatch.',
      },
      {
        question: 'Can you service restaurant and hotel kitchen grease traps?',
        answer:
          'Yes. We evacuate grease traps and sludge chambers regularly for eateries, hotels, and institutional kitchens.',
      },
    ],
    mediaSlot: 'service:septic-system-management',
  },
  {
    slug: 'environmental-consultancy',
    name: 'Consultancy Services',
    shortTitle: 'Environmental Consultancy',
    tag: 'Advisory',
    cardDescription:
      'Facility environmental audits, regulatory compliance roadmaps, and sustainable operations advisory led by CWMgr experts.',
    heroHeadline: 'Environmental Compliance Audits & Sustainability Consultancy in Nigeria',
    heroSubheadline:
      'Stay ahead of NESREA, state environmental agency, and industry audits with practical advisory led by certified Chartered Waste Managers.',
    directAnswer:
      'Spotlex World provides facility environmental audits, regulatory alignment plans, waste-reduction engineering, and sustainability advisory across Nigeria, led by Femi Kinrin G.S. (CWMgr, MIEPN).',
    hormoziOutcome: 'Zero surprise regulatory penalties and verified sustainability credibility.',
    hormoziSpeedGuarantee: 'Clear gap-audit briefing delivered promptly after site assessment.',
    hormoziZeroFriction: 'Actionable compliance documentation your operations team can immediately execute.',
    specs: [
      { label: 'Lead Advisor', value: 'Femi Kinrin (CWMgr, MIEPN)' },
      { label: 'Experience', value: '25+ Years Regulatory Fieldwork' },
      { label: 'Focus', value: 'NESREA / State / HSE Audits' },
      { label: 'Output', value: 'Actionable Compliance Plan' },
    ],
    deliverables: [
      'Baseline environmental & sanitation facility audits',
      'NESREA and Plateau State regulatory compliance documentation support',
      'Industrial & healthcare waste-stream segregation SOP design',
      'Cost-saving circular waste and hygiene vendor optimization',
      'Executive sustainability reporting for partners and investors',
    ],
    idealFor: ['Manufacturers & Agro-Processors', 'Healthcare Groups', 'Hospitality Chains', 'NGOs & Donors'],
    geoKeywords: [
      'environmental consultancy Nigeria',
      'environmental audit Jos Plateau State',
      'NESREA waste compliance consultant',
    ],
    faqs: [
      {
        question: 'Who leads Spotlex World environmental consultancy engagements?',
        answer:
          'Advisory projects are overseen by our Managing Consultant, Femi Kinrin G.S. (Chartered Waste Manager, MIEPN, and ISWA sector leader), backed by over 25 years of hands-on experience.',
      },
      {
        question: 'Can Spotlex help reduce our current waste and compliance overhead?',
        answer:
          'Yes. Our audits pinpoint redundant waste streams, chemical waste, and compliance gaps so clients routinely lower operational risk and ongoing disposal costs.',
      },
      {
        question: 'Do you support food processors and chemical manufacturers with statutory audits?',
        answer:
          'Yes. Industrial organizations such as Honeyking Foods and Comart Chemical Industry trust Spotlex to align environmental procedures with Nigerian statutory standards.',
      },
      {
        question: 'Can Spotlex design healthcare and clinic waste segregation SOPs?',
        answer:
          'Yes. With national healthcare-waste committee expertise, we establish compliant sharps, infectious-waste, and general-waste handling protocols for hospitals and labs.',
      },
    ],
    mediaSlot: 'service:environmental-consultancy',
  },
  {
    slug: 'training-manpower-development',
    name: 'Training and Manpower Development',
    shortTitle: 'Training & Manpower',
    tag: 'Capacity Building',
    cardDescription:
      'Hands-on workforce certification, safety protocols, and professional pest-control & sanitation training programs.',
    heroHeadline: 'Environmental Workforce Training & Certification Programs in Jos',
    heroSubheadline:
      'Upskill in-house janitorial teams, HSE officers, and aspiring sanitation entrepreneurs through practical, industry-led courses onsite and online.',
    directAnswer:
      'Spotlex World delivers certified hands-on training and manpower development in professional cleaning, waste handling, fumigation skills, and operational HSE safety at our Rayfield training base and online.',
    hormoziOutcome: 'Disciplined, safety-certified staff who protect your equipment and reputation.',
    hormoziSpeedGuarantee: 'Flexible cohort workshops or rapid 1-to-3 day corporate staff bootcamps.',
    hormoziZeroFriction: 'Training rooms, practical demonstrations, manuals, and certification handled end-to-end.',
    specs: [
      { label: 'Formats', value: 'Rayfield Suite / On-Site / Online' },
      { label: 'Portal', value: 'office.spotlexworld.com' },
      { label: 'Bootcamps', value: '1–3 Day Corporate Cohorts' },
      { label: 'Certification', value: 'Practical Competency' },
    ],
    deliverables: [
      'Corporate janitorial & hospital infection-control staff bootcamps',
      'Mastering Pest Control & safe chemical-handling certification',
      'PPE compliance, hazardous waste sorting, and workplace HSE drills',
      'Workforce placement and ongoing quality-assurance coaching',
      'Self-paced digital courses and live cohorts via office.spotlexworld.com',
    ],
    idealFor: ['In-House Facility Teams', 'Schools & Hospitals', 'Aspiring Eco-Entrepreneurs', 'Government Agencies'],
    geoKeywords: [
      'environmental management training Jos',
      'pest control training course Nigeria',
      'cleaning staff HSE training Plateau State',
    ],
    faqs: [
      {
        question: 'Where do Spotlex hands-on workshops take place?',
        answer:
          'In-person workshops run at our dedicated training suite at 1 Dagwom Du Way, Rayfield, Jos—or directly on-site at your facility for custom corporate cohorts.',
      },
      {
        question: 'Do you also offer online environmental and pest-control training?',
        answer:
          'Yes. Selected modules and certifications such as Mastering Pest Control Skills are accessible through our training portal at office.spotlexworld.com/shop.',
      },
      {
        question: 'Can you train an existing hospital or hotel housekeeping department?',
        answer:
          'Yes. We tailor practical 1-to-3 day modules around your facility’s surfaces, infection-control rules, chemical dilutions, and equipment safety.',
      },
      {
        question: 'Do trainees receive practical field demonstrations and certificates?',
        answer:
          'Yes. Every cohort combines theory with supervised equipment handling, PPE safety drills, and competency certification upon completion.',
      },
    ],
    mediaSlot: 'service:training-manpower-development',
    externalAction: {
      label: 'Browse Courses on Training Portal',
      href: 'https://office.spotlexworld.com/shop',
    },
  },
  {
    slug: 'workspace-event-rentals',
    name: 'Co-working Space, Short-Service Office & Event Rentals',
    shortTitle: 'Workspace & Event Rentals',
    tag: 'Workspace & Events',
    cardDescription:
      'Clean, high-focus co-working desks, short-service offices, workshop suites, and event space rentals in Rayfield, Jos.',
    heroHeadline: 'Serviced Co-Working, Short-Term Offices & Event Spaces in Rayfield, Jos',
    heroSubheadline:
      'Host trainings, executive offsites, or daily remote work in spotless, climate-ready spaces along Dagwom Du Way—without commercial lease overhead.',
    directAnswer:
      'Spotlex World offers flexible co-working desks, short-service private offices, seminar rooms, and event space rentals at 1 Dagwom Du Way, Fwavwei, Rayfield, Jos.',
    hormoziOutcome: 'A credible, quiet, spotless Rayfield address ready the moment you walk in.',
    hormoziSpeedGuarantee: 'Hourly, daily, weekly, and monthly bookings confirmed rapidly.',
    hormoziZeroFriction: 'Cleaning, power backup readiness, seating setup, and hospitality handled.',
    specs: [
      { label: 'Location', value: 'Dagwom Du Way, Rayfield' },
      { label: 'Booking Flex', value: 'Daily / Weekly / Monthly' },
      { label: 'Configurations', value: 'Desks, Offices & Event Halls' },
      { label: 'Upkeep', value: 'Spotlex Sanitized Daily' },
    ],
    deliverables: [
      'Dedicated and flexible co-working desks for professionals & consultants',
      'Short-service private offices for visiting teams and project sprints',
      'Training rooms & workshop spaces with flexible seating layouts',
      'Event space rentals for corporate seminars, clinics, and meetings',
      'Accessible Rayfield, Jos location with spotless facility upkeep',
    ],
    idealFor: ['Remote Professionals', 'NGO Workshop Teams', 'Visiting Consultants', 'Corporate Seminars'],
    geoKeywords: [
      'coworking space Rayfield Jos',
      'event space rental Jos Plateau State',
      'short service office space in Jos',
    ],
    faqs: [
      {
        question: 'Can we book the space just for a 1-day seminar or multi-day training?',
        answer:
          'Yes. Our short-service office and event suites support single-day workshops, multi-day trainings, and recurring weekly or monthly co-working passes.',
      },
      {
        question: 'Can we tour the Rayfield facility before booking?',
        answer:
          'Yes—visit us Monday to Friday (8AM–5PM) or Saturday (8AM–2PM) at 1 Dagwom Du Way, Fwavwei, Rayfield, Jos, or request a walkthrough via the quote form.',
      },
      {
        question: 'Is there an option for visiting NGO or project teams to rent private offices?',
        answer:
          'Yes. Short-service private offices give visiting teams a secure, spotless Rayfield operational base for weeks or months without rigid multi-year leases.',
      },
      {
        question: 'Are seating layouts adaptable for workshops vs boardroom meetings?',
        answer:
          'Yes. Our facility team pre-arranges classroom, workshop, or executive meeting seating prior to your arrival.',
      },
    ],
    mediaSlot: 'service:workspace-event-rentals',
  },
  {
    slug: 'products-equipment-rentals',
    name: 'Environmental Management Products & Equipment Rentals',
    shortTitle: 'Products & Equipment Rentals',
    tag: 'Products & Rentals',
    cardDescription:
      'Commercial-grade sanitation tools, eco-safe fumigation supplies, and heavy-duty environmental equipment rentals.',
    heroHeadline: 'Commercial Cleaning Supplies, Eco-Products & Equipment Rentals in Jos',
    heroSubheadline:
      'Source proven commercial chemicals, PPE, and heavy-duty sanitation equipment—or rent industrial machines for short projects without massive capital spend.',
    directAnswer:
      'Spotlex World supplies commercial environmental management products, eco-safe pest and cleaning chemicals, and heavy-duty equipment rentals in Jos for facility teams, contractors, and institutions.',
    hormoziOutcome: 'Industrial-grade cleaning and pest-control power without capital lock-up.',
    hormoziSpeedGuarantee: 'Direct inventory quotes and rapid pickup/delivery from Rayfield, Jos.',
    hormoziZeroFriction: 'Operator usage guidance included so your team gets safe, maximum output.',
    specs: [
      { label: 'Retail Store', value: 'office.spotlexworld.com/shop' },
      { label: 'Bulk Orders', value: 'Direct Wholesale Quotes' },
      { label: 'Rentals', value: 'Tested Heavy Equipment' },
      { label: 'Support', value: 'Operator Guidance Included' },
    ],
    deliverables: [
      'Commercial disinfectants, detergents, and approved pest-control inputs',
      'Color-coded janitorial tools, waste bins, and PPE safety kits',
      'Short-term industrial equipment rentals for facility deep cleans',
      'Bulk institutional supply contracts for schools, hotels, and estates',
      'Direct retail ordering integration via office.spotlexworld.com/shop',
    ],
    idealFor: ['Facility Contractors', 'Hotels & Schools', 'Estate Associations', 'DIY Maintenance Teams'],
    geoKeywords: [
      'cleaning equipment rental Jos',
      'environmental management products Nigeria',
      'buy commercial cleaning chemicals Plateau State',
    ],
    faqs: [
      {
        question: 'Should bulk buyers order online or request a corporate supply quote?',
        answer:
          'For bulk chemicals, estate waste bins, or equipment rentals, submit a quote request directly on this page for verified wholesale pricing and availability. Individual retail products and courses are listed on office.spotlexworld.com/shop.',
      },
      {
        question: 'Do equipment rentals include basic safety and usage guidance?',
        answer:
          'Yes. Every rented unit is inspected before handover, and our technicians brief your operator on safe handling and optimal machine settings.',
      },
      {
        question: 'Can schools and hospitals establish recurring monthly supply restocks?',
        answer:
          'Yes. Institutional partners set standing monthly deliveries of disinfectants, PPE, liners, and janitorial consumables to avoid stockouts.',
      },
      {
        question: 'Are your pest-control and sanitation chemicals approved for residential use?',
        answer:
          'Yes. We supply vetted, compliant formulations and advise buyers on safe dilution and application practices.',
      },
    ],
    mediaSlot: 'service:products-equipment-rentals',
    externalAction: {
      label: 'Visit Spotlex Online Shop',
      href: 'https://office.spotlexworld.com/shop',
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}