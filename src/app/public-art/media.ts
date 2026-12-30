export const ARTCRUSH_URL = "https://www.artcrush.com";

export type TransitPlacement = {
  id: string;
  title: string;
  location: string;
  date: string;
  artwork: string;
  partner: string;
  description: string;
  kind: "video" | "image";
  src: string;
  poster?: string;
  alt: string;
  aspect: "landscape" | "portrait" | "square";
};

export type ScreenSample = {
  id: string;
  title: string;
  series: string;
  formatLabel: string;
  durationLabel: string;
  description: string;
  kind: "mp4" | "vimeo" | "gif";
  src: string;
  poster?: string;
  vimeoId?: number;
  alt: string;
  aspect: "landscape" | "portrait" | "square";
};

export type BarricadeWork = {
  id: string;
  title: string;
  series: string;
  credit: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  applicationNote: string;
};

export type CommunityActivation = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  description: string;
  connectivity: string;
  footprint: string;
  bestFor: string;
  href: string;
  hrefLabel: string;
  vimeoId?: number;
  specSheetUrl?: string;
};

export const transitShowcase: TransitPlacement[] = [
  {
    id: "belgium-namur-video",
    title: "Namur Rail Station Departure-Board LED Wall",
    location: "Namur, Belgium",
    date: "May 2025",
    artwork: "California Series — Pacific Coast",
    partner: "Clear Channel / ArtCrush Gallery",
    description:
      "Wide-format moving image mounted directly above live train departure boards and commuter escalators in a major rail station.",
    kind: "video",
    src: "/public-art/belgium-namur-station-california.mp4",
    poster: "/public-art/belgium-namur-station-poster.webp",
    alt: "California Series landscape artwork playing on a large LED screen directly above live train departure boards at Namur station, Belgium",
    aspect: "landscape",
  },
  {
    id: "jordan-billboard-video",
    title: "Highway Digital Billboard — Balloons In The Sky",
    location: "Jordan",
    date: "August 2026",
    artwork: "Balloons In The Sky (with Jennifer Ionson)",
    partner: "ArtCrush Gallery / Seagulls Outdoor",
    description:
      "Bright daylight-readable digital billboard animating generative hot-air balloon imagery alongside commuter traffic.",
    kind: "video",
    src: "/public-art/jordan-billboard-balloons.mp4",
    poster: "/public-art/jordan-billboard-balloons-poster.webp",
    alt: "Balloons In The Sky animated artwork playing on a large digital highway billboard in Jordan",
    aspect: "landscape",
  },
  {
    id: "netherlands-concourse",
    title: "Architectural Concourse Vertical Screen",
    location: "Netherlands",
    date: "May 2025",
    artwork: "California Series — Pacific Coast",
    partner: "ArtCrush Gallery / Global NL",
    description:
      "Portrait-formatted generative coastal motion work designed to bring calm, daylight color to a tall interior public atrium.",
    kind: "video",
    src: "/public-art/netherlands-california-screen.mp4",
    poster: "/public-art/netherlands-california-poster.webp",
    alt: "California Series generative ocean artwork playing on a tall suspended digital screen in a public concourse",
    aspect: "portrait",
  },
  {
    id: "spain-redwoods",
    title: "Public Digital Wayfinding Kiosk",
    location: "Spain",
    date: "March 2025",
    artwork: "California Series — Redwoods",
    partner: "Tumedio / ArtCrush Gallery",
    description:
      "Portrait redwood study adapted to a street-level digital kiosk display alongside everyday commuter infrastructure.",
    kind: "video",
    src: "/public-art/spain-redwoods-kiosk.mp4",
    poster: "/public-art/spain-redwoods-poster.webp",
    alt: "California redwood generative artwork displayed on a vertical digital kiosk in Spain",
    aspect: "landscape",
  },
  {
    id: "india-airport-overhead",
    title: "Chandigarh Airport Overhead Terminal Display",
    location: "Chandigarh, India",
    date: "June 2025",
    artwork: "California Series — Pacific Coast",
    partner: "Times OOH / ArtCrush Gallery",
    description:
      "Suspended wide-format terminal screen greeting travelers moving through security checkpoints.",
    kind: "image",
    src: "/public-art/india-airport-overhead-california.webp",
    alt: "California Series coastal artwork displayed on an overhead digital screen at Chandigarh International Airport, India",
    aspect: "landscape",
  },
  {
    id: "india-airport-concourse",
    title: "Chandigarh Airport Concourse LED Totem",
    location: "Chandigarh, India",
    date: "June 2025",
    artwork: "California Series — Coastal Horizon",
    partner: "Times OOH / ArtCrush Gallery",
    description:
      "Large freestanding square-format airport display anchoring a sunlit passenger concourse.",
    kind: "image",
    src: "/public-art/india-airport-concourse-california.webp",
    alt: "California Series artwork displayed on a freestanding LED screen inside Chandigarh International Airport terminal",
    aspect: "landscape",
  },
  {
    id: "jordan-billboard-photo",
    title: "Digital Highway Billboard — Sky Study",
    location: "Jordan",
    date: "August 2026",
    artwork: "Balloons In The Sky (with Jennifer Ionson)",
    partner: "ArtCrush Gallery",
    description:
      "High-visibility outdoor LED documentation demonstrating color saturation and instant legibility from moving transit corridors.",
    kind: "image",
    src: "/public-art/jordan-billboard-balloons-green.webp",
    alt: "Green and blue hot-air balloon artwork from Balloons In The Sky glowing on an outdoor digital billboard in Jordan",
    aspect: "landscape",
  },
  {
    id: "nyc-taxi-sky",
    title: "New York City Taxi Rooftop Display",
    location: "New York, NY",
    date: "August 2026",
    artwork: "Balloons In The Sky (with Jennifer Ionson)",
    partner: "ArtCrush Gallery",
    description:
      "Exterior daylight-readable digital transit signage carrying vibrant balloon imagery through New York City streets.",
    kind: "image",
    src: "/public-art/nyc-taxi-balloons-sky.webp",
    alt: "Balloons In The Sky rainbow balloon artwork displayed on a yellow New York City taxi rooftop screen",
    aspect: "landscape",
  },
  {
    id: "belgium-namur-still",
    title: "Namur Rail Station Architectural Still",
    location: "Namur, Belgium",
    date: "May 2025",
    artwork: "California Series — Pacific Coast",
    partner: "Clear Channel / ArtCrush Gallery",
    description:
      "Still documentation highlighting integration with steel station architecture, glass elevators, and passenger signage.",
    kind: "image",
    src: "/public-art/belgium-namur-station-california.webp",
    alt: "Wide photograph of Namur rail station in Belgium with California Series artwork glowing above departure boards",
    aspect: "landscape",
  },
];

export const digitalScreenSamples: ScreenSample[] = [
  {
    id: "balloons-landscape-15s",
    title: "Balloons In The Sky — Landscape",
    series: "With Jennifer Ionson · 2026 .ART Award Finalist",
    formatLabel: "16:9 Landscape",
    durationLabel: "15s loop",
    description:
      "High-color horizontal loop trained on 15,000 original Albuquerque balloon photographs. Formatted ready for wide station monitors and concourse walls.",
    kind: "mp4",
    src: "/public-art/balloons-landscape-15s.mp4",
    poster: "/public-art/balloons-landscape-15s-poster.webp",
    alt: "Landscape 15-second video loop of colorful generative hot-air balloons against a blue sky",
    aspect: "landscape",
  },
  {
    id: "balloons-portrait-15s",
    title: "Balloons In The Sky — Portrait",
    series: "With Jennifer Ionson · 2026 .ART Award Finalist",
    formatLabel: "9:16 Portrait",
    durationLabel: "15s loop",
    description:
      "Vertical edition engineered for platform totems, digital kiosks, and tall column displays.",
    kind: "mp4",
    src: "/public-art/balloons-portrait-15s.mp4",
    poster: "/public-art/balloons-portrait-15s-poster.webp",
    alt: "Vertical 9:16 video loop of evolving hot-air balloon forms rising over a launch field",
    aspect: "portrait",
  },
  {
    id: "balloons-square-15s",
    title: "Balloons In The Sky — Square",
    series: "With Jennifer Ionson · 2026 .ART Award Finalist",
    formatLabel: "1:1 Square",
    durationLabel: "15s loop",
    description:
      "Square composition demonstrating rapid re-formatting across non-standard architectural screen ratios.",
    kind: "mp4",
    src: "/public-art/balloons-square-15s.mp4",
    poster: "/public-art/balloons-square-15s-poster.webp",
    alt: "Square 15-second video loop of bright hot-air balloons drifting across a clear sky",
    aspect: "square",
  },
  {
    id: "knots-of-fire",
    title: "Knots Of Fire",
    series: "Painting With Fire · Abstract Study",
    formatLabel: "Square · Editable ≤20s",
    durationLabel: "Loop",
    description:
      "Warm, painterly flame forms generated from vintage GAN architectures and custom oscilloscope light studies.",
    kind: "mp4",
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/718fd202818d5969b4c2575c5fd22416.mp4",
    alt: "Abstract glowing ribbons of warm firelight moving against a dark background",
    aspect: "square",
  },
  {
    id: "pillar-of-fire",
    title: "Pillar Of Fire",
    series: "Painting With Fire · Abstract Study",
    formatLabel: "Square · Editable ≤20s",
    durationLabel: "Loop",
    description:
      "Luminous vertical light study translating natural flame motion into slow, meditative digital color.",
    kind: "mp4",
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/21672a852c3beef0d5ae9e322094c237.mp4",
    alt: "Vertical column of luminous abstract flame emerging smoothly from darkness",
    aspect: "square",
  },
  {
    id: "smoke-and-shape-5501",
    title: "Smoke And Shape (5501)",
    series: "Oscilloscope & Art-DCGAN",
    formatLabel: "Square · High Contrast",
    durationLabel: "Seamless loop",
    description:
      "Crisp neon magenta and cyan geometry designed for maximum visual clarity on bright LED transit signage.",
    kind: "gif",
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/4c7329f6b2e52bcad0a311700d5b216e.gif",
    alt: "Luminous geometric neon forms glowing cleanly against a deep black ground",
    aspect: "square",
  },
  {
    id: "smoke-and-shape-182",
    title: "Smoke And Shape (182)",
    series: "Oscilloscope & Art-DCGAN",
    formatLabel: "Square · High Contrast",
    durationLabel: "Seamless loop",
    description:
      "Harmonic oscilloscope contours pulsing smoothly against pure black—ideal for ambient station displays.",
    kind: "gif",
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/55c8a278132a5e705d00913a560b15de.gif",
    alt: "Abstract geometric light rings softly shifting on a black background",
    aspect: "square",
  },
  {
    id: "pacific-vineyards-vimeo",
    title: "Pacific Vineyards (4K Landscape)",
    series: "California Series",
    formatLabel: "16:9 4K · Editable ≤20s",
    durationLabel: "Vimeo preview",
    description:
      "Calm coastal hills and vineyards trained on 2,000+ family road-trip photographs; full 4K master ready to trim to 15–20s.",
    kind: "vimeo",
    src: "https://vimeo.com/753577870",
    poster: "/california/5.webp",
    vimeoId: 753577870,
    alt: "California Series Pacific Vineyards landscape preview",
    aspect: "landscape",
  },
  {
    id: "redwood-forest-vimeo",
    title: "From The Redwood Forest (4K Portrait)",
    series: "California Series",
    formatLabel: "9:16 4K · Editable ≤20s",
    durationLabel: "Vimeo preview",
    description:
      "Towering vertical redwood canopy previously adapted for European digital street kiosks; editable to any portrait aspect ratio.",
    kind: "vimeo",
    src: "https://vimeo.com/739451157",
    poster: "/california/2.webp",
    vimeoId: 739451157,
    alt: "California Series From The Redwood Forest portrait preview",
    aspect: "portrait",
  },
];

export const barricadeWorks: BarricadeWork[] = [
  {
    id: "balloons-landscape",
    title: "Balloons In The Sky (Panorama)",
    series: "Balloons In The Sky",
    credit: "Bård Ionson & Jennifer Ionson",
    src: "/licensing/balloons-landscape.webp",
    width: 960,
    height: 480,
    alt: "A broad multicolored hot-air balloon fills an open blue sky panorama",
    applicationNote: "Wide vinyl wraps & long horizontal construction corridors",
  },
  {
    id: "fractured-future",
    title: "Fractured Future",
    series: "Balloons In The Sky",
    credit: "Bård Ionson & Jennifer Ionson",
    src: "/licensing/fractured-future.webp",
    width: 675,
    height: 1200,
    alt: "Layered blue, green, and yellow hot-air balloons against a vivid sky",
    applicationNote: "Tall corrugated plastic boards, column wraps & elevator banks",
  },
  {
    id: "walled-city-of-gold",
    title: "Walled City Of Gold",
    series: "Balloons In The Sky",
    credit: "Bård Ionson & Jennifer Ionson",
    src: "/licensing/walled-city-of-gold.webp",
    width: 675,
    height: 1200,
    alt: "A vibrant red, gold, and blue hot-air balloon rising into pale blue sky",
    applicationNote: "Vertical station panels & aluminum signage",
  },
  {
    id: "color-magic-planets",
    title: "Color Magic Planets",
    series: "Color Magic Planets",
    credit: "Bård Ionson · inspired by Liza Grace",
    src: "/licensing/color-magic-planets.webp",
    width: 1200,
    height: 1200,
    alt: "A bold grid of brightly colored geometric circles and shapes on a pale square ground",
    applicationNote: "Modular barricade panels — infinite crisp scaling from code",
  },
  {
    id: "color-magic-planets-94",
    title: "Color Magic Planets #94",
    series: "Color Magic Planets",
    credit: "Bård Ionson · inspired by Liza Grace",
    src: "/licensing/color-magic-planets-94.webp",
    width: 1200,
    height: 1200,
    alt: "Sixteen bright neon circular compositions arranged in a clean square grid",
    applicationNote: "High-visibility geometric wrap for dimly lit station mezzanines",
  },
  {
    id: "fuego-cerro-pedernal",
    title: "Fuego Cerro Pedernal",
    series: "Painting With Fire",
    credit: "Bård Ionson",
    src: "/licensing/fuego-cerro-pedernal.webp",
    width: 1200,
    height: 675,
    alt: "Warm rose, amber, and ochre painterly forms flowing across a soft light background",
    applicationNote: "Painterly horizontal mural wrap — warm welcoming palette",
  },
  {
    id: "alternate-fires",
    title: "Alternate Fires (Painting With Fire #166)",
    series: "Francisco Carolinum Museum Collection",
    credit: "Bård Ionson",
    src: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/cdc70c58855a6ca2788ffba478ad7c03.png",
    width: 500,
    height: 500,
    alt: "An eight-by-eight grid of luminous orange, white, blue, and green abstract fires",
    applicationNote: "Grid composition suited to multi-panel station walls & fencing",
  },
  {
    id: "eight-25",
    title: "8 #25",
    series: "The 8 (Deterministic Code)",
    credit: "Bård Ionson",
    src: "/licensing/eight-25.webp",
    width: 1200,
    height: 1200,
    alt: "A bold yellow ring around a black center framed by blue and red geometry",
    applicationNote: "Graphic architectural centerpiece — vector-sharp at any scale",
  },
  {
    id: "eight-purple",
    title: "8 — Eye Composition",
    series: "The 8 (Deterministic Code)",
    credit: "Bård Ionson",
    src: "/licensing/eight-purple.webp",
    width: 1200,
    height: 1200,
    alt: "Purple and pale geometric forms spiraling along fine intersecting lines",
    applicationNote: "Detailed close-range study for corridors and waiting areas",
  },
];

export const communityActivations: CommunityActivation[] = [
  {
    id: "balloons-activation",
    title: "Balloons In The Sky",
    subtitle: "With Jennifer Ionson · 2026 .ART Award Finalist · Hands-On Print Station",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/IMG_5111%20copy.jpg",
    alt: "Balloons In The Sky interactive display and physical red button at NFC Summit",
    description:
      "A family-friendly live generative balloon sky displayed on a large portrait monitor. Riders and community members press a tactile red button to freeze a unique moment from the evolving stream and immediately walk away holding a freshly printed physical photograph.",
    connectivity: "100% offline-capable (print-only mode)",
    footprint: "6 × 6 ft · Standard 120V · ~30-min setup",
    bestFor:
      "Station anniversaries, ribbon cuttings, family days, cultural celebrations, and community engagement pop-ups",
    href: "/balloons-in-the-sky",
    hrefLabel: "Read case study →",
    vimeoId: 1201213359,
    specSheetUrl: "https://www.inthesky.art/images/Balloons_In_The_Sky_Spec_Sheet.pdf",
  },
  {
    id: "soul-scroll-activation",
    title: "Soul Scroll",
    subtitle: "Interactive Community Keepsake Apparatus",
    image: "/soul-scroll-process/metal-at-cadaf.webp",
    alt: "Soul Scroll interactive metal sculpture at CADAF New York",
    description:
      "A sculptural interactive kiosk that invites visitors to share reflections and receive an instant printed paper scroll—adaptable for neighborhood storytelling, commuter memories, and commemorative station events.",
    connectivity: "Offline print or live web stream",
    footprint: "Pedestal / tabletop · Standard 120V",
    bestFor: "Commemorative programs, storytelling booths, and civic gatherings",
    href: "/process/soul-scroll",
    hrefLabel: "Read build history →",
  },
  {
    id: "tape-t-activation",
    title: "Tape T Is In The System",
    subtitle: "Live AI Dialogue & Code-Drawn Art Station",
    image: "/tape-q7-process/tape-t-gallery-visitor.webp",
    alt: "Visitor interacting with The Entity beside the Q7 Display Scope at ./spiral in New York",
    description:
      "An interactive creative-tech showcase where audiences converse with a custom AI persona that generates real-time code-drawn artworks beside handheld Q7 Display Scopes.",
    connectivity: "Requires internet connection",
    footprint: "Kiosk + display · Standard 120V",
    bestFor: "Innovation showcases, youth STEM days, and emerging-technology activations",
    href: "/process/tape-t-is-in-the-system",
    hrefLabel: "Read process study →",
  },
];
