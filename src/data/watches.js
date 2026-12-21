export const HERO_MEDIA = {
  image: '/images/hero-watch.jpg',
  alt: 'LUXURY WATCH flagship 18K champagne gold mechanical timepiece in chiaroscuro black studio lighting',
};

export const ABOUT_MEDIA = {
  watchmaker: '/images/about-watchmaker.jpg',
  gears: '/images/detail-dial-macro.jpg',
  movement: '/images/detail-wrist-editorial.jpg',
  wrist: '/images/detail-wrist-editorial.jpg',
};

export const WATCH_CATEGORIES = [
  'All',
  'Classic Gold',
  'Chronograph',
  'Stealth Edition',
  'Rose Gold',
  'Royal Blue',
  'Automatic',
];

export const WATCHES = [
  {
    id: 1,
    slug: 'sovereign-classic-gold',
    reference: 'LW-1894-YG',
    name: 'Classic Gold Watch',
    modelTitle: 'Sovereign 18K Classic Gold',
    category: 'Classic Gold',
    badge: 'Heritage Icon',
    price: 38500,
    priceFormatted: '$38,500',
    availability: 'Available by Allocation',
    shortDescription:
      'Ultra-slim 18K champagne gold case with an obsidian onyx dial, faceted baton markers, and small seconds.',
    fullDescription:
      'Conceived as the purest expression of Geneva dress watchmaking, the Sovereign Classic Gold pairs a stepped 18K champagne gold case with a mirror-deep black onyx dial. Each hand-chamfered dauphine hand glides across applied indices powered by an ultra-thin in-house caliber finished entirely by hand.',
    image: '/images/watch-classic-gold.jpg',
    gallery: [
      { src: '/images/watch-classic-gold.jpg', label: 'Studio View' },
      { src: '/images/detail-dial-macro.jpg', label: 'Dial Macro' },
      { src: '/images/detail-wrist-editorial.jpg', label: 'On Wrist' },
      { src: '/images/about-watchmaker.jpg', label: 'Atelier' },
    ],
    specifications: [
      { key: 'Reference', val: 'LW-1894-YG' },
      { key: 'Case Diameter', val: '39.5 mm' },
      { key: 'Case Thickness', val: '7.4 mm' },
      { key: 'Case Material', val: '18K Champagne Yellow Gold' },
      { key: 'Dial', val: 'Hand-Lacquered Black Onyx' },
      { key: 'Crystal', val: 'Domed Anti-Reflective Sapphire' },
      { key: 'Strap', val: 'Hand-Stitched Espresso Alligator' },
      { key: 'Water Resistance', val: '50 m / 5 ATM' },
    ],
    materialDetail:
      'Milled from a solid billet of ethically sourced 18K champagne gold and subjected to 14 hours of satin brushing and diamond-paste mirror beveling along the lugs and stepped bezel.',
    movementDetail:
      'Caliber LW-01 Manufacture manual-wind ultra-thin movement oscillating at 21,600 vph with 31 jewels, Geneva stripes, free-sprung balance wheel, and a 72-hour twin-barrel power reserve.',
    features: [
      'COSC & Geneva Seal Certified Chronometer',
      '18K Solid Gold Tang Buckle with Engraved Crest',
      'Exhibition Sapphire Caseback',
      'Small Seconds Subdial at 6 O’Clock',
      'Individually Numbered Collector Edition',
    ],
  },
  {
    id: 2,
    slug: 'chrono-master-silver',
    reference: 'LW-2040-SS',
    name: 'Silver Chronograph',
    modelTitle: 'Chrono Master Platinum Silver',
    category: 'Chronograph',
    badge: 'Flagship Caliber',
    price: 29800,
    priceFormatted: '$29,800',
    availability: 'Limited Boutique Stock',
    shortDescription:
      'Brushed platinum-silver steel case with integrated bracelet, slate sunburst dial, and column-wheel chronograph.',
    fullDescription:
      'Engineered for split-second authority without sacrificing aristocratic poise, the Silver Chronograph unites a razor-sharp integrated steel bracelet with three recessed chronograph counters. Column-wheel actuation delivers a crisp, unmistakable tactile pulse at the push of a finely knurled crown pusher.',
    image: '/images/watch-silver-chronograph.jpg',
    gallery: [
      { src: '/images/watch-silver-chronograph.jpg', label: 'Studio View' },
      { src: '/images/detail-dial-macro.jpg', label: 'Dial Macro' },
      { src: '/images/hero-watch.jpg', label: 'Chronograph' },
      { src: '/images/about-watchmaker.jpg', label: 'Atelier' },
    ],
    specifications: [
      { key: 'Reference', val: 'LW-2040-SS' },
      { key: 'Case Diameter', val: '41.0 mm' },
      { key: 'Case Thickness', val: '11.2 mm' },
      { key: 'Case Material', val: '904L Brushed Steel & Platinum Bezel' },
      { key: 'Dial', val: 'Silver-Slate Sunburst Tri-Compax' },
      { key: 'Crystal', val: 'Box Sapphire, Dual AR Coating' },
      { key: 'Bracelet', val: 'Integrated Multi-Link Steel' },
      { key: 'Water Resistance', val: '100 m / 10 ATM' },
    ],
    materialDetail:
      'Sculpted in corrosion-resistant 904L stainless steel contrasted by a satin-turned platinum chamfered bezel. Each bracelet link is individually beveled by hand for seamless light roll.',
    movementDetail:
      'Caliber LW-CH4 integrated column-wheel chronograph with vertical clutch, operating at 28,800 vph with zero-jump central chronograph sweep and 68-hour power reserve.',
    features: [
      'Column-Wheel & Vertical Clutch Chronograph',
      'Super-LumiNova Faceted Hands & Indices',
      'Screw-Down Knurled Crown & Pushers',
      'Micro-Adjustable Folding Clasp',
      'Anti-Magnetic Silicon Balance Spring',
    ],
  },
  {
    id: 3,
    slug: 'nocturne-black-edition',
    reference: 'LW-3008-DLC',
    name: 'Black Edition',
    modelTitle: 'Nocturne DLC Black Edition',
    category: 'Stealth Edition',
    badge: 'Limited · 150 pcs',
    price: 34200,
    priceFormatted: '$34,200',
    availability: 'Private Client Waitlist',
    shortDescription:
      'Architectural matte DLC titanium and polished ceramic case accented by razor-thin champagne gold hands.',
    fullDescription:
      'Shadow meets precision in the Nocturne Black Edition. Crafted in featherweight Grade 5 titanium coated in diamond-like carbon and crowned by a mirror-polished black ceramic bezel, its deep guilloché dial catches faint champagne gold reflections from its solid gold hands and applied markers.',
    image: '/images/watch-black-edition.jpg',
    gallery: [
      { src: '/images/watch-black-edition.jpg', label: 'Studio View' },
      { src: '/images/detail-dial-macro.jpg', label: 'Dial Macro' },
      { src: '/images/watch-automatic.jpg', label: 'Caliber' },
      { src: '/images/about-watchmaker.jpg', label: 'Atelier' },
    ],
    specifications: [
      { key: 'Reference', val: 'LW-3008-DLC' },
      { key: 'Case Diameter', val: '40.5 mm' },
      { key: 'Case Thickness', val: '9.8 mm' },
      { key: 'Case Material', val: 'Grade 5 DLC Titanium & Ceramic' },
      { key: 'Dial', val: 'Obsidian Hand-Turned Guilloché' },
      { key: 'Crystal', val: 'Smoked Sapphire Exhibition Front/Back' },
      { key: 'Strap', val: 'Textured FKM Rubber-Calfskin Hybrid' },
      { key: 'Water Resistance', val: '100 m / 10 ATM' },
    ],
    materialDetail:
      'Micro-blasted Grade 5 titanium hardened to 3,200 Vickers via black diamond-like carbon vapor deposition, paired with a scratch-proof zirconium oxide ceramic bezel.',
    movementDetail:
      'Caliber LW-09 automatic darkened-ruthenium movement featuring an 18K champagne gold skeletonized rotor visible through the tinted sapphire exhibition caseback.',
    features: [
      'Strictly Limited to 150 Numbered Pieces',
      'Featherweight Stealth Architecture (72 g)',
      '18K Champagne Gold Hands & Baton Indices',
      '70-Hour Twin-Barrel Reserve',
      'Blackened Titanium Deployant Clasp',
    ],
  },
  {
    id: 4,
    slug: 'aurelia-rose-gold',
    reference: 'LW-1968-RG',
    name: 'Rose Gold Collection',
    modelTitle: 'Aurelia 18K Rose Gold Moonphase',
    category: 'Rose Gold',
    badge: 'Collector Favorite',
    price: 44900,
    priceFormatted: '$44,900',
    availability: 'Available by Appointment',
    shortDescription:
      'Warm 18K rose gold dress watch featuring a smoked chocolate dial and solid gold astronomical moonphase.',
    fullDescription:
      'An intimate tribute to nocturnal elegance, the Aurelia Rose Gold glows with a rich proprietary copper-gold alloy developed exclusively in our Geneva foundry. Above the 6 o’clock marker, a solid gold moon drifts across a star-flecked midnight enamel sky accurate to one full day every 122 years.',
    image: '/images/watch-rose-gold.jpg',
    gallery: [
      { src: '/images/watch-rose-gold.jpg', label: 'Studio View' },
      { src: '/images/detail-wrist-editorial.jpg', label: 'On Wrist' },
      { src: '/images/detail-dial-macro.jpg', label: 'Dial Macro' },
      { src: '/images/about-watchmaker.jpg', label: 'Atelier' },
    ],
    specifications: [
      { key: 'Reference', val: 'LW-1968-RG' },
      { key: 'Case Diameter', val: '39.0 mm' },
      { key: 'Case Thickness', val: '8.9 mm' },
      { key: 'Case Material', val: '18K Proprietary Rose Gold' },
      { key: 'Dial', val: 'Smoked Chocolate-Obsidian Sunburst' },
      { key: 'Crystal', val: 'High-Dome Sapphire Crystal' },
      { key: 'Strap', val: 'Hand-Stitched Mahogany Alligator' },
      { key: 'Water Resistance', val: '30 m / 3 ATM' },
    ],
    materialDetail:
      'Forged with a signature warm palladium-copper balance that prevents tarnishing for centuries, keeping the rose hue timelessly luminous under candlelight and daylight alike.',
    movementDetail:
      'Caliber LW-MP2 automatic movement incorporating a precision astronomical moonphase module, 22K rose gold micro-rotor, and 60 hours of uninterrupted precision.',
    features: [
      'Astronomical Moonphase (122-Year Accuracy)',
      'Solid 22K Rose Gold Micro-Rotor',
      'Hand-Enamelled Midnight Sky Disc',
      'Hand-Beveled Bridges with Heat-Blued Screws',
      'Bespoke Collector Presentation Chest',
    ],
  },
  {
    id: 5,
    slug: 'celestial-royal-blue',
    reference: 'LW-2215-BL',
    name: 'Royal Blue Edition',
    modelTitle: 'Celestial Royal Blue Edition',
    category: 'Royal Blue',
    badge: 'Signature Blue',
    price: 36400,
    priceFormatted: '$36,400',
    availability: 'Available in Select Salons',
    shortDescription:
      'Deep sapphire royal blue sunburst dial framed by a sculpted white-gold bezel and satin steel bracelet.',
    fullDescription:
      'Capturing the electric depth of twilight over Lake Geneva, the Royal Blue Edition radiates rich oceanic blues from a hand-finished galvanic dial. Its faceted white-gold bezel and seamlessly articulated steel bracelet balance commanding presence with effortless daily versatility.',
    image: '/images/watch-royal-blue.jpg',
    gallery: [
      { src: '/images/watch-royal-blue.jpg', label: 'Studio View' },
      { src: '/images/detail-dial-macro.jpg', label: 'Dial Macro' },
      { src: '/images/detail-wrist-editorial.jpg', label: 'On Wrist' },
      { src: '/images/about-watchmaker.jpg', label: 'Atelier' },
    ],
    specifications: [
      { key: 'Reference', val: 'LW-2215-BL' },
      { key: 'Case Diameter', val: '40.0 mm' },
      { key: 'Case Thickness', val: '9.2 mm' },
      { key: 'Case Material', val: '904L Steel & 18K White Gold Bezel' },
      { key: 'Dial', val: 'Royal Sapphire Blue Sunburst' },
      { key: 'Crystal', val: 'Anti-Reflective Sapphire Crystal' },
      { key: 'Bracelet', val: 'Satin-Brushed Integrated Steel' },
      { key: 'Water Resistance', val: '100 m / 10 ATM' },
    ],
    materialDetail:
      'Twelve layers of translucent sapphire lacquer seal the hand-brushed cobalt dial base, framed by an 18K white gold sculpted bezel finished to optical brilliance.',
    movementDetail:
      'Caliber LW-32 self-winding manufacture caliber regulated in six positions to -1/+2 seconds per day with a tungsten-edged 22K gold oscillating weight.',
    features: [
      '18K White Gold Sculpted Bezel',
      'Instantaneous Date Jump Mechanism',
      '100 m Water-Resistant Screw-Down Case',
      'Superlative Precision (-1/+2 sec/day)',
      'Quick-Release Bracelet Adjustment System',
    ],
  },
  {
    id: 6,
    slug: 'heritage-open-heart-automatic',
    reference: 'LW-8800-AU',
    name: 'Premium Automatic Watch',
    modelTitle: 'Heritage Open-Heart Automatic',
    category: 'Automatic',
    badge: 'Haute Complication',
    price: 58000,
    priceFormatted: '$58,000',
    availability: 'By Private Allocation Only',
    shortDescription:
      'Open-heart mechanical masterpiece revealing gleaming champagne gold gears, ruby jewels, and beveled bridges.',
    fullDescription:
      'Designed for connoisseurs who wish to witness time breathe upon the wrist, the Heritage Open-Heart Automatic unveils the beating golden heart of our finest caliber. Over 340 hand-finished components converge beneath domed sapphire crystal, combining architectural transparency with heirloom endurance.',
    image: '/images/watch-automatic.jpg',
    gallery: [
      { src: '/images/watch-automatic.jpg', label: 'Studio View' },
      { src: '/images/about-watchmaker.jpg', label: 'Caliber Craft' },
      { src: '/images/detail-dial-macro.jpg', label: 'Dial Macro' },
      { src: '/images/detail-wrist-editorial.jpg', label: 'On Wrist' },
    ],
    specifications: [
      { key: 'Reference', val: 'LW-8800-AU' },
      { key: 'Case Diameter', val: '41.5 mm' },
      { key: 'Case Thickness', val: '10.6 mm' },
      { key: 'Case Material', val: '950 Platinum & 18K Gold Rim' },
      { key: 'Dial', val: 'Anthracite Open-Heart Architecture' },
      { key: 'Crystal', val: 'Double-Domed Sapphire Front & Back' },
      { key: 'Strap', val: 'Hand-Sewn Matte Black Alligator' },
      { key: 'Water Resistance', val: '50 m / 5 ATM' },
    ],
    materialDetail:
      'Forged in noble 950 platinum paired with warm 18K champagne gold bezel accents. Every visible internal edge undergoes traditional gentian-wood black polishing.',
    movementDetail:
      'Caliber LW-OH8 manufacture automatic movement with 346 components, 38 ruby jewels, free-sprung balance wheel, Breguet overcoil hairspring, and 80-hour reserve.',
    features: [
      'Open-Heart Escapement & Exposed Gear Train',
      '346 Hand-Finished Internal Components',
      '80-Hour Extended Power Reserve',
      '950 Platinum Case with Gold Accents',
      'Signed Master Watchmaker Certificate',
    ],
  },
];

export const BRAND_PILLARS = [
  {
    index: '01',
    title: 'Precision',
    description:
      'Every caliber is tested in six positions across 30 days of thermal and gravitational trials to achieve -1/+2 seconds daily tolerance.',
  },
  {
    index: '02',
    title: 'Craftsmanship',
    description:
      'Over 280 manual finishing operations — anglage, black polishing, and hand-turned guilloché — touch surfaces even hidden beneath the dial.',
  },
  {
    index: '03',
    title: 'Timeless Design',
    description:
      'Restrained architectural proportions inspired by 1950s Geneva dress pieces ensure every creation feels equally arresting a century from now.',
  },
  {
    index: '04',
    title: 'Premium Quality',
    description:
      'Only ethically refined 18K golds, 950 platinum, sapphire crystal, and hand-stitched full-grain leather enter our ateliers.',
  },
];

export const HERITAGE_TIMELINE = [
  {
    year: '1894',
    title: 'Founding Atelier in Geneva',
    description:
      'Master horologist Henri Laurent established the first workshop along Rue du Rhône, dedicating every bench exclusively to pocket chronometers.',
  },
  {
    year: '1938',
    title: 'The First Ultra-Thin Caliber',
    description:
      'Our atelier unveiled the historic LW-01 manual-wind caliber, measuring just 2.8 mm in height without sacrificing shock resilience.',
  },
  {
    year: '1976',
    title: 'Proprietary Gold Foundry',
    description:
      'Establishing an independent metallurgical studio allowed LUXURY WATCH to formulate its signature champagne and rose gold alloys.',
  },
  {
    year: '2026',
    title: 'Modern Haute Horlogerie',
    description:
      'Today, fewer than 1,800 numbered mechanical timepieces depart our workshops each year — built for collectors who treasure permanence.',
  },
];
