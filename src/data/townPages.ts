// Town keyword pages: /<town>/<service>/, e.g. /savli/warehouse-construction/ (owner request, 22 Oct 2026).
// Only towns where the owner works. Each page has its own local intro and FAQs; the town context and
// the service scope are shared. Name only real clients (from clientHistory) in or near each town.
// Vadodara is covered by /vadodara/<slug>/ (keywordPages.ts) and the "industrial construction" keyword
// of each town by its /locations/<slug>/ page, so neither is repeated here.
import type { Faq } from './servicePages';
import { keywordPages } from './keywordPages';

export type Town = {
  slug: string; name: string; loc: string;   // loc = /locations/<loc>/ slug
  where: string;                              // "in Savli GIDC and Savli taluka"
  context: string[];                          // 2 paragraphs, shared by the town's pages
  clients: string[]; nearby?: string[];       // real clients only
};

export const towns: Town[] = [
  {
    slug: 'karjan', name: 'Karjan', loc: 'karjan', where: 'in Karjan and along NH48',
    context: [
      'Karjan sits on NH48 between Vadodara and Bharuch, on the main road and rail corridor of south Gujarat. Units here have quick access both to Vadodara and to the Bharuch, Ankleshwar and Dahej belt, which makes it a practical location for factories, workshops and storage.',
      'We have worked in Karjan before, and Belex is among our past clients there. From our base in Nandesari, a site in Karjan is easy to reach for visits, supervision and follow-up after hand-over.',
    ],
    clients: ['Belex, Karjan'],
  },
  {
    slug: 'por', name: 'Por', loc: 'por', where: 'in Por, Ramangamdi and the NH48 belt south of Vadodara',
    context: [
      'Por, with the Por–Ramangamdi GIDC estate, lies just south of Vadodara city along NH48, close to Makarpura and the expressway. It suits factories, workshops and warehouses that serve Vadodara and the south Gujarat corridor.',
      'We have not yet built inside Por itself, so we will not claim clients here. Our nearest work is in Makarpura GIDC and Vadodara city, a short drive away, and our office in Nandesari can reach Por sites quickly.',
    ],
    clients: [], nearby: ['Pavan Gases, Makarpura GIDC', 'Nexcel Chemicals, Vadodara'],
  },
  {
    slug: 'dahej', name: 'Dahej', loc: 'dahej', where: 'in Dahej and Bharuch district',
    context: [
      'Dahej, in Bharuch district, is one of Gujarat’s largest chemical and petrochemical hubs, with big plants, an SEZ and a port. Sites are large, near the coast, and most are chemical or process plants with strict safety systems and permit-to-work rules.',
      'We are working in Dahej right now, at Gulbrandsen Chemicals’ site, after many years with Gulbrandsen at Akalbara. Our crew and supervisors already work to the safety and permit standards Dahej plants expect.',
    ],
    clients: ['Gulbrandsen Chemicals, Dahej (running now)'],
  },
  {
    slug: 'manjusar', name: 'Manjusar', loc: 'manjusar', where: 'in Manjusar GIDC and Savli taluka',
    context: [
      'Manjusar GIDC, in Savli taluka north of Vadodara, is a growing estate where new factories, sheds and warehouses keep coming up. Many plots are new, which means building from an empty plot: compound wall, shed, floor, roads, drainage and fire fighting.',
      'Our office in Nandesari is close by, and we have worked for industrial clients across the northern side of Vadodara for decades, including Nandesari GIDC units such as Akshar Chemi and Oriental Aromatics.',
    ],
    clients: [], nearby: ['Akshar Chemi, Nandesari', 'Oriental Aromatics, Nandesari', 'Nexcel Chemicals, Vadodara'],
  },
  {
    slug: 'savli', name: 'Savli', loc: 'savli', where: 'in Savli GIDC and Savli taluka',
    context: [
      'Savli GIDC and the industrial area around Savli taluka have drawn many new units in recent years. Most projects here are new set-ups on open plots, where planning the plot layout, truck movement and future expansion at the start saves money later.',
      'Savli is a short drive from our Nandesari office. We have worked for industrial clients on the northern side of Vadodara for decades, including Nandesari GIDC units such as Akshar Chemi and Oriental Aromatics.',
    ],
    clients: [], nearby: ['Akshar Chemi, Nandesari', 'Oriental Aromatics, Nandesari'],
  },
  {
    slug: 'makarpura', name: 'Makarpura', loc: 'makarpura', where: 'in Makarpura GIDC, Vadodara',
    context: [
      'Makarpura GIDC is one of Vadodara’s oldest and busiest industrial estates, inside the city on its southern side. Most plots are already built up, so most work here is upgrading: new or extended sheds on old plots, new floors and roofs, rebuilt internal roads, often while the unit keeps running.',
      'We have worked in Makarpura GIDC, including for Pavan Gases, and we are used to tight plots, narrow access and working around live production.',
    ],
    clients: ['Pavan Gases, Makarpura GIDC'],
  },
  {
    slug: 'waghodia', name: 'Waghodia', loc: 'waghodia', where: 'in Waghodia GIDC and Waghodia taluka',
    context: [
      'Waghodia GIDC lies east of Vadodara city and has a mix of chemical, pharmaceutical and engineering units, with new plots and expansions alongside older plants. Many sites here combine new construction with work beside running production.',
      'We have not yet built inside Waghodia GIDC itself, so we will not claim clients here. Our chemical-plant work across Vadodara, for clients such as Nexcel Chemicals and Gulbrandsen Chemicals, is the same kind of work Waghodia units need.',
    ],
    clients: [], nearby: ['Nexcel Chemicals, Vadodara', 'Gulbrandsen Chemicals (Akalbara and Dahej)'],
  },
];

// The four keywords built per town, with the parent service and the shared scope content.
const kw = (slug: string) => keywordPages.find((k) => k.slug === slug)!;
export type TownService = {
  slug: string; label: string; topic: string; service: string; guides: string[];
  scope: string[]; decides: { h: string; p: string }[]; mistakes: string[];
  hooks: (town: string) => string[];
};
export const townServices: TownService[] = [
  {
    slug: 'warehouse-construction', label: 'Warehouse Construction', topic: 'warehouse construction', service: 'warehouse-construction',
    guides: ['warehouse-construction-guide-gujarat', 'peb-vs-conventional-steel-shed'],
    scope: kw('warehouse-construction').scope, decides: kw('warehouse-construction').decides, mistakes: kw('warehouse-construction').mistakes,
    hooks: (t) => [`PEB or steel warehouses and godowns in ${t}`, 'Floors built for forklifts and racking', 'Roads, docks, fire fighting and compound wall from one team'],
  },
  {
    slug: 'industrial-shed-construction', label: 'Industrial Shed Construction', topic: 'industrial shed construction', service: 'industrial-shed-construction',
    guides: ['industrial-shed-cost-gujarat', 'peb-vs-conventional-steel-shed'],
    scope: [
      'Steel and PEB industrial sheds',
      'Foundations, plinth and anchor bolts matched to the steel',
      'Roofing and wall cladding, gutters, ventilators and skylights',
      'Crane runway beams and gantry girders',
      'Mezzanine floors and platforms',
      'Industrial floor slab inside the shed',
      'Extensions to existing sheds',
    ],
    decides: [
      { h: 'Span and height', p: 'Wider clear spans and taller eaves need heavier steel. Internal columns can cut cost if your layout allows them.' },
      { h: 'Steel weight', p: 'Two quotes at the same rate per sq ft can use very different steel tonnage. Ask for the weight behind the price.' },
      { h: 'Roofing specification', p: 'Sheet thickness, coating and profile decide how long the roof lasts, especially near chemical plants.' },
      { h: 'Cranes and future loads', p: 'A crane or mezzanine, now or later, needs heavier columns and foundations. Plan for it at the start.' },
    ],
    mistakes: [
      'Comparing quotes only by rate per sq ft',
      'No allowance for a future crane or mezzanine',
      'Foundations and steel by different contractors, with nobody owning the anchor bolts',
      'Undersized gutters that overflow inside the shed in the monsoon',
    ],
    hooks: (t) => [`Steel and PEB sheds in ${t}, foundation to roof`, 'Steel weight and roofing spelled out in the quote', 'Our own crew, with a daily progress report'],
  },
  {
    slug: 'road-construction', label: 'Road Construction', topic: 'road construction', service: 'civil-works',
    guides: ['rcc-road-construction-cost-factors', 'rcc-vs-bitumen-road-factory'],
    scope: kw('road-construction').scope, decides: kw('road-construction').decides, mistakes: kw('road-construction').mistakes,
    hooks: (t) => [`RCC plant roads, approach roads and yards in ${t}`, 'Designed for loaded trucks, tankers and cranes', 'Drains and crossings built with the road'],
  },
  {
    slug: 'industrial-flooring', label: 'Industrial Flooring', topic: 'industrial flooring', service: 'civil-works',
    guides: ['industrial-floor-slab-guide'],
    scope: kw('industrial-flooring').scope, decides: kw('industrial-flooring').decides, mistakes: kw('industrial-flooring').mistakes,
    hooks: (t) => [`RCC floor slabs for factories and warehouses in ${t}`, 'Designed for forklifts, racking and machines', 'Base, joints and curing done right, so it doesn’t crack'],
  },
];

// Unique content per page: title (≤60), description (≤160), H1, local intro and local FAQs.
type Local = { title: string; description: string; h1: string; intro: string; faqs: Faq[]; points?: { h: string; p: string }[] };
export const local: Record<string, Local> = {
  // ---------- Karjan ----------
  'karjan/warehouse-construction': {
    title: 'Warehouse Construction in Karjan, Vadodara | Jay Ambe',
    description: 'Warehouse and godown construction in Karjan on NH48: PEB or steel structure, forklift floors, docks, roads and fire fighting from one Vadodara team.',
    h1: 'Warehouse Construction in Karjan',
    intro: 'Karjan’s position on NH48, halfway between Vadodara and Bharuch, makes it a natural place for warehouses that serve both markets. A warehouse here will see heavy truck traffic from the highway, so yard size, turning space and dock positions matter as much as the building. We build the whole warehouse: structure, floor, docks, yard, drains, fire fighting and compound wall.',
    faqs: [
      { q: 'Do you build warehouses in Karjan?', a: 'Yes. We build warehouses and godowns in and around Karjan, and we have worked in Karjan before.' },
      { q: 'Can the yard handle highway trucks?', a: 'Yes. Yard, turning space and roads are designed for the heaviest trucks you expect.' },
      { q: 'Can you also build the compound wall?', a: 'Yes, with precast walls from our own plant.' },
    ],
  },
  'karjan/industrial-shed-construction': {
    title: 'Industrial Shed Construction in Karjan | Jay Ambe',
    description: 'Steel and PEB industrial sheds in Karjan, Vadodara district: foundations, steel, roofing, crane beams and floor by one team with daily progress reports.',
    h1: 'Industrial Shed Construction in Karjan',
    intro: 'Sheds in Karjan range from workshops and fabrication units to processing sheds for units supplying the Bharuch–Ankleshwar belt. Whatever the use, the questions are the same: what span and height you need, whether a crane is coming, and how much steel is really in the quote. We design the shed around your process and build it from foundation to roof.',
    faqs: [
      { q: 'Do you build sheds in Karjan?', a: 'Yes, steel and PEB sheds in Karjan and along NH48.' },
      { q: 'Can you add a crane to the shed later?', a: 'Yes, if it is planned at the start. Columns and foundations are sized for the future crane.' },
      { q: 'Do you extend existing sheds?', a: 'Yes, including matching the new bay to the existing structure.' },
    ],
  },
  'karjan/road-construction': {
    title: 'Road Construction in Karjan for Factories | Jay Ambe',
    description: 'RCC internal roads, approach roads and truck yards for factories and plants in Karjan, built for heavy NH48 traffic, with drains and crossings.',
    h1: 'Road Construction for Factories in Karjan',
    intro: 'Factories in Karjan often take trucks straight off NH48, so approach roads and yards carry loaded vehicles from day one. A road built for cars fails quickly under that traffic. We build RCC approach roads, internal plant roads and yards with the base, thickness, joints and drains designed for the trucks you actually run.',
    faqs: [
      { q: 'Do you build approach roads from the highway to the factory?', a: 'Yes, approach roads, internal roads and yards for industrial sites in and around Karjan.' },
      { q: 'RCC or bitumen for my Karjan site?', a: 'For heavy trucks, RCC usually lasts longer. We advise after seeing your site and traffic.' },
      { q: 'Do you build drains along the road?', a: 'Yes, side drains and culverts are built with the road.' },
    ],
  },
  'karjan/industrial-flooring': {
    title: 'Industrial Flooring Contractor in Karjan | Jay Ambe',
    description: 'Industrial RCC floor slabs in Karjan for factories, warehouses and sheds, designed for forklifts, racking and machine loads, with proper base and joints.',
    h1: 'Industrial Flooring in Karjan',
    intro: 'Whether it is a new warehouse along NH48 or an older shed in Karjan that needs its floor replaced, the floor has to carry forklifts, racking and machines without cracking. We build RCC floor slabs from the ground up: compaction, base, reinforcement, joints and curing, designed for your real loads.',
    faqs: [
      { q: 'Do you lay industrial floors in Karjan?', a: 'Yes, for new and existing factories, warehouses and sheds.' },
      { q: 'Can you replace an old cracked floor?', a: 'Yes, in phases if the unit needs to keep working.' },
      { q: 'How do I get a quote?', a: 'Book a free site visit. We check the loads, area and ground, then quote.' },
    ],
  },
  // ---------- Por ----------
  'por/warehouse-construction': {
    title: 'Warehouse Construction in Por GIDC, Vadodara | Jay Ambe',
    description: 'Warehouse and godown construction in Por–Ramangamdi near Vadodara: PEB or steel structure, forklift floors, docks, yards and fire fighting.',
    h1: 'Warehouse Construction in Por',
    intro: 'Por sits on NH48 just south of Vadodara, close to the expressway, which makes it a good spot for distribution and storage serving the city and the south Gujarat corridor. A warehouse here should be planned for fast truck turnaround: dock positions, yard size and a floor that takes forklifts and racking from the first day.',
    faqs: [
      { q: 'Do you build warehouses in Por?', a: 'Yes. We build warehouses and godowns in Por, Ramangamdi and the NH48 belt south of Vadodara.' },
      { q: 'Have you worked in Por before?', a: 'Not inside Por itself yet. Our nearest work is in Makarpura GIDC and Vadodara city, a short drive away.' },
      { q: 'Can you build docks and canopies?', a: 'Yes, loading docks, ramps and canopies are part of our warehouse work.' },
    ],
  },
  'por/industrial-shed-construction': {
    title: 'Factory Shed Contractor in Por GIDC, Vadodara | Jay Ambe',
    description: 'Steel and PEB industrial sheds in Por–Ramangamdi GIDC near Vadodara, from foundations and steel to roofing, crane beams and floor.',
    h1: 'Industrial Shed Construction in Por',
    intro: 'Por–Ramangamdi GIDC has a mix of new and established units, and sheds here are often workshops, fabrication bays or production halls. We build steel and PEB sheds in Por from foundation to roof, with the steel weight and roofing specification written into the quote, so you can compare it honestly.',
    faqs: [
      { q: 'Do you build sheds in Por GIDC?', a: 'Yes, steel and PEB sheds in Por and Ramangamdi.' },
      { q: 'How far is Por from your office?', a: 'Our office is in Nandesari, Vadodara, and we can reach Por sites quickly for visits and supervision.' },
      { q: 'Do you do the shed floor too?', a: 'Yes, the floor slab, plinth and drainage around the shed.' },
    ],
  },
  'por/road-construction': {
    title: 'Road Construction in Por, Vadodara | Jay Ambe',
    description: 'RCC internal roads, approach roads and yards for factories and warehouses in Por–Ramangamdi near Vadodara, with drains and road crossings.',
    h1: 'Road Construction for Factories in Por',
    intro: 'Units in Por see heavy trucks from NH48 and the expressway, and internal roads and yards wear quickly if they were built thin or on weak base. We build RCC roads and yards for factories and warehouses in Por, designed for your heaviest vehicle, with drains and crossings built at the same time.',
    faqs: [
      { q: 'Do you build roads inside factories in Por?', a: 'Yes, internal roads, approach roads, yards and parking areas.' },
      { q: 'Can you rebuild a damaged road in a running unit?', a: 'Yes, in phases so your gate and trucks keep moving.' },
      { q: 'What decides the cost of a road?', a: 'Traffic loads, slab thickness, base, joints and drainage. Our cost guide explains each.' },
    ],
  },
  'por/industrial-flooring': {
    title: 'Industrial Flooring in Por GIDC, Vadodara | Jay Ambe',
    description: 'Industrial RCC floor slabs in Por–Ramangamdi near Vadodara for factories, warehouses and sheds, built for forklifts, racking and machines.',
    h1: 'Industrial Flooring in Por',
    intro: 'A warehouse or workshop in Por lives on its floor: forklifts, pallet trucks, racking and machines all load it every day. We build RCC floor slabs in Por with proper compaction, base, reinforcement, joints and curing, designed for the loads you will actually put on them.',
    faqs: [
      { q: 'Do you build industrial floors in Por?', a: 'Yes, for new and existing factories, warehouses and sheds in Por and Ramangamdi.' },
      { q: 'Why do floors crack?', a: 'Mostly poor compaction below, late joints or loads the floor was not designed for.' },
      { q: 'Can you work while the unit runs?', a: 'Yes, by replacing the floor in sections.' },
    ],
  },
  // ---------- Dahej ----------
  'dahej/warehouse-construction': {
    title: 'Warehouse Construction in Dahej, Bharuch | Jay Ambe',
    description: 'Warehouses and storage buildings in Dahej for chemical and process plants: PEB or steel structure, floors, roads, drainage and fire fighting.',
    h1: 'Warehouse Construction in Dahej',
    intro: 'In Dahej, a warehouse is usually part of a chemical or process plant: raw material stores, finished goods, drums and packed products, sometimes hazardous. That changes the fire system, the floor and the drainage. We are working in Dahej now, and we build warehouses to the safety and permit standards Dahej plants run on.',
    faqs: [
      { q: 'Do you build warehouses in Dahej?', a: 'Yes. We are currently working in Dahej at Gulbrandsen Chemicals’ site.' },
      { q: 'Can you build stores for chemical products?', a: 'Yes, to your consultant’s design, including the fire system, floor and drainage the stored material needs.' },
      { q: 'Do you work under plant permit systems?', a: 'Yes. Our crew works under permit-to-work, with trained supervisors.' },
    ],
  },
  'dahej/industrial-shed-construction': {
    title: 'Industrial Shed Construction in Dahej | Jay Ambe',
    description: 'Steel and PEB industrial sheds in Dahej for chemical and process plants, with corrosion-resistant roofing, foundations, crane beams and floors.',
    h1: 'Industrial Shed Construction in Dahej',
    intro: 'Sheds in Dahej face two things most sheds don’t: a coastal climate and a chemical atmosphere. Both attack steel and roof sheets. We build sheds in Dahej with the surface preparation, paint system and roofing chosen for that environment, and we work inside running plants under their permit system.',
    faqs: [
      { q: 'Do you build sheds inside Dahej plants?', a: 'Yes, including inside running chemical plants under permit.' },
      { q: 'How do you protect steel near the coast?', a: 'Proper surface preparation, a paint system suited to the atmosphere and the right roofing sheets.' },
      { q: 'Are you working in Dahej now?', a: 'Yes, at Gulbrandsen Chemicals’ Dahej site.' },
    ],
  },
  'dahej/road-construction': {
    title: 'Road Construction in Dahej Plants | Jay Ambe',
    description: 'RCC plant roads, tanker bays and yards in Dahej for chemical and petrochemical plants, designed for heavy tankers, spills and coastal monsoon.',
    h1: 'Road Construction in Dahej Plants',
    intro: 'Roads in Dahej plants carry tankers and heavy trucks, and in chemical areas they must stand up to oil and chemical spills. Coastal ground and heavy monsoon make drainage critical. We build RCC plant roads, tanker bays and yards in Dahej with the base, thickness, joints and drains designed for those conditions.',
    faqs: [
      { q: 'Do you build roads inside Dahej plants?', a: 'Yes, plant roads, tanker bays and yards, under the plant’s permit system.' },
      { q: 'Why RCC for chemical plants?', a: 'Oils and solvents damage bitumen, and heavy tankers rut it. RCC usually lasts longer.' },
      { q: 'Do you plan drainage with the road?', a: 'Yes. In Dahej’s monsoon, drains and levels are as important as the slab.' },
    ],
  },
  'dahej/industrial-flooring': {
    title: 'Industrial Flooring in Dahej Plants | Jay Ambe',
    description: 'Industrial RCC floor slabs for chemical and process plants in Dahej: warehouses, process areas and sheds, built for loads, spills and drainage.',
    h1: 'Industrial Flooring in Dahej',
    intro: 'Floors in Dahej plants take forklifts, drums, equipment and, in process areas, chemical spills that must drain away safely. We build RCC floor slabs for warehouses, sheds and process areas in Dahej with the slopes, joints and drainage the area needs, to your consultant’s specification where special finishes are required.',
    faqs: [
      { q: 'Do you build floors in Dahej plants?', a: 'Yes, for warehouses, sheds and process areas, under the plant’s permit system.' },
      { q: 'Can floors slope to drains?', a: 'Yes. Slopes, drains and kerbs are planned with the slab.' },
      { q: 'Do you do chemical-resistant finishes?', a: 'We build the RCC slab to the specification, and coordinate special finishes with your consultant.' },
    ],
  },
  // ---------- Manjusar ----------
  'manjusar/warehouse-construction': {
    title: 'Warehouse Construction in Manjusar GIDC | Jay Ambe',
    description: 'New warehouse construction in Manjusar GIDC, Savli: plot layout, PEB or steel structure, forklift floors, docks, roads and compound wall.',
    h1: 'Warehouse Construction in Manjusar GIDC',
    intro: 'Most warehouses in Manjusar are built on new plots, which is the best time to get the layout right: where the building sits, how trucks enter and turn, where the docks go and where future expansion will fit. We plan this with you, then build the whole warehouse, starting with a precast compound wall to secure the plot.',
    faqs: [
      { q: 'Do you build warehouses in Manjusar GIDC?', a: 'Yes, from empty plot to finished warehouse.' },
      { q: 'Can you plan the plot layout?', a: 'Yes, together with your architect: building position, truck movement and future expansion.' },
      { q: 'Can you secure the plot first?', a: 'Yes, with precast compound walls from our own plant.' },
    ],
  },
  'manjusar/industrial-shed-construction': {
    title: 'Industrial Shed Construction in Manjusar GIDC | Jay Ambe',
    description: 'PEB and steel industrial sheds for new factories in Manjusar GIDC near Vadodara, from foundations to roofing, floor, roads and fire fighting.',
    h1: 'Industrial Shed Construction in Manjusar GIDC',
    intro: 'New units in Manjusar usually start with a shed: a production hall, a workshop or a store. Because the plot is empty, the shed, floor, roads, drains and fire system can all be planned together, which is cheaper and faster than adding them one by one. We build the shed and everything around it.',
    faqs: [
      { q: 'Do you build PEB sheds in Manjusar?', a: 'Yes, PEB and conventional steel sheds for new units in Manjusar GIDC.' },
      { q: 'Can you do the full factory, not just the shed?', a: 'Yes: wall, shed, floor, roads, drainage and fire fighting.' },
      { q: 'How close is your office?', a: 'Our office is in Nandesari, close to Manjusar.' },
    ],
  },
  'manjusar/road-construction': {
    title: 'Road Construction in Manjusar GIDC | Jay Ambe',
    description: 'RCC internal roads, approach roads and yards for new factories and warehouses in Manjusar GIDC, planned with levels and storm water drains.',
    h1: 'Road Construction in Manjusar GIDC',
    intro: 'On a new Manjusar plot, the internal roads should be planned with the site levels and drains before anything else is built, so water always has a path away from your buildings. We build RCC internal roads, approach roads and yards for new units in Manjusar, with crossings left for future pipes and cables.',
    faqs: [
      { q: 'Do you build internal roads in Manjusar GIDC?', a: 'Yes, internal roads, yards and approach roads for new and existing units.' },
      { q: 'Should roads be built before or after the shed?', a: 'Levels and drains should be planned first; the road is usually finished after heavy construction traffic is over.' },
      { q: 'Do you leave crossings for future services?', a: 'Yes, sleeves for pipes and cables are laid before the concrete.' },
    ],
  },
  'manjusar/industrial-flooring': {
    title: 'Industrial Flooring in Manjusar GIDC | Jay Ambe',
    description: 'Industrial RCC floor slabs for new factories and warehouses in Manjusar GIDC, Savli, designed for forklifts, racking and machine loads.',
    h1: 'Industrial Flooring in Manjusar GIDC',
    intro: 'New plots in Manjusar are often filled and levelled before building, and filled ground is where floors fail if it is not compacted properly. We build industrial floors in Manjusar starting below the slab: filling in layers, compaction, base, then a slab designed for your forklifts, racking and machines.',
    faqs: [
      { q: 'Do you build floors for new factories in Manjusar?', a: 'Yes, as part of the full factory or as a separate job.' },
      { q: 'My plot was filled. Is that a problem?', a: 'Not if the fill is compacted in layers before the floor is built. We check it first.' },
      { q: 'Can the floor take racking?', a: 'Yes, when it is designed for your racking loads.' },
    ],
  },
  // ---------- Savli ----------
  'savli/warehouse-construction': {
    title: 'Warehouse Construction in Savli GIDC | Jay Ambe',
    description: 'Warehouse and godown construction in Savli GIDC and Savli taluka: PEB or steel structure, forklift floors, docks, roads, fire fighting and wall.',
    h1: 'Warehouse Construction in Savli',
    intro: 'Savli’s open plots give room to build warehouses the right way: enough yard for trucks, docks where they work best, and space to extend later. We plan the layout with you, then build the structure, floor, docks, roads, drains, fire system and compound wall as one job, so you are not coordinating several contractors.',
    faqs: [
      { q: 'Do you build warehouses in Savli?', a: 'Yes, in Savli GIDC and across Savli taluka.' },
      { q: 'Can you plan for future expansion?', a: 'Yes. We leave space and structural provision for the next bay.' },
      { q: 'Do you do the fire system too?', a: 'Yes, hydrants and sprinklers to your fire consultant’s design.' },
    ],
  },
  'savli/industrial-shed-construction': {
    title: 'Industrial Shed Construction in Savli GIDC | Jay Ambe',
    description: 'Steel and PEB industrial sheds in Savli GIDC near Vadodara: foundations, steel, roofing, crane beams, mezzanines and floors from one team.',
    h1: 'Industrial Shed Construction in Savli',
    intro: 'Many new units in Savli need large production sheds, sometimes with cranes or mezzanines. Those decisions change the steel, the columns and the foundations, so they need to be made before design, not after. We help you decide, then build the shed from foundation to roof with our own crew.',
    faqs: [
      { q: 'Do you build sheds with cranes in Savli?', a: 'Yes. Crane runway beams and foundations are designed in from the start.' },
      { q: 'PEB or conventional steel for my Savli shed?', a: 'It depends on span, size and use. Our PEB vs conventional guide explains the choice.' },
      { q: 'How quickly can you visit?', a: 'Savli is a short drive from our Nandesari office. Book a free site visit.' },
    ],
  },
  'savli/road-construction': {
    title: 'Road Construction in Savli for Factories | Jay Ambe',
    description: 'RCC internal roads, approach roads and truck yards for factories and warehouses in Savli GIDC and Savli taluka, with drains and crossings.',
    h1: 'Road Construction for Factories in Savli',
    intro: 'Savli units are spread out, and many plots need a proper approach road and internal roads before trucks can use them in every season. We build RCC approach roads, internal roads and yards in Savli, designed for loaded trucks and built with the drains that keep them working through the monsoon.',
    faqs: [
      { q: 'Do you build approach roads in Savli?', a: 'Yes, approach roads, internal plant roads and yards.' },
      { q: 'Will the road survive the monsoon?', a: 'When the base, levels and drains are right, yes. That is where we start.' },
      { q: 'Do you also build storm water drains?', a: 'Yes, drains and culverts are part of our civil works.' },
    ],
  },
  'savli/industrial-flooring': {
    title: 'Industrial Flooring Contractor in Savli | Jay Ambe',
    description: 'Industrial RCC floor slabs for factories, sheds and warehouses in Savli GIDC, built for forklifts, racking and machines, with proper joints.',
    h1: 'Industrial Flooring in Savli',
    intro: 'Production sheds and warehouses in Savli need floors that take machines, forklifts and racking without cracking or dusting. We build RCC floor slabs in Savli with compaction, base, reinforcement, joints and curing designed for your loads, and isolate machine foundations so vibration does not crack the floor.',
    faqs: [
      { q: 'Do you build industrial floors in Savli?', a: 'Yes, for new and existing factories, sheds and warehouses.' },
      { q: 'Can you build machine foundations in the same job?', a: 'Yes, isolated from the floor slab.' },
      { q: 'How do I get a price?', a: 'Book a free site visit; we quote after checking loads, area and ground.' },
    ],
  },
  // ---------- Makarpura ----------
  'makarpura/warehouse-construction': {
    title: 'Warehouse Construction in Makarpura GIDC | Jay Ambe',
    description: 'Warehouses and stores in Makarpura GIDC, Vadodara: new buildings on old plots, conversions and extensions, with floors, roofs and fire fighting.',
    h1: 'Warehouse Construction in Makarpura GIDC',
    intro: 'In Makarpura, a new warehouse usually means building on a plot that already has buildings, or converting an old shed into storage. Space is tight and access is narrow, so the sequence of work matters. We plan around your running unit and build the structure, floor, roof and fire system without stopping your business.',
    faqs: [
      { q: 'Can you convert an old shed into a warehouse?', a: 'Yes. We check the structure, then upgrade the floor, roof and fire system as needed.' },
      { q: 'Have you worked in Makarpura GIDC?', a: 'Yes, including for Pavan Gases.' },
      { q: 'Can you work while my unit runs?', a: 'Yes, with the work area separated and phased.' },
    ],
  },
  'makarpura/industrial-shed-construction': {
    title: 'Industrial Shed Construction in Makarpura GIDC | Jay Ambe',
    description: 'New, extended and rebuilt industrial sheds in Makarpura GIDC, Vadodara: steel or PEB, roofing, crane beams and floors, built around running units.',
    h1: 'Industrial Shed Construction in Makarpura GIDC',
    intro: 'Most shed work in Makarpura is extending or rebuilding: a new bay beside an old one, a taller shed for a crane, or a replacement for a structure that has aged. Matching new steel to old and working beside live production is routine for us. We build the shed and keep your unit running.',
    faqs: [
      { q: 'Can you extend my existing shed in Makarpura?', a: 'Yes, matching the new bay to the existing structure.' },
      { q: 'Can you rebuild an old shed?', a: 'Yes, in phases where possible, so production can continue.' },
      { q: 'Do you replace roof sheets?', a: 'Yes, including leak repair and corroded sheet replacement.' },
    ],
  },
  'makarpura/road-construction': {
    title: 'Road Construction in Makarpura GIDC | Jay Ambe',
    description: 'Rebuilding internal roads and yards in Makarpura GIDC, Vadodara: RCC roads, drains and crossings, phased so trucks and production keep moving.',
    h1: 'Road Construction in Makarpura GIDC',
    intro: 'Internal roads in older Makarpura units have often been patched for years. Rebuilding them properly means new base, new slab, joints and drains, while trucks still need to get in and out. We phase the work so your gate keeps working, and lay crossings for pipes and cables before the new concrete goes down.',
    faqs: [
      { q: 'Can you rebuild roads while my unit is running?', a: 'Yes, in phases so traffic keeps moving.' },
      { q: 'Why does my road keep breaking?', a: 'Usually weak base, standing water or a slab too thin for the traffic. We check all three.' },
      { q: 'Do you fix waterlogging too?', a: 'Yes, by correcting levels and adding drains.' },
    ],
  },
  'makarpura/industrial-flooring': {
    title: 'Industrial Floor Replacement in Makarpura GIDC',
    description: 'Industrial floor repair and replacement in Makarpura GIDC, Vadodara: new RCC slabs for factories and warehouses, phased around running production.',
    h1: 'Industrial Floor Replacement in Makarpura GIDC',
    intro: 'Old factory floors in Makarpura crack, sink and dust after years of forklifts and machines. Replacing a floor in a running unit needs planning: which area first, where machines move, and how long each section cures. We replace floors section by section, with proper base, joints and curing, so the new floor lasts.',
    faqs: [
      { q: 'Can you replace my factory floor in sections?', a: 'Yes, so production continues around the section being rebuilt.' },
      { q: 'Do you also build new floors?', a: 'Yes, for new sheds and warehouses in Makarpura and across Vadodara.' },
      { q: 'How long before we can use the new floor?', a: 'It depends on the slab and loads; curing time is planned into the schedule.' },
    ],
  },
  // ---------- Waghodia ----------
  'waghodia/warehouse-construction': {
    title: 'Warehouse Construction in Waghodia GIDC | Jay Ambe',
    description: 'Warehouses and stores in Waghodia GIDC, Vadodara: raw material and finished goods stores for chemical and pharma units, with floors, roads and fire fighting.',
    h1: 'Warehouse Construction in Waghodia GIDC',
    intro: 'In Waghodia, a warehouse is often a store for a chemical or pharmaceutical unit: raw materials, drums, packed goods and sometimes material that needs a proper fire system and drainage. We build the structure, floor, docks, roads and fire fighting together, so the store is ready to use and ready for inspection.',
    faqs: [
      { q: 'Do you build warehouses in Waghodia GIDC?', a: 'Yes, new warehouses and stores for units in Waghodia GIDC and Waghodia taluka.' },
      { q: 'Can you build stores for chemical or pharma material?', a: 'Yes, to your consultant’s design, including the fire system, floor and drainage the material needs.' },
      { q: 'Have you worked in Waghodia before?', a: 'Not inside Waghodia GIDC itself yet. We work for chemical plants across Vadodara, a short drive away.' },
    ],
  },
  'waghodia/industrial-shed-construction': {
    title: 'Industrial Shed Construction in Waghodia GIDC | Jay Ambe',
    description: 'Steel and PEB industrial sheds in Waghodia GIDC near Vadodara, for new units and expansions, from foundations and steel to roofing and floors.',
    h1: 'Industrial Shed Construction in Waghodia GIDC',
    intro: 'Waghodia has both new plots and established units adding capacity. A new production shed, an engineering workshop or an extension beside a running plant all start with the same decisions: span, height, crane and roofing. We help you make them, then build the shed from foundation to roof.',
    faqs: [
      { q: 'Do you build sheds in Waghodia GIDC?', a: 'Yes, steel and PEB sheds for new units and expansions.' },
      { q: 'Can you extend a shed beside a running plant?', a: 'Yes, with the work area separated and lifts planned under your permit system.' },
      { q: 'Do you do the floor and drainage too?', a: 'Yes, the floor slab, plinth and drains around the shed.' },
    ],
  },
  'waghodia/road-construction': {
    title: 'Road Construction in Waghodia GIDC | Jay Ambe',
    description: 'RCC internal roads, approach roads, yards and tanker areas for factories in Waghodia GIDC, Vadodara, built with drains and road crossings.',
    h1: 'Road Construction in Waghodia GIDC',
    intro: 'Chemical and pharma units in Waghodia move tankers, drums and heavy trucks through their internal roads every day. In chemical areas, roads also have to resist oil and solvent spills. We build RCC internal roads, approach roads and yards designed for that traffic, with drains and pipe crossings laid before the concrete.',
    faqs: [
      { q: 'Do you build roads inside Waghodia units?', a: 'Yes, internal roads, yards and approach roads, including inside running plants.' },
      { q: 'Why RCC for a chemical unit?', a: 'Oils and solvents soften bitumen and heavy tankers rut it. RCC usually lasts longer.' },
      { q: 'Do you build drains with the road?', a: 'Yes, side drains and culverts are built at the same time.' },
    ],
  },
  'waghodia/industrial-flooring': {
    title: 'Industrial Flooring in Waghodia GIDC | Jay Ambe',
    description: 'Industrial RCC floor slabs for factories, stores and process areas in Waghodia GIDC, Vadodara, with slopes, drains and acid-resistant lining where needed.',
    h1: 'Industrial Flooring in Waghodia GIDC',
    intro: 'Floors in Waghodia units range from warehouse slabs for forklifts to process-area floors that must slope to drains and resist chemical spills. We build RCC floor slabs with the base, joints and slopes your use needs, and add acid-resistant lining where the design calls for it.',
    faqs: [
      { q: 'Do you build floors in Waghodia GIDC?', a: 'Yes, for warehouses, sheds and process areas.' },
      { q: 'Do you do acid-resistant floors?', a: 'Yes, acid-resistant lining for floors, drains and pits where the design calls for it.' },
      { q: 'Can you replace a floor while the unit runs?', a: 'Yes, in sections, so production continues around the work.' },
    ],
  },
};

// Three local considerations per page, so each town page says something its siblings don't
// (written from the town facts above; no invented clients, distances or rules).
const POINTS: Record<string, { h: string; p: string }[]> = {
  'karjan/warehouse-construction': [
    { h: 'Highway trucks from day one', p: 'A warehouse near NH48 receives full-size trailers. Size the yard and turning circle for them before fixing the building footprint.' },
    { h: 'Two markets, one store', p: 'Stock moving both to Vadodara and to the Bharuch belt means docks on more than one side can pay off. Decide this at layout stage.' },
    { h: 'Secure the plot early', p: 'Open land along the highway is easy to enter. A precast compound wall from our plant can go up before the building starts.' },
  ],
  'karjan/industrial-shed-construction': [
    { h: 'Workshops grow', p: 'Fabrication and processing units in Karjan often add bays later. Design one gable end to be extended.' },
    { h: 'Crane decision first', p: 'If a crane may come in a few years, size columns and foundations for it now; retrofitting costs far more.' },
    { h: 'Heat and light', p: 'Ridge ventilators and skylights keep a working shed usable through Gujarat summers without heavy power use.' },
  ],
  'karjan/road-construction': [
    { h: 'The approach road matters most', p: 'The stretch from the highway to your gate takes every truck. It deserves the thickest slab and the best base.' },
    { h: 'Turning areas crack first', p: 'Where trucks turn and stand, slabs carry the highest stress. Joints and thickness there need extra care.' },
    { h: 'Water from the highway side', p: 'Plots beside a raised highway can receive run-off. Check levels and plan side drains before the road is cast.' },
  ],
  'karjan/industrial-flooring': [
    { h: 'Storage floors take point loads', p: 'Racking legs concentrate load on small areas. The floor must be designed for leg loads, not just average weight.' },
    { h: 'Old sheds, new use', p: 'When an older Karjan shed becomes a store, its floor is often too thin. Test it before loading racking.' },
    { h: 'Dock edges wear fast', p: 'Forklifts cross the dock edge all day. Edge protection and proper joints there prevent early damage.' },
  ],
  'por/warehouse-construction': [
    { h: 'Close to the city, close to NH48', p: 'Por suits distribution into Vadodara. Fast truck turnaround matters more than maximum floor area.' },
    { h: 'Plan the dock count', p: 'Count trucks per day and peak hours, then plan docks and yard to match, so trucks never queue on the estate road.' },
    { h: 'Leave room to grow', p: 'Place the first building so a second one can follow on the same plot without blocking truck movement.' },
  ],
  'por/industrial-shed-construction': [
    { h: 'Mixed estate, mixed sheds', p: 'Por–Ramangamdi has workshops, production halls and stores. Start from what will happen inside, then fix span and height.' },
    { h: 'Compare steel, not rates', p: 'Ask every bidder for the steel weight behind their rate per sq ft; it is the biggest hidden difference.' },
    { h: 'Floor and drains with the shed', p: 'Build the floor slab, plinth and drains in the same job so levels match and nothing is broken later.' },
  ],
  'por/road-construction': [
    { h: 'Expressway-size trucks', p: 'Units near the expressway receive large vehicles. Design internal roads for the heaviest truck that will enter.' },
    { h: 'Gate and yard first', p: 'The gate area and yard carry the most traffic. Build them strongest, then the lighter internal roads.' },
    { h: 'Crossings before concrete', p: 'Lay sleeves for future pipes and cables before casting, so the new road is never broken for a cable.' },
  ],
  'por/industrial-flooring': [
    { h: 'Workshop and store floors differ', p: 'A machine workshop needs isolated machine bases; a store needs racking loads. Do not specify one floor for both.' },
    { h: 'Compaction under the slab', p: 'Most floor cracks start below the concrete. Filled plots need compaction in layers before the slab.' },
    { h: 'Phase work in running units', p: 'Floors can be replaced bay by bay so a running unit keeps working around the section being cast.' },
  ],
  'dahej/warehouse-construction': [
    { h: 'Stores inside chemical plants', p: 'Raw material and drum stores in Dahej often hold hazardous goods. The fire system, kerbs and drainage follow the material.' },
    { h: 'Coastal corrosion', p: 'Near the coast, roof sheets, fasteners and steel need coatings chosen for salt air as well as chemical fumes.' },
    { h: 'Mobilising from Vadodara', p: 'We plan crew, material and equipment movement from Vadodara before work starts, and report daily from site.' },
  ],
  'dahej/industrial-shed-construction': [
    { h: 'Paint system is not an extra', p: 'In Dahej, surface preparation and the paint system decide how long the steel lasts. Specify them in the quote.' },
    { h: 'Wind on open coastal sites', p: 'Large open sites near the coast see strong winds. Roofing fixings and bracing must follow the design for wind load.' },
    { h: 'Permits shape the schedule', p: 'Inside running plants, hot-work and height permits set the daily work pattern. We plan the sequence around them.' },
  ],
  'dahej/road-construction': [
    { h: 'Tanker traffic', p: 'Plant roads in Dahej carry loaded tankers. Slab thickness and base are designed for them, not for cars.' },
    { h: 'Spill areas', p: 'Loading bays and tanker areas need concrete that resists oil and chemicals, with kerbs and drains to contain spills.' },
    { h: 'Monsoon drainage on flat ground', p: 'Flat coastal plots drain slowly. Levels, camber and side drains must move water off the road quickly.' },
  ],
  'dahej/industrial-flooring': [
    { h: 'Slopes to drains', p: 'Process-area floors slope to drains and pits so spills never stand. Slopes are planned with the slab, not added later.' },
    { h: 'Lining where chemicals reach', p: 'Where acids or solvents reach the floor, a lining or coating to the consultant’s specification protects the concrete.' },
    { h: 'Bunds around stores', p: 'Stores for liquids often need kerbs or bunds to contain leaks. They are cast with the floor.' },
  ],
  'manjusar/warehouse-construction': [
    { h: 'Empty plot, best moment', p: 'On a new Manjusar plot, layout decisions are free. Fix truck flow, docks and expansion space before anything is built.' },
    { h: 'Wall first, then building', p: 'A precast compound wall secures the plot and material on site from the first week.' },
    { h: 'Fire system early', p: 'Underground fire mains are cheapest before roads and floors. Plan them with the building, not after it.' },
  ],
  'manjusar/industrial-shed-construction': [
    { h: 'Build the whole site together', p: 'Shed, floor, roads, drains and fire system planned together cost less than adding each one later.' },
    { h: 'Size for the second phase', p: 'Many new units expand within a few years. Leave space and a designed extension end for the next bays.' },
    { h: 'Close to our base', p: 'Manjusar is near our Nandesari office, which keeps supervision and follow-up visits easy.' },
  ],
  'manjusar/road-construction': [
    { h: 'Levels before roads', p: 'New plots are often filled. Set final levels and drain routes first, then build the roads to them.' },
    { h: 'Finish after heavy work', p: 'Construction traffic damages new roads. The final wearing slab is usually cast after heavy construction is over.' },
    { h: 'Future service crossings', p: 'Lay sleeves for pipes and cables you will add later, so roads are never cut open.' },
  ],
  'manjusar/industrial-flooring': [
    { h: 'Filled ground needs care', p: 'Plots raised with fill must be compacted in layers, or the floor will settle and crack.' },
    { h: 'Racking now or later', p: 'If racking may come later, design the floor for it now. Strengthening a floor afterwards is costly.' },
    { h: 'Machine bases isolated', p: 'Machine foundations are separated from the floor slab so vibration does not crack it.' },
  ],
  'savli/warehouse-construction': [
    { h: 'Space to do it right', p: 'Savli plots usually have room for a full truck yard. Use it: queues on the estate road cost time every day.' },
    { h: 'Clear height for racking', p: 'Decide racking height first; clear height follows. Adding height later is almost impossible.' },
    { h: 'One contract for all trades', p: 'Structure, floor, docks, roads, fire system and wall from one team avoids gaps between contractors.' },
  ],
  'savli/industrial-shed-construction': [
    { h: 'Large production sheds', p: 'Bigger spans and taller eaves change the steel weight sharply. Make those choices with the process layout in hand.' },
    { h: 'Cranes and mezzanines', p: 'A crane or mezzanine affects columns and foundations. Plan it before design, even if it comes later.' },
    { h: 'PEB or conventional', p: 'Large regular sheds often suit PEB; irregular ones suit conventional steel. We help you decide on site.' },
  ],
  'savli/road-construction': [
    { h: 'Long approach roads', p: 'Spread-out plots can need long approach roads. Their base and drainage decide whether they survive the monsoon.' },
    { h: 'All-weather access', p: 'A road that floods stops deliveries. Camber and side drains keep trucks moving in heavy rain.' },
    { h: 'Yard and road together', p: 'Truck yards and roads cast in one programme keep levels matched and joints continuous.' },
  ],
  'savli/industrial-flooring': [
    { h: 'Heavy machines', p: 'Production halls with heavy machines need isolated foundations and a slab designed for the remaining loads.' },
    { h: 'Forklift traffic lanes', p: 'Main forklift routes take the most wear. Joint layout should avoid placing joints across them where possible.' },
    { h: 'Curing in the schedule', p: 'Floors need curing time before loading. Build it into the programme instead of rushing machines in.' },
  ],
  'makarpura/warehouse-construction': [
    { h: 'Tight plots', p: 'Makarpura plots are mostly built up. Crane positions, material storage and truck access are planned before work starts.' },
    { h: 'Converting old sheds', p: 'Turning an old shed into a store usually means a new floor and roof, and checking the old frame.' },
    { h: 'Work around the business', p: 'We separate and phase work areas so the unit keeps trading while the store is built.' },
  ],
  'makarpura/industrial-shed-construction': [
    { h: 'Matching old steel', p: 'A new bay beside an old shed must line up with its columns, levels and roof. We survey the existing frame first.' },
    { h: 'Rebuild in phases', p: 'Ageing sheds can often be replaced bay by bay, keeping production running in the rest.' },
    { h: 'Roof sheets near the end of life', p: 'Corroded sheets and fasteners are common in older estates. Replacement is planned before the monsoon.' },
  ],
  'makarpura/road-construction': [
    { h: 'Patched roads', p: 'Years of patching hide a weak base. Rebuilding properly means new base, new slab and joints, not another patch.' },
    { h: 'Keep the gate open', p: 'Road work is phased so trucks still enter and leave every day.' },
    { h: 'Waterlogging', p: 'Low spots in older units collect water. Correcting levels and adding drains fixes the cause.' },
  ],
  'makarpura/industrial-flooring': [
    { h: 'Section by section', p: 'Old floors are replaced in sections so production continues around each one.' },
    { h: 'Find why it failed', p: 'Before replacing, we check the cause: weak base, missing joints or overload, so the new floor does not fail the same way.' },
    { h: 'Machines and pits', p: 'Machine bases and pits in older units are isolated from the new slab during replacement.' },
  ],
  'waghodia/warehouse-construction': [
    { h: 'Material decides the store', p: 'Chemical or pharma stores need the fire system, floor and drainage their material calls for. Start from the material list.' },
    { h: 'Ready for inspection', p: 'Plan kerbs, drainage, fire points and access so the store is ready when inspectors visit.' },
    { h: 'New plots and old units', p: 'Waghodia has both. A store on a new plot is planned with the layout; one in a running unit is phased around it.' },
  ],
  'waghodia/industrial-shed-construction': [
    { h: 'Beside running plants', p: 'Extensions next to live units need lift plans and permits. We plan the sequence with your operations team.' },
    { h: 'Corrosive atmospheres', p: 'Near chemical processes, steel and roof sheets need coatings suited to the fumes.' },
    { h: 'Engineering workshops', p: 'Workshops often need cranes and wide doors. Decide both before the frame is designed.' },
  ],
  'waghodia/road-construction': [
    { h: 'Drums, tankers, forklifts', p: 'Roads in chemical and pharma units take mixed traffic. Design for the heaviest vehicle and the spill risk.' },
    { h: 'Resist spills', p: 'RCC roads resist oils and solvents better than bitumen in chemical areas.' },
    { h: 'Drains alongside', p: 'Side drains and culverts are built with the road so water and spills have a planned route.' },
  ],
  'waghodia/industrial-flooring': [
    { h: 'Process floors', p: 'Process areas need slopes to drains and, where chemicals reach, acid-resistant lining.' },
    { h: 'Clean areas', p: 'Pharma areas may need finishes your consultant specifies. We build the slab to suit them.' },
    { h: 'Store floors', p: 'Warehouse and store floors are designed for forklifts and racking with proper joints.' },
  ],
};
for (const [k, v] of Object.entries(POINTS)) if (local[k]) local[k].points = v;
