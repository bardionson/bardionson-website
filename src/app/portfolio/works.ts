import { FRANCISCO_CAROLINUM_GALLERY_URL } from "@/lib/site";
import { alternateFires } from "@/app/process/painting-with-fire/media";

export type PracticeTag =
  | "AI & GAN"
  | "Photography & Film"
  | "Interactive Installation"
  | "On-Chain & Code"
  | "Physical Print & Object"
  | "Hardware (ESP32)";

export const PRACTICE_TAGS: PracticeTag[] = [
  "AI & GAN",
  "Photography & Film",
  "Interactive Installation",
  "On-Chain & Code",
  "Physical Print & Object",
  "Hardware (ESP32)",
];

export interface PortfolioWork {
  title: string;
  description: string;
  link: string;
  platform: string;
  image: string;
  imageAlt?: string;
  video?: string;
  collectionLink?: { label: string; href: string };
  ctaLabel?: string;
  secondaryLink?: { label: string; href: string };
  tags: PracticeTag[];
  passage: string;
  featured?: boolean;
}

export const portfolioWorks: PortfolioWork[] = [
  {
    title: "Balloons In The Sky",
    description:
      "Created with Jennifer Ionson and named a 2026 .ART Award Finalist. Follow the source photographs from Albuquerque, 15,000 curated training images, Latent Drift tests, and the interactive Lisbon installation where visitors freeze a frame into a print and an NFT.",
    link: "/balloons-in-the-sky",
    platform: "With Jennifer Ionson · .ART Award 2026 Finalist",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/1778794988036-Digital-Anomaly.jpg",
    ctaLabel: "Read the case study",
    secondaryLink: { label: "Visit inthesky.art", href: "https://www.inthesky.art" },
    tags: ["AI & GAN", "Photography & Film", "Interactive Installation", "On-Chain & Code", "Physical Print & Object"],
    passage: "35mm Film & Digital → StyleGAN → Print + 1/1 NFT",
    featured: true,
  },
  {
    title: "Tape T Is In The System",
    description:
      "Presented in ./spiral at Fondazione Aversano in New York. Visitors converse with The Entity, an autonomous AI persona from the SAGE Anomaly universe that generates code-drawn artworks and mints on SuperRare.",
    link: "/process/tape-t-is-in-the-system",
    platform: "./spiral · SuperRare",
    image: "/tape-q7-process/digital-cathedral.webp",
    ctaLabel: "Read the process study",
    secondaryLink: { label: "Talk with The Entity", href: "https://spiral-bardionson.superrare.com/" },
    tags: ["AI & GAN", "Interactive Installation", "On-Chain & Code", "Hardware (ESP32)"],
    passage: "Fiction → AI Agent Council → SVG + SuperRare",
    featured: true,
  },
  {
    title: "Q7 Entity Display Scope",
    description:
      "A handheld ESP32 art object with a round 1.75-inch AMOLED screen, touch, and voice interface that brings The Entity out of the gallery onto a collector’s desk—receiving allocated editions, keeping time, and reacting to room Wi-Fi activity.",
    link: "/collect/q7-entity-display-scope",
    platform: "Hardware Edition · $550 USD",
    image: "/collect-art/scope.jpg",
    ctaLabel: "Collect the Display Scope",
    secondaryLink: { label: "How it was built", href: "/process/q7-display-scope" },
    tags: ["Hardware (ESP32)", "Physical Print & Object", "Interactive Installation", "AI & GAN"],
    passage: "ESP32 Firmware → Handheld Object + Wallet Pairing",
    featured: true,
  },
  {
    title: "Bones In The Sky & Bone Flag",
    description:
      "Part II of The Simulation Trilogy. Animal bones photographed on film and digital against the New Mexico sky train a generative stream; in Marfa, visitors captured live frames onto archival paper and Ethereum.",
    link: "/projects/sky-bones",
    platform: "Simulation Trilogy, Part II · Transient.xyz",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/bone-flag.jpg",
    ctaLabel: "Read the case study",
    secondaryLink: { label: "Physical print inquiries", href: "/collect/bones-in-the-sky" },
    tags: ["AI & GAN", "Photography & Film", "Interactive Installation", "Physical Print & Object", "On-Chain & Code"],
    passage: "Film & Digital Photos → StyleGAN → Film & Archival Prints",
    featured: true,
  },
  {
    title: "Future — Moments Of The Unknown",
    description:
      "A collaboration with Justin Aversano. 366 Polaroids meet more than 10,000 AI-generated portraits in a StyleGAN moving image that blends real people and imagined identities.",
    link: "/projects/future",
    platform: "With Justin Aversano",
    image: "/exhibition-art/node-occupy-future.webp",
    ctaLabel: "Explore Future",
    secondaryLink: { label: "OCCUPY 2 exhibition", href: "/exhibitions/node-occupy-2026" },
    tags: ["AI & GAN", "Photography & Film", "On-Chain & Code"],
    passage: "366 Polaroids + 10k Portraits → StyleGAN Moving Image",
    featured: true,
  },
  {
    title: "Painting With Fire",
    description:
      "Part I of The Simulation Trilogy. Vintage DCGAN, Pix2Pix, and StyleGAN models return to paint fire—tracing the medium’s history from 64px epochs to Alternate Fires, held in the Francisco Carolinum Museum collection.",
    link: "/process/painting-with-fire",
    platform: "Francisco Carolinum Collection · Sovrn",
    image: alternateFires.src,
    imageAlt: alternateFires.alt,
    ctaLabel: "Read the case study",
    secondaryLink: { label: "Original GAN timeline", href: "/projects/painting-with-fire" },
    collectionLink: { label: "Francisco Carolinum collection at Sovrn", href: FRANCISCO_CAROLINUM_GALLERY_URL },
    tags: ["AI & GAN", "On-Chain & Code"],
    passage: "Oscilloscope & Video Sources → Legacy GANs → Museum Archive",
    featured: true,
  },
  {
    title: "Fountain Remix & #405 Polaroid",
    description:
      "A tribute to Duchamp’s Fountain across 501 GAN works published under an open remix license (fountain-art.com—evolving into a remixing playground). Fountain #405 moved back into the analog world via a 20×24 large-format Polaroid camera with SuperSense, now signed and framed behind UV glass.",
    link: "/collect/fountain-405",
    platform: "Fountain · Framed Polaroid ($4,000)",
    image: "/collect-art/fountain-framed.jpg",
    ctaLabel: "View the framed Polaroid",
    secondaryLink: { label: "Read the remix license", href: "/remixLicense1.html" },
    collectionLink: { label: "Explore all 501 Fountain works", href: "https://fountain-art.com/" },
    tags: ["AI & GAN", "Photography & Film", "Physical Print & Object", "On-Chain & Code"],
    passage: "GAN Output → 20×24 Large-Format Polaroid → UV-Framed Original",
    featured: true,
  },
  {
    title: "Soul Scroll / Holy Roller",
    description:
      "Begun in 2017 as a wooden Twitter-connected prayer machine and rebuilt in cut-and-bent metal for Ethereum and CADAF NYC (2022). Combines spoken audio, thermal receipt printing, and an on-chain prayer contract.",
    link: "/process/soul-scroll",
    platform: "On-Chain Physical Apparatus",
    image: "/soul-scroll-process/metal-at-cadaf.webp",
    ctaLabel: "Read the build history",
    secondaryLink: { label: "Try Soul Scroll", href: "/soul-scroll" },
    tags: ["Interactive Installation", "Physical Print & Object", "On-Chain & Code"],
    passage: "Wood & Thermal Printer → Solidity Contract → Spoken Metal Machine",
    featured: true,
  },
  {
    title: "We Are Anarchy On Chain",
    description:
      "Noise and entropy in generative art across Ethereum, Bitcoin, Polygon, and Optimism. Both the visual artwork and the code that generates it live permanently on chain.",
    link: "/projects/we-are-anarchy-on-chains",
    platform: "On-chain generative art",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/0b4e57b41fc5065bc4a4f4051891d5f6.svg",
    ctaLabel: "Explore We Are Anarchy",
    tags: ["On-Chain & Code"],
    passage: "Entropy & Noise → Pure On-Chain SVG & Bitcoin Inscription",
    featured: true,
  },
  {
    title: "Battledore",
    description:
      "Created in 2019 and donated to Oxford University’s Weston Library (Bodleian Libraries) during Alphabets Alive!—the first NFT to enter the library’s permanent collection alongside its physical artifact.",
    link: "https://codex-viewer.com/record/3010",
    platform: "Bodleian Libraries, Oxford · Codex",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/battledore.webp",
    ctaLabel: "View Codex record",
    secondaryLink: { label: "Oxford acquisition story", href: "/news/oxford-university-nft" },
    tags: ["On-Chain & Code", "Physical Print & Object"],
    passage: "Digital Typography → Physical Artifact + Oxford Permanent Collection",
  },
  {
    title: "Fire and Bone",
    description:
      "Released as part of Double Take #1 with Hash Gallery. A video work exploring elemental materials, transformation, and the moving image. Primary release ended; available via collector resales.",
    link: "/secondary-market#fire-and-bone",
    platform: "Hash Gallery / Secondary market only",
    image: "",
    video: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/projects/Bard_Ionson-FireAndBone-sm.mp4",
    ctaLabel: "View collector resales",
    tags: ["AI & GAN", "On-Chain & Code"],
    passage: "Elemental Source Studies → Generative Video Edition",
  },
  {
    title: "Color Magic Planets",
    description:
      "Released on Art Blocks. Generative planetary bodies where deterministic algorithms dictate the atmosphere, terrain, and color palettes of undiscovered worlds.",
    link: "https://www.artblocks.io/collection/color-magic-planets-by-bard-ionson",
    platform: "Art Blocks",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/color-magic-planets.png",
    secondaryLink: { label: "Project notes", href: "/projects/color-magic" },
    tags: ["On-Chain & Code", "Physical Print & Object"],
    passage: "Generative Code → On-Chain Art Blocks Edition + Licensing",
  },
  {
    title: "The 8 (Art Blocks)",
    description:
      "A seminal piece of generative art exploring numerical symbolism and mathematical symmetry through deterministic on-chain code.",
    link: "https://www.artblocks.io/collection/8-by-bard-ionson",
    platform: "Art Blocks",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/eight-41000017-1024x1024.webp",
    secondaryLink: { label: "Project notes", href: "/projects/eight" },
    tags: ["On-Chain & Code", "Physical Print & Object"],
    passage: "Mathematical Geometry → Deterministic On-Chain Script",
  },
  {
    title: "Naked Flames",
    description:
      "“The nude fire. Grasping at identity is like a flicker of fire. The flame goes out when held too tightly.” Exhibited at Expanded.art Berlin in The Path To The Present 1954–2024.",
    link: "https://www.expanded.art/collections/bard-ionson-naked-flames",
    platform: "Expanded.art",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/naked-flames.jpg",
    secondaryLink: { label: "Artist essay", href: "/news/why-fire-and-nakedness" },
    tags: ["AI & GAN", "On-Chain & Code"],
    passage: "Figure & Fire Models → Latent Synthesis",
  },
  {
    title: "California Collection",
    description:
      "Over 2,000 photographs from a family journey across California roads, fields, coast, and redwoods trained a StyleGAN2 model until human-made objects dissolved into pure landscape.",
    link: "/california",
    platform: "California series · SuperRare",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/redwood-forest.jpg",
    ctaLabel: "Explore California",
    tags: ["AI & GAN", "Photography & Film", "On-Chain & Code"],
    passage: "2,000+ Road-Trip Photographs → StyleGAN2 Moving Images",
  },
  {
    title: "Smoke And Shape",
    description:
      "Luminous geometric forms and early Art-DCGAN oscilloscope experiments exhibited at Art Dubai with Morrow Collective and SuperRare.",
    link: "/projects/smoke",
    platform: "SuperRare · Morrow Collective",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/projects/smoke/smokeAndShape-epoch100-5501-3428-3207-4740-4196-5501.png",
    ctaLabel: "Explore Smoke And Shape",
    secondaryLink: { label: "Print licensing preview", href: "/licensing#smoke-and-shape" },
    tags: ["AI & GAN", "Physical Print & Object", "On-Chain & Code"],
    passage: "Oscilloscope Signals → Art-DCGAN → Luminous Geometric Stills",
  },
  {
    title: "SAGE Anomaly (Async Art)",
    description:
      "Multi-layered programmable artwork on Async Art tied to the ongoing SAGE Anomaly sci-fi narrative, exploring narrative autonomy and layered state.",
    link: "/projects/sage-anomaly",
    platform: "AsyncArt · SAGE Anomaly",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/577b5f942a2c74407f3bba464285526a.png",
    ctaLabel: "Explore SAGE Anomaly",
    secondaryLink: { label: "Visit sageanomaly.com", href: "https://www.sageanomaly.com" },
    tags: ["On-Chain & Code", "AI & GAN", "Interactive Installation"],
    passage: "Science Fiction Worldbuilding → Programmable Async Layers",
  },
  {
    title: "Bard’s Freaky Faces",
    description:
      "Face-parsing and generative adversarial portrait experiments exhibited with MoCA Paris at IHAM Gallery, turning neural facial segmentation into surreal synthetic portraits.",
    link: "/projects/freaky-faces",
    platform: "Freaky Faces · MoCA Collection",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/projects/freaky-faces/1Face-Parser.png",
    ctaLabel: "Explore Freaky Faces",
    secondaryLink: { label: "Visit bardsfreakyfaces.com", href: "https://bardsfreakyfaces.com" },
    tags: ["AI & GAN", "On-Chain & Code"],
    passage: "Face Parsing & GANs → MoCA Paris Exhibition",
  },
  {
    title: "Future Is Where East And West Touch",
    description:
      "One of ten finalists for the NFT Art Prize 2023 sponsored by Arab Bank Switzerland—AI imagery composed from the artist’s words and refined by hand.",
    link: "https://artbyarabbank.ch/en/nft-art-prize/about-the-prize/",
    platform: "NFT Art Prize 2023 Finalist",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/art/FutureEastWestTouchSm.webp",
    secondaryLink: { label: "Exhibition record", href: "/exhibitions/nft-art-prize-2023" },
    tags: ["AI & GAN", "On-Chain & Code"],
    passage: "Language Prompts → AI Synthesis → Hand-Edited Composition",
  },
  {
    title: "Scanning the Scanner",
    description:
      "A physical flatbed scanner turned back upon itself, pulling light block by block into the lens to form an infinite analog-digital feedback loop.",
    link: "/projects/scan",
    platform: "Analog / Optical Feedback",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/projects/scan/internet-dweller.jpg",
    ctaLabel: "Explore Scanning the Scanner",
    tags: ["Photography & Film", "Physical Print & Object"],
    passage: "Flatbed Scanner Optics → Recursive Light Feedback Loop",
  },
  {
    title: "Sound Words Poetry Art",
    description:
      "Audio waves and language combine to visualize the frequencies between meaning and spoken sound.",
    link: "/projects/soundwords",
    platform: "Audio-Visual Project",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/c6bad476235bec7cbb991a338a3b2c6f.gif",
    ctaLabel: "Explore Sound Words",
    tags: ["Interactive Installation", "On-Chain & Code"],
    passage: "Spoken Voice & Audio Waves → Reactive Visual Poetry",
  },
];
