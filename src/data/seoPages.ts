// SEO content for industry pages (/industries/<slug>/) and location pages (/locations/<slug>/).
// Only mention clients that are really in that industry or area (from clientHistory, owner's list).
import type { Faq } from './servicePages';

export type IndustryPage = {
  slug: string; name: string; title: string; description: string;
  headline: string; highlight: string; intro: string;
  concerns: { q: string; a: string }[];
  clients: string[]; services: string[]; faqs: Faq[];
};

export const industryPages: IndustryPage[] = [
  {
    slug: 'chemical-plants',
    name: 'Chemical plants',
    title: 'Chemical Plant Construction Contractor, Gujarat | Jay Ambe',
    description: 'Civil, steel, piping, mechanical and fire fighting for chemical plants in Gujarat. Work for Deepak Nitrite, Gulbrandsen, Huntsman, Nexcel and more.',
    headline: 'Chemical Plants Have No Room',
    highlight: 'for “Almost Right.”',
    intro: 'Since 1996 we’ve built and maintained chemical plants across the Vadodara, Nandesari, Padra and Dahej belt, for new projects, expansions and running plants.',
    concerns: [
      { q: 'Work in hazardous and live areas', a: 'We work under your permit-to-work system with trained supervisors.' },
      { q: 'Corrosive service piping', a: 'Piping built to your specification, then tested and documented.' },
      { q: 'Expanding without stopping production', a: 'Tie-ins and new units planned around your running plant.' },
    ],
    clients: ['Deepak Nitrite', 'Gulbrandsen Chemicals', 'Huntsman', 'Nexcel Chemicals', 'Oriental Aromatics', 'Amoli Organics', 'Paragon Chemicals', 'Abbey Chemicals', 'BMS Chemicals'],
    services: ['industrial-construction', 'piping', 'structural-steel', 'fire-fighting', 'plant-maintenance', 'shutdown'],
    faqs: [
      { q: 'Do you work in running chemical plants?', a: 'Yes, under the plant’s permit and safety system.' },
      { q: 'Which areas do you cover?', a: 'Gujarat, especially Vadodara, Nandesari, Padra, Luna and Dahej.' },
    ],
  },
  {
    slug: 'pharmaceutical-plants',
    name: 'Pharmaceutical plants',
    title: 'Pharma Plant Construction Contractor, Gujarat | Jay Ambe',
    description: 'Construction, piping and utilities for pharmaceutical and life-science plants in Gujarat. Work for Synergia Life Sciences and Riata Life Science.',
    headline: 'Your Pharma Plant Is Judged',
    highlight: 'Long After We Leave.',
    intro: 'Pharmaceutical and life-science plants need clean, well-documented work. We’ve worked for life-science companies around Vadodara.',
    concerns: [
      { q: 'Documentation for audits', a: 'Work done to drawing and specification, with records handed over.' },
      { q: 'Utility piping that must be right', a: 'Water, air and utility lines fabricated, tested and documented.' },
      { q: 'Tight start-up dates', a: 'Planned before day one, with a daily progress report.' },
    ],
    clients: ['Synergia Life Sciences', 'Riata Life Science'],
    services: ['industrial-construction', 'piping', 'civil-works', 'fire-fighting'],
    faqs: [
      { q: 'Do you build pharma plants from scratch?', a: 'We take civil, steel, piping, mechanical and fire fighting scopes for new plants and expansions.' },
      { q: 'Do you provide documentation?', a: 'Yes. Test records and documentation are handed over with the job.' },
    ],
  },
  {
    slug: 'industrial-gas-plants',
    name: 'Industrial gas plants',
    title: 'Contractor for Industrial Gas Plants in Gujarat | Jay Ambe',
    description: 'Piping, structural and plant work for industrial gas companies in Gujarat. Working with Sicgil India since 1996, plus Pavan Gases and Shakti Gases.',
    headline: 'Gas Plants Don’t Forgive',
    highlight: 'Shortcuts.',
    intro: 'Industrial gas plants are one of our longest-running specialities. Sicgil India has worked with us since 1996 and still does.',
    concerns: [
      { q: 'Pressure piping', a: 'Fabricated, erected and pressure-tested, with records.' },
      { q: 'Work in live plants', a: 'Under your permit system with safety-first supervision.' },
      { q: 'A contractor who knows your plant', a: 'Long relationships. Sicgil has worked with us for decades.' },
    ],
    clients: ['Sicgil India', 'Shakti Gases', 'Pavan Gases'],
    services: ['piping', 'mechanical', 'structural-steel', 'plant-maintenance'],
    faqs: [
      { q: 'How long have you worked with gas companies?', a: 'Since 1996. Sicgil India has been a client from 1996 to today.' },
      { q: 'Do you do maintenance as well as new work?', a: 'Yes, both new projects and maintenance in running plants.' },
    ],
  },
  {
    slug: 'petrochemical',
    name: 'Oil, gas & petrochemical',
    title: 'Petrochemical & Refinery Contractor, Gujarat | Jay Ambe',
    description: 'Piping, structural and mechanical work for oil, gas and petrochemical sites in Gujarat, with past jobs for IOCL, IPCL, Reliance and HPCL.',
    headline: 'Big Sites Need',
    highlight: 'Disciplined Contractors.',
    intro: 'Over the years we’ve carried out jobs at oil, gas and petrochemical sites in Gujarat, working to the safety systems these sites demand.',
    concerns: [
      { q: 'Strict safety systems', a: 'Work under permit-to-work with trained supervision.' },
      { q: 'Shutdown windows', a: 'Jobs planned before day one, with a daily progress report.' },
      { q: 'Quality documentation', a: 'Tested and documented work.' },
    ],
    clients: ['Indian Oil (IOCL)', 'Indian Petrochemicals (IPCL)', 'Reliance Industries', 'Hindustan Petroleum (HPCL)'],
    services: ['piping', 'structural-steel', 'mechanical', 'shutdown'],
    faqs: [
      { q: 'Have you worked at refinery sites?', a: 'Yes, including past jobs for IOCL (Bajwa), IPCL, Reliance and HPCL.' },
      { q: 'Do you do shutdown work?', a: 'Yes. See our shutdown and turnaround service.' },
    ],
  },
];

export type LocationPage = {
  slug: string; name: string; title: string; description: string;
  headline: string; intro: string; areas: string[];
  clients: string[];        // only real clients in this area (empty is fine)
  nearby?: string[];        // real clients in neighbouring areas, shown when `clients` is empty
  focus?: string[];         // services most relevant to this area (slugs)
  sections?: { h: string; p: string }[];   // deeper local content (unique per location)
  kicker?: string;          // keyword line in the H1 (defaults to the title without the brand)
  faqs?: Faq[];             // extra location-specific FAQs
};

export const locationPages: LocationPage[] = [
  {
    slug: 'vadodara',
    name: 'Vadodara',
    title: 'Industrial Construction Contractor in Vadodara | Jay Ambe',
    description: 'Vadodara-based industrial contractor since 1996: civil, steel, piping, fire fighting and precast compound walls for plants across Vadodara district.',
    headline: 'Vadodara’s Industrial Contractor, Since 1996',
    intro: 'We’re based in Vadodara and have worked for plants across the district for 30 years, from Makarpura GIDC to Lamdapura.',
    areas: ['Makarpura GIDC', 'Lamdapura', 'Nandesari', 'Padra', 'Luna', 'Karjan'],
    clients: ['Nexcel Chemicals', 'Pavan Gases', 'Flint Group India', 'Abbey Chemicals', 'Swastik Chemicals'],
  },
  {
    slug: 'nandesari',
    name: 'Nandesari GIDC',
    title: 'Industrial Contractor in Nandesari GIDC | Jay Ambe',
    kicker: 'Civil Contractor for Running Chemical Plants in Nandesari GIDC',
    description: 'Industrial contractor based in Nandesari, Vadodara. Piping, steel, civil and maintenance for chemical plants in Nandesari GIDC since 1996.',
    headline: 'Nandesari Is Our Home Ground',
    intro: 'Jay Ambe Engineering Works was founded in Nandesari in 1996. We know the estate, its plants and the way they work.',
    areas: ['Nandesari GIDC', 'Akalbara', 'Anjesar'],
    clients: ['Akshar Chemi', 'Oriental Aromatics', 'Sow Chemicals', 'BMS Chemicals', 'Gulbrandsen Chemicals (Akalbara)', 'Riata Life Science (Anjesar)'],
  },
  {
    slug: 'dahej',
    name: 'Dahej',
    title: 'Industrial Construction Company in Dahej | Jay Ambe',
    kicker: 'Industrial Construction Company in Dahej, Bharuch',
    description: 'Industrial construction, piping and maintenance for plants in Dahej, Bharuch. Currently working at Gulbrandsen Chemicals, Dahej.',
    headline: 'Building in Dahej',
    intro: 'We’re currently working at Gulbrandsen Chemicals’ Dahej site, after 15 years with them at Akalbara.',
    areas: ['Dahej', 'Bharuch'],
    clients: ['Gulbrandsen Chemicals (Dahej)'],
  },
  {
    slug: 'padra',
    name: 'Padra & Umraya',
    title: 'Industrial Contractor in Padra, Umraya & Luna | Jay Ambe',
    description: 'Civil, piping and plant work for industries in Padra, Umraya, Luna and Kanjat near Vadodara. Clients include Huntsman and Amoli Organics.',
    headline: 'Trusted Around Padra',
    intro: 'The Padra belt is home to several of our long-standing clients, from Umraya to Luna and Kanjat.',
    areas: ['Padra', 'Umraya', 'Luna', 'Kanjat'],
    clients: ['Huntsman (Umraya)', 'Benzo Chemicals (Umraya)', 'Amoli Organics (Luna)', 'M J Paramachem (Luna)', 'Akshay Chemix (Kanjat)'],
  },
  {
    slug: 'makarpura',
    name: 'Makarpura GIDC',
    title: 'Industrial Contractor in Makarpura GIDC, Vadodara | Jay Ambe',
    description: 'Industrial sheds, civil, piping and fire fighting for units in Makarpura GIDC, Vadodara. Vadodara-based contractor since 1996.',
    headline: 'Building and Upgrading Units in Makarpura GIDC',
    intro: 'Makarpura is one of Vadodara’s busiest industrial estates. Many units here are upgrading, expanding or adding sheds, and we build all of it under one contract.',
    areas: ['Makarpura GIDC', 'Vadodara'],
    clients: ['Pavan Gases'],
    focus: ['industrial-shed-construction', 'factory-construction', 'fire-fighting', 'piping'],
  },
  {
    slug: 'manjusar',
    name: 'Manjusar GIDC',
    title: 'Industrial Construction in Manjusar GIDC, Savli | Jay Ambe',
    description: 'Factory, PEB shed, warehouse and precast compound wall construction in Manjusar GIDC near Vadodara. Free site visit and quote.',
    headline: 'New Factories and Sheds in Manjusar GIDC',
    intro: 'Manjusar is a growing industrial estate near Vadodara, with new factories, sheds and warehouses coming up. We build them from foundation to roof, and secure the plot with precast compound walls from our own plant.',
    areas: ['Manjusar GIDC', 'Savli taluka'],
    clients: [],
    nearby: ['Abbey Chemicals, Swastik Chemicals and Flint Group at Lamdapura, next to Manjusar', 'Nandesari GIDC clients such as Akshar Chemi and Oriental Aromatics'],
    focus: ['factory-construction', 'peb-structures', 'warehouse-construction', 'precast-compound-wall'],
  },
  {
    slug: 'savli',
    name: 'Savli',
    title: 'Factory & Industrial Shed Construction in Savli | Jay Ambe',
    description: 'Industrial sheds, PEB buildings, factories and precast compound walls for new units in Savli GIDC and Savli taluka, Vadodara.',
    headline: 'Setting Up a New Unit in Savli?',
    intro: 'Savli’s industrial area keeps attracting new units. If you’re setting up here, we can take the whole job: civil, steel structure or PEB, utilities, fire fighting and compound wall.',
    areas: ['Savli GIDC', 'Savli taluka'],
    clients: [],
    nearby: ['Abbey Chemicals, Swastik Chemicals and Flint Group at Lamdapura, Savli taluka', 'Nandesari GIDC clients such as Akshar Chemi and Oriental Aromatics'],
    focus: ['factory-construction', 'industrial-shed-construction', 'peb-structures', 'precast-compound-wall'],
  },
  {
    slug: 'halol',
    name: 'Halol',
    title: 'Industrial Construction Contractor in Halol GIDC | Jay Ambe',
    description: 'Factory buildings, industrial sheds, warehouses and fire fighting systems for units in Halol GIDC, Panchmahal, from a Vadodara contractor.',
    headline: 'Industrial Construction for Halol GIDC',
    intro: 'Halol is a major manufacturing hub close to Vadodara, with many engineering and supplier units. We build factory buildings, sheds, warehouses and fire systems for new and expanding units.',
    areas: ['Halol GIDC', 'Panchmahal'],
    clients: [],
    nearby: ['Vadodara clients such as Nexcel Chemicals and Pavan Gases'],
    focus: ['factory-construction', 'warehouse-construction', 'industrial-shed-construction', 'fire-fighting'],
  },
  {
    slug: 'waghodia',
    name: 'Waghodia',
    title: 'Industrial Contractor in Waghodia GIDC, Vadodara | Jay Ambe',
    description: 'Civil, steel, piping and fire fighting for chemical and engineering units in Waghodia GIDC, Vadodara. Free site visit and quote.',
    headline: 'Industrial Projects in Waghodia GIDC',
    intro: 'Waghodia GIDC has a mix of chemical and engineering units. Our 30 years with chemical plants across Vadodara means we know how to work safely beside running processes.',
    areas: ['Waghodia GIDC', 'Vadodara district'],
    clients: [],
    nearby: ['Chemical clients across Vadodara, such as Nexcel Chemicals and Gulbrandsen Chemicals'],
    focus: ['industrial-construction', 'piping', 'fire-fighting', 'plant-maintenance'],
  },
  {
    slug: 'bharuch',
    name: 'Bharuch',
    title: 'Industrial Civil Contractor in Bharuch | Jay Ambe',
    kicker: 'Industrial Civil Contractor in Bharuch District',
    description: 'Industrial civil, steel, piping and plant construction in Bharuch district, from a Vadodara contractor working in Dahej today for Gulbrandsen Chemicals.',
    headline: 'Industrial Construction Across Bharuch District',
    intro: 'Bharuch district holds some of Gujarat’s biggest chemical belts, from Dahej on the coast to Ankleshwar and Jhagadia. We are working in the district now, at Gulbrandsen Chemicals’ Dahej site, and mobilise our own crew from Vadodara along NH48.',
    areas: ['Bharuch', 'Dahej', 'Jhagadia', 'Ankleshwar'],
    clients: ['Gulbrandsen Chemicals (Dahej)'],
    focus: ['industrial-construction', 'civil-works', 'piping', 'structural-steel'],
  },
  {
    slug: 'ankleshwar',
    name: 'Ankleshwar',
    title: 'Industrial Construction Contractor in Ankleshwar | Jay Ambe',
    kicker: 'Industrial Construction & Shutdown Contractor for Ankleshwar GIDC',
    description: 'Civil works, foundations, pipe racks, piping and shutdown support for chemical plants in Ankleshwar GIDC, from a Vadodara contractor since 1996.',
    headline: 'Civil and Plant Works for Ankleshwar’s Chemical Units',
    intro: 'Ankleshwar GIDC is one of Gujarat’s densest chemical estates. Its plants need the work we have done in Nandesari for 30 years: foundations, pipe racks, piping, dyke walls and expansions inside running units.',
    areas: ['Ankleshwar GIDC', 'Panoli', 'Bharuch district'],
    clients: [],
    nearby: ['Gulbrandsen Chemicals, Dahej (running now)', 'Chemical plants across Nandesari and Padra, such as Sicgil India and Huntsman'],
    focus: ['civil-works', 'piping', 'shutdown', 'plant-maintenance'],
  },
  {
    slug: 'karjan',
    name: 'Karjan',
    title: 'Industrial Construction in Karjan, Vadodara | Jay Ambe',
    description: 'Industrial construction in Karjan on NH48: factories, sheds, warehouses, roads, floors and piping. Past client: Belex, Karjan. Free site visit.',
    headline: 'Industrial Construction in Karjan',
    intro: 'Karjan sits on NH48 between Vadodara and Bharuch, with quick access to both. We have worked here before, for Belex, and we build factories, sheds, warehouses, roads and floors for units in and around Karjan.',
    areas: ['Karjan', 'NH48 belt', 'Vadodara district'],
    clients: ['Belex'],
    focus: ['factory-construction', 'industrial-shed-construction', 'warehouse-construction', 'civil-works'],
  },
  {
    slug: 'por',
    name: 'Por',
    title: 'Industrial Construction in Por GIDC, Vadodara | Jay Ambe',
    description: 'Industrial construction in Por–Ramangamdi GIDC south of Vadodara: sheds, warehouses, factory buildings, roads and floors from a Vadodara contractor.',
    headline: 'Industrial Construction in Por–Ramangamdi',
    intro: 'Por lies on NH48 just south of Vadodara, close to Makarpura and the expressway. We build sheds, warehouses, factory buildings, roads and floors for units here, from our office in Nandesari.',
    areas: ['Por', 'Ramangamdi', 'NH48 south of Vadodara'],
    clients: [],
    nearby: ['Pavan Gases, Makarpura GIDC', 'Nexcel Chemicals, Vadodara'],
    focus: ['industrial-shed-construction', 'warehouse-construction', 'factory-construction', 'civil-works'],
  },
];

// ---------- deeper local content for the main locations (unique per page, no invented facts) ----------
const DEEP: Record<string, { sections: { h: string; p: string }[]; faqs: Faq[] }> = {
  vadodara: {
    sections: [
      { h: 'Vadodara’s industrial belt at a glance', p: 'Vadodara district is one of Gujarat’s main industrial regions. Around the city sit established estates such as Nandesari, Makarpura, Waghodia and Savli–Manjusar, with the Padra belt to the west and Halol to the north-east. Chemical, pharmaceutical, engineering and gas companies all operate here, and many of them are expanding or adding new units.' },
      { h: 'What plant owners in Vadodara usually build', p: 'Most enquiries we receive in Vadodara are for new production units and expansions inside running plants, industrial sheds and PEB buildings, warehouses for raw material and finished goods, utility and process piping, fire fighting systems ahead of a fire NOC, and precast compound walls to secure new plots quickly.' },
      { h: 'Planning a project in a Vadodara GIDC estate', p: 'Estates have their own rules for access, working hours and safety, and neighbouring plants may be running hazardous processes. Building plan and fire approvals are handled by your consultants, so the construction schedule should be planned around them. In Gujarat, the monsoon months also affect excavation and concrete work, so foundations are best planned with the season in mind.' },
      { h: 'Why a Vadodara-based contractor helps', p: 'Our office has been in Nandesari, Vadodara since 1996. Being close means quicker site visits, a stable local crew on your site rather than unfamiliar labour, and support for maintenance and modifications long after hand-over.' },
    ],
    faqs: [
      { q: 'Which industrial estates around Vadodara do you work in?', a: 'Nandesari, Makarpura, Manjusar and Savli, Waghodia and the Padra belt, along with other sites across Vadodara district.' },
      { q: 'Do you take projects in Vadodara city as well as the GIDC estates?', a: 'Yes, as long as the work is industrial: factories, sheds, warehouses, plant buildings, piping, fire fighting and compound walls.' },
    ],
  },
  nandesari: {
    sections: [
      { h: 'Nandesari GIDC: a chemical estate', p: 'Nandesari is one of Vadodara’s long-established chemical industrial estates, home to many chemical and process plants. Construction here usually happens beside running units, so the work has to fit around production and the plant’s safety system.' },
      { h: 'Working beside live chemical plants', p: 'Hot work, height work and confined-space work go through the plant’s permit-to-work system. Tie-ins to existing lines are planned with the operations team, and areas are isolated and barricaded. Our crews are used to this way of working because most of our clients run chemical plants.' },
      { h: 'Built for corrosive environments', p: 'Chemical atmospheres attack steel and concrete. Coating specifications, material choices and drainage details matter more here than on an ordinary site, and we agree them with your consultant before fabrication or pouring starts.' },
      { h: 'Our home ground since 1996', p: 'Jay Ambe Engineering Works was founded in Nandesari in 1996 and is still based here. That means fast response for site visits, small jobs and maintenance, and a crew that already knows the estate.' },
    ],
    faqs: [
      { q: 'Is your office in Nandesari GIDC?', a: 'Our office is at A/27 Nilkhant Society, Nandesari, Vadodara, and we have been based in Nandesari since 1996.' },
      { q: 'Can you work inside a running chemical plant in Nandesari?', a: 'Yes, under the plant’s permit-to-work system with trained supervisors. Our record is zero safety incidents.' },
    ],
  },
  dahej: {
    sections: [
      { h: 'Dahej: a coastal chemical hub', p: 'Dahej in Bharuch district is one of Gujarat’s major chemical and petrochemical hubs, on the coast of the Gulf of Khambhat. Large plants and new units keep coming up here, and many are run by companies that also operate in the Vadodara belt.' },
      { h: 'Building on the coast', p: 'Coastal air and soil conditions are harder on steel and concrete. Corrosion protection, concrete specification and drainage need attention from the start, along with foundations suited to the ground conditions your consultant identifies.' },
      { h: 'Mobilising from Vadodara', p: 'We mobilise our own crew and equipment from Vadodara for projects in Dahej, plan material deliveries in advance, and report progress to you every day, just as we do closer to home.' },
      { h: 'Working in Dahej today', p: 'We are currently working at Gulbrandsen Chemicals’ Dahej site, after many years with them at Akalbara near Vadodara.' },
    ],
    faqs: [
      { q: 'Do you have a team in Dahej?', a: 'We mobilise our own crew and equipment from Vadodara for each project in Dahej and keep them on site for the duration of the job.' },
      { q: 'Which client are you working for in Dahej?', a: 'We are currently working at Gulbrandsen Chemicals’ Dahej site.' },
    ],
  },
  padra: {
    sections: [
      { h: 'Our strongest client cluster outside Nandesari', p: 'The Padra belt has been a working area for decades: Huntsman and Benzo Chemicals at Umraya, Amoli Organics and M J Paramachem at Luna, Akshay Chemix at Kanjat, and Gulbrandsen Chemicals and BMS Chemicals at Akalbara.' },
      { h: 'Chemical plants, running every day', p: 'Most work here is inside running chemical plants: piping, foundations, pipe racks, roads and repairs, done under the plant’s permit system.' },
      { h: 'From Vadodara along the Padra road', p: 'Sites across Umraya, Luna and Kanjat are within easy reach of Vadodara, so supervision and follow-up visits are quick.' },
      { h: 'What we build here', p: 'Plant civil works, equipment foundations, pipe racks, process and utility piping, sheds, roads and drains, and precast compound walls.' },
    ],
    faqs: [
      { q: 'Which clients have you worked for around Padra?', a: 'Huntsman and Benzo Chemicals (Umraya), Amoli Organics and M J Paramachem (Luna), Akshay Chemix (Kanjat), and Gulbrandsen Chemicals and BMS Chemicals (Akalbara).' },
      { q: 'Do you work inside running chemical plants in Padra?', a: 'Yes, under the plant’s permit-to-work system, with our own crew.' },
    ],
  },
  makarpura: {
    sections: [
      { h: 'One of Vadodara’s oldest estates', p: 'Makarpura GIDC sits inside the city to the south. Plots are mostly built up, so new work usually means upgrading what is already there.' },
      { h: 'Tight plots, narrow access', p: 'Cranes, material and trucks need a plan before work starts. We sequence the job so the unit keeps working around it.' },
      { h: 'Typical jobs', p: 'New or extended sheds on old plots, roof sheet replacement, new floors, mezzanines, machine foundations and rebuilt internal roads.' },
      { h: 'Work here', p: 'We have worked in Makarpura GIDC, including for Pavan Gases.' },
    ],
    faqs: [
      { q: 'Can you extend a shed on a built-up Makarpura plot?', a: 'Yes. We survey the existing frame and plan cranes and access before work starts.' },
      { q: 'Can you replace a factory floor while we work?', a: 'Yes, section by section, so production continues around each part.' },
    ],
  },
  manjusar: {
    sections: [
      { h: 'A growing estate of new plots', p: 'Manjusar GIDC, in Savli taluka, keeps adding new factories, sheds and warehouses. Most jobs start from an empty plot.' },
      { h: 'Plot first, then building', p: 'Layout, levels, drains, the fire tank and room for expansion are fixed before the shed goes up. A precast compound wall secures the plot first.' },
      { h: 'Real work next door', p: 'At Lamdapura, beside Manjusar, we have worked for Abbey Chemicals, Swastik Chemicals and Flint Group.' },
      { h: 'Close to our base', p: 'Manjusar is a short drive from our Nandesari office, which keeps site visits and supervision easy.' },
    ],
    faqs: [
      { q: 'Have you worked near Manjusar?', a: 'Yes, at Lamdapura next to Manjusar, for Abbey Chemicals, Swastik Chemicals and Flint Group.' },
      { q: 'Can you build a complete new unit on a Manjusar plot?', a: 'Yes: compound wall, shed or PEB building, floor, roads, drains and fire fighting.' },
    ],
  },
  savli: {
    sections: [
      { h: 'Where new units set up', p: 'Savli GIDC and Savli taluka attract new manufacturing units. Projects here are usually greenfield, on open plots.' },
      { h: 'Large sheds and PEB buildings', p: 'Production halls here tend to be large, with wide spans and sometimes cranes. Those choices change the steel and foundations, so they are made first.' },
      { h: 'Work in Savli taluka', p: 'At Lamdapura in Savli taluka we have worked for Abbey Chemicals, Swastik Chemicals and Flint Group.' },
      { h: 'Wall, shed, floor, fire: one team', p: 'Compound wall, shed, floor, roads, drains and fire system from one contractor avoids gaps between trades on a new site.' },
    ],
    faqs: [
      { q: 'Have you worked in Savli taluka?', a: 'Yes, at Lamdapura, for Abbey Chemicals, Swastik Chemicals and Flint Group.' },
      { q: 'Do you build large PEB sheds in Savli?', a: 'Yes, including foundations, erection, roofing and the floor.' },
    ],
  },
  halol: {
    sections: [
      { h: 'A manufacturing hub east of Vadodara', p: 'Halol GIDC, in Panchmahal district, has many engineering and supplier units, and new units keep arriving.' },
      { h: 'What units here need', p: 'Factory buildings, large sheds, warehouses, floors for machines and forklifts, roads, drains and fire systems.' },
      { h: 'Our work nearby', p: 'We have not built inside Halol GIDC yet, so we do not claim clients here. Our work across Vadodara, such as for Nexcel Chemicals and Pavan Gases, is close by.' },
      { h: 'Daily reporting from site', p: 'Wherever the site is, you get a daily progress report with manpower, measured work and equipment.' },
    ],
    faqs: [
      { q: 'Have you worked in Halol GIDC?', a: 'Not inside Halol GIDC yet. Our nearest work is across Vadodara.' },
      { q: 'Do you build factory sheds in Halol?', a: 'Yes, steel and PEB sheds with foundations, floors and roofing.' },
    ],
  },
  waghodia: {
    sections: [
      { h: 'Chemical, pharma and engineering units', p: 'Waghodia GIDC, east of Vadodara city, mixes chemical and pharmaceutical plants with engineering units, and both new plots and expansions.' },
      { h: 'Work beside live processes', p: 'Expansions next to running plants need permits, isolation and careful lifting. That is how we have worked in chemical plants since 1996.' },
      { h: 'Our work nearby', p: 'We have not built inside Waghodia GIDC itself yet. Our chemical-plant work for clients such as Nexcel Chemicals and Gulbrandsen Chemicals is the same kind of work.' },
      { h: 'What we build here', p: 'Plant buildings, foundations, pipe racks, piping, stores and warehouses, roads, floors and fire fighting.' },
    ],
    faqs: [
      { q: 'Have you worked inside Waghodia GIDC?', a: 'Not yet inside the estate itself; our chemical-plant work across Vadodara is close by.' },
      { q: 'Is it Waghodia or Vaghodia?', a: 'Both spellings are used for the same GIDC estate east of Vadodara.' },
    ],
  },
  bharuch: {
    sections: [
      { h: 'Gujarat’s chemical corridor', p: 'Bharuch district runs from Dahej on the coast to Ankleshwar and Jhagadia, with some of the state’s largest chemical and petrochemical plants.' },
      { h: 'Working in the district today', p: 'We are working at Gulbrandsen Chemicals’ Dahej site now, after many years with them at Akalbara near Vadodara.' },
      { h: 'Mobilising from Vadodara', p: 'Our own crew, supervisors and equipment move from Vadodara along NH48, with material deliveries planned before work starts.' },
      { h: 'Built for the coast and for chemicals', p: 'Coastal air and chemical fumes are hard on steel and concrete, so coatings, concrete details and drainage get attention from the start.' },
    ],
    faqs: [
      { q: 'Do you work in Bharuch district?', a: 'Yes. We are working in Dahej now, at Gulbrandsen Chemicals’ site.' },
      { q: 'Do you travel from Vadodara?', a: 'Yes. We mobilise our own crew and equipment from Vadodara and keep them on site for the job.' },
    ],
  },
  ankleshwar: {
    sections: [
      { h: 'One of Gujarat’s densest chemical estates', p: 'Ankleshwar GIDC is packed with chemical, dye and pharmaceutical plants, many of them running for decades and still expanding.' },
      { h: 'Work we know', p: 'Foundations, pipe racks, process and utility piping, dyke walls, tank foundations and shutdown support inside running plants: the same work we have done in Nandesari for 30 years.' },
      { h: 'Honest about our footprint', p: 'We have not yet worked inside Ankleshwar GIDC. Our nearest running site is Gulbrandsen Chemicals in Dahej.' },
      { h: 'Daily reporting from site', p: 'You get a daily progress report with manpower, measured work and equipment, wherever the site is.' },
    ],
    faqs: [
      { q: 'Have you worked in Ankleshwar?', a: 'Not inside Ankleshwar GIDC yet. We work for chemical plants in Nandesari, Padra and Dahej.' },
      { q: 'Do you do shutdown work for Ankleshwar plants?', a: 'Yes. We plan crew, material and permits so shutdown jobs finish inside the window.' },
    ],
  },
  karjan: {
    sections: [
      { h: 'Karjan on the NH48 corridor', p: 'Karjan sits on NH48 and the main rail line between Vadodara and Bharuch. For a factory or warehouse, that means easy truck access to both the Vadodara market and the Bharuch, Ankleshwar and Dahej industrial belt.' },
      { h: 'Highway traffic changes the design', p: 'Sites near the highway take loaded trucks from day one. Approach roads, yards, turning space and floors should be designed for that traffic, not added later.' },
      { h: 'Work we have done here', p: 'Belex in Karjan is among our past clients. We know the area and can reach sites here quickly from our office in Nandesari.' },
      { h: 'What we build in Karjan', p: 'Factory buildings, industrial and PEB sheds, warehouses and godowns, RCC roads and yards, industrial floors, piping and fire fighting, plus precast compound walls from our own plant.' },
    ],
    faqs: [
      { q: 'Have you worked in Karjan before?', a: 'Yes. Belex in Karjan is among our past clients.' },
      { q: 'Do you build warehouses along NH48 near Karjan?', a: 'Yes, including the yard, docks, roads and fire fighting around them.' },
    ],
  },
  por: {
    sections: [
      { h: 'Por–Ramangamdi, south of Vadodara', p: 'Por and the Por–Ramangamdi GIDC estate lie along NH48 just south of Vadodara city, close to Makarpura and the expressway. Units here serve Vadodara and the wider south Gujarat corridor.' },
      { h: 'Good for sheds and warehouses', p: 'Highway access makes Por a practical location for workshops, production sheds and warehouses. Planning the yard, docks and floor loads at the start pays off for years.' },
      { h: 'Our nearest work', p: 'We have not yet built inside Por itself, and we will not claim clients we do not have. Our nearest work is in Makarpura GIDC, including Pavan Gases, and in Vadodara city.' },
      { h: 'What we build in Por', p: 'Industrial and PEB sheds, warehouses, factory buildings, RCC roads and yards, industrial floors and fire fighting systems, plus precast compound walls from our own plant.' },
    ],
    faqs: [
      { q: 'Do you take projects in Por GIDC?', a: 'Yes. Por is a short drive from our office in Nandesari, Vadodara.' },
      { q: 'Have you worked in Por before?', a: 'Not inside Por itself yet. Our nearest work is in Makarpura GIDC and Vadodara city.' },
    ],
  },
};
for (const p of locationPages) Object.assign(p, DEEP[p.slug] ?? {});
