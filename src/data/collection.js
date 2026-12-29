/* ==========================================================================
   LUXURY WATCH — Dark Horology Collection & Editorial Data
   Note: Zero invented founding years, founder names, or historical dates.
   ========================================================================== */

export const BRAND = {
  name: 'LUXURY WATCH',
  concept: 'DARK HOROLOGY — THE ART OF TIME',
  email: 'concierge@luxurywatch.com',
  phone: '+41 00 000 00 00',
  footerLine: 'LUXURY WATCH – EVERY SECOND TELLS A STORY.',
};

export const HERO_ASSET = {
  image: '/images/hero-watch.jpg',
  alt: 'Brushed champagne gold chronograph wristwatch with obsidian dial and black alligator strap lit by a dramatic spotlight',
};

export const LEGACY_ASSET = {
  image: '/images/legacy-gold-glow.jpg',
  alt: 'Close-up silhouette of a champagne gold luxury wristwatch with a subtle warm gold glow emerging from darkness',
};

export const STORY_ASSETS = {
  primary: '/images/detail-wrist-editorial.jpg',
  primaryAlt: 'Champagne gold dress watch worn on the wrist against tailored dark charcoal wool',
  secondary: '/images/watch-rose-gold.jpg',
  secondaryAlt: 'Warm metallic moonphase wristwatch on hand-stitched dark leather strap',
};

export const SIGNATURE_COLLECTION = [
  {
    id: 'the-royal',
    roman: 'I',
    ref: 'REF. LW-01',
    name: 'THE ROYAL',
    category: 'Architectural Integrated Edition',
    tagline: 'Sculpted geometry framed in radiant midnight blue.',
    shortDescription:
      'Defined by a finely fluted bezel and seamlessly integrated satin-brushed bracelet, The Royal captures commanding presence with restrained equilibrium.',
    longDescription:
      'Engineered to move effortlessly between evening silence and architectural light, The Royal unites taut faceted planes with a deep sunburst dial. Every bevel is hand-finished to reveal crisp transitions between mirror sheen and linear satin texture.',
    price: 'Price Upon Request',
    image: '/images/watch-royal-blue.jpg',
    alt: 'THE ROYAL — fluted-bezel luxury watch with midnight blue dial and integrated brushed bracelet',
    layout: 'standard',
    specs: [
      { label: 'Case Architecture', value: 'Brushed Steel · Fluted Bezel' },
      { label: 'Dial Finish', value: 'Deep Midnight Sunburst' },
      { label: 'Bracelet', value: 'Integrated Multi-Link Satin' },
      { label: 'Crystal', value: 'Domed Anti-Reflective Sapphire' },
      { label: 'Movement', value: 'Self-Winding Mechanical Calibre' },
      { label: 'Water Resistance', value: '50 Meters' },
    ],
  },
  {
    id: 'the-classic',
    roman: 'II',
    ref: 'REF. LW-02',
    name: 'THE CLASSIC',
    category: 'Dress Watch Monograph',
    tagline: 'Purity reduced to proportion, shadow, and gold.',
    shortDescription:
      'A whisper-thin golden silhouette anchored by a deep obsidian lacquer dial, baton indices, and a recessed small-seconds sub-dial.',
    longDescription:
      'Conceived as an enduring study in formal restraint, The Classic pairs warm champagne gold surfaces with a hand-polished onyx dial. Supple dark alligator leather contours the wrist, allowing the purity of the hands to hold uninterrupted focus.',
    price: 'Price Upon Request',
    image: '/images/watch-classic-gold.jpg',
    alt: 'THE CLASSIC — champagne gold dress watch with black lacquer dial, small seconds, and dark leather strap',
    layout: 'reverse',
    specs: [
      { label: 'Case Architecture', value: 'Champagne Gold · Ultra-Slim Profile' },
      { label: 'Dial Finish', value: 'Obsidian Lacquer · Small Seconds' },
      { label: 'Strap', value: 'Hand-Stitched Dark Alligator' },
      { label: 'Hands', value: 'Faceted Dauphine in Gold Tone' },
      { label: 'Movement', value: 'Precision Mechanical Hand-Wound' },
      { label: 'Buckle', value: 'Satin-Brushed Pin Buckle' },
    ],
  },
  {
    id: 'the-sovereign',
    roman: 'III',
    ref: 'REF. LW-03',
    name: 'THE SOVEREIGN',
    category: 'Exposed Escapement Complication',
    tagline: 'The heartbeat of time, framed without disguise.',
    shortDescription:
      'An architectural anthracite dial opens at six o’clock to reveal a rotating mechanical escapement accented by a brushed champagne gold bezel.',
    longDescription:
      'The Sovereign celebrates mechanical transparency. Beneath its curved sapphire glass, every oscillation of the balance wheel becomes quiet theatre — framed by warm champagne metallic indices, crisp contrast lugs, and deeply grained black leather.',
    price: 'Price Upon Request',
    image: '/images/watch-automatic.jpg',
    alt: 'THE SOVEREIGN — slate dial luxury timepiece with exposed tourbillon escapement and champagne gold bezel',
    layout: 'standard',
    specs: [
      { label: 'Case Architecture', value: 'Dual-Tone Polished Steel & Gold Bezel' },
      { label: 'Dial Finish', value: 'Vertical Brushed Anthracite' },
      { label: 'Complication', value: 'Openworked Rotating Escapement' },
      { label: 'Strap', value: 'Matte Black Alligator Leather' },
      { label: 'Crystal', value: 'Box-Profile Sapphire Glass' },
      { label: 'Display Back', value: 'Full Exhibition Caseback' },
    ],
  },
  {
    id: 'the-noir',
    roman: 'IV',
    ref: 'REF. LW-04',
    name: 'THE NOIR',
    category: 'Monolithic Dark Edition',
    tagline: 'Obsidian depth pierced only by warm champagne light.',
    shortDescription:
      'Stealthy darkened surfaces meet a richly textured guilloché dial, punctuated by luminous champagne gold baton markers and matte leather.',
    longDescription:
      'Stripped of reflection and excess, The Noir embraces darkness as a sculptural medium. Its finely patterned black dial absorbs ambient glare so only the sculpted champagne gold indices and hands appear to float in pure space.',
    price: 'Price Upon Request',
    image: '/images/watch-black-edition.jpg',
    alt: 'THE NOIR — all-black textured guilloché dial luxury watch with subtle champagne gold markers',
    layout: 'reverse',
    specs: [
      { label: 'Case Architecture', value: 'Brushed Obsidian DLC Finish' },
      { label: 'Dial Finish', value: 'Textured Clous de Paris Guilloché' },
      { label: 'Markers', value: 'Applied Champagne Gold Batons' },
      { label: 'Strap', value: 'Supple Matte Grained Calfskin' },
      { label: 'Crown', value: 'Architectural Octagonal Grip' },
      { label: 'Water Resistance', value: '50 Meters' },
    ],
  },
];

export const CRAFTSMANSHIP_DISCIPLINES = [
  {
    id: 'gears',
    num: '01',
    label: 'Golden Gears',
    kicker: 'Mechanical Architecture',
    title: 'Calibre Finished For Eternity',
    description:
      'Interlocking golden gear trains, bevelled bridges, blued steel screws, and crystalline ruby bearings align inside tolerances measured in fractions of a human hair.',
    metric: 'Hand-Bevelled Bridges',
    metricSub: 'Directional striping & specular anglage',
    image: '/images/craft-gears-macro.jpg',
    alt: 'Extreme macro of champagne gold watch gears, ruby jewels, blued screws, and striped bridges',
  },
  {
    id: 'movement',
    num: '02',
    label: 'Escapement',
    kicker: 'Living Precision',
    title: 'The Quiet Rhythm Of Balance',
    description:
      'Beneath dark brushed anthracite bridges, the hairspring breathes in steady symmetry — regulating every passing second with unwavering composure.',
    metric: 'Micro-Regulated Balance',
    metricSub: 'Tuned for steady mechanical poise',
    image: '/images/craft-movement-macro.jpg',
    alt: 'Macro view of a dark anthracite skeletonized watch balance wheel, hairspring, and golden escapement',
  },
  {
    id: 'leather',
    num: '03',
    label: 'Leather & Clasp',
    kicker: 'Tactile Couture',
    title: 'Supple Grain, Satin Metal',
    description:
      'Each dark alligator strap is saddle-stitched by hand for lasting suppleness and paired with a chamfered, satin-brushed champagne gold buckle.',
    metric: 'Hand-Stitched Leather',
    metricSub: 'Paired with brushed gold hardware',
    image: '/images/craft-leather-macro.jpg',
    alt: 'Macro of a hand-stitched black alligator watch strap curving into a brushed champagne gold pin buckle',
  },
  {
    id: 'surfaces',
    num: '04',
    label: 'Dial & Polish',
    kicker: 'Sculpted Light',
    title: 'Applied Gold & Sunburst Depth',
    description:
      'Faceted indices and dauphine hands catch low-angle studio light across radially brushed obsidian dials, ensuring effortless legibility in twilight or spotlight.',
    metric: 'Faceted Indices',
    metricSub: 'Mirror chamfers over satin metal',
    image: '/images/detail-dial-macro.jpg',
    alt: 'Extreme close-up of polished champagne gold watch hands and applied indices over a brushed black dial',
  },
];

export const CRAFT_TRIPTYCH = [
  {
    title: 'Intricate Movements',
    tag: 'Calibre',
    image: '/images/craft-movement-macro.jpg',
    alt: 'Macro of dark anthracite bridges and golden watch escapement wheel',
    disciplineId: 'movement',
  },
  {
    title: 'Polished Metal & Dials',
    tag: 'Finishing',
    image: '/images/detail-dial-macro.jpg',
    alt: 'Macro of champagne gold hands and beveled hour markers',
    disciplineId: 'surfaces',
  },
  {
    title: 'The Watchmaker’s Bench',
    tag: 'Atelier',
    image: '/images/about-watchmaker.jpg',
    alt: 'Artisan watchmaker adjusting a golden mechanical movement with fine tweezers',
    disciplineId: 'gears',
  },
];

export const STORY_PILLARS = [
  {
    num: 'I',
    title: 'Timeless Elegance',
    text: 'Silhouettes conceived outside fleeting seasons — calm, architectural, and quietly unmistakable.',
  },
  {
    num: 'II',
    title: 'Deliberate Precision',
    text: 'Every surface, index, and gear tooth exists to honor exact proportion and mechanical integrity.',
  },
  {
    num: 'III',
    title: 'Enduring Presence',
    text: 'Objects crafted not merely to record hours, but to accompany milestones with quiet authority.',
  },
];
