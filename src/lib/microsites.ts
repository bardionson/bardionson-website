// Flip to "https://bones.inthesky.art" once DNS/Vercel is pointed for bones.inthesky.art.
export const BONES_EXPERIENCE_URL = "https://sky-bones.bardionson.com";

export interface ProjectMicrosite {
  name: string;
  domain: string;
  url: string;
  eyebrow: string;
  description: string;
  storyPath: string;
  storyLabel: string;
  secondaryUrls?: Array<{ label: string; url: string }>;
}

export const PROJECT_MICROSITES: ProjectMicrosite[] = [
  {
    name: "In The Sky",
    domain: "inthesky.art",
    url: "https://www.inthesky.art",
    eyebrow: "Interactive Installations",
    description:
      "Home of The Simulation Trilogy’s live installations—Balloons In The Sky (2026 .ART Award Finalist) and Bones In The Sky (planned move to bones.inthesky.art).",
    storyPath: "/balloons-in-the-sky",
    storyLabel: "Balloons case study",
    secondaryUrls: [
      { label: "Balloons In The Sky", url: "https://balloons.inthesky.art" },
      { label: "Bones In The Sky", url: BONES_EXPERIENCE_URL },
    ],
  },
  {
    name: "SAGE Anomaly",
    domain: "sageanomaly.com",
    url: "https://www.sageanomaly.com",
    eyebrow: "Fiction, AI Agents & Hardware",
    description:
      "The Cold War AI story universe, live Tape T agent encounters, and Q7 Entity Display Scope manual & gallery.",
    storyPath: "/process/tape-t-is-in-the-system",
    storyLabel: "Tape T process",
    secondaryUrls: [
      { label: "Talk with The Entity", url: "https://spiral-bardionson.superrare.com/" },
    ],
  },
  {
    name: "Fountain Art",
    domain: "fountain-art.com",
    url: "https://fountain-art.com",
    eyebrow: "501 Works & Open Remix Playground",
    description:
      "501 GAN tributes to Duchamp’s Fountain published under an open remix license—evolving into an interactive browser remixing playground.",
    storyPath: "/collect/fountain-405",
    storyLabel: "Fountain #405 Polaroid",
    secondaryUrls: [
      { label: "Remix License", url: "/remixLicense1.html" },
    ],
  },
  {
    name: "Bard’s Freaky Faces",
    domain: "bardsfreakyfaces.com",
    url: "https://bardsfreakyfaces.com",
    eyebrow: "Generative Portraits",
    description:
      "Dedicated home for the Freaky Faces AI portrait and face-parsing series exhibited with MoCA Paris.",
    storyPath: "/projects/freaky-faces",
    storyLabel: "Project overview",
  },
  {
    name: "Soul Scroll",
    domain: "soul-scroll.bardionson.com",
    url: "https://soul-scroll.bardionson.com",
    eyebrow: "On-Chain Prayer Machine",
    description:
      "Order spoken, printed, and on-chain prayers from the 2017–2022 Soul Scroll installation.",
    storyPath: "/process/soul-scroll",
    storyLabel: "Build history",
  },
];
