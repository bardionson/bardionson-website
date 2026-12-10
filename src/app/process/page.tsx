import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Process | Bård Ionson",
  description: "How the work gets made: photographs, experiments, generative models, electronic instruments, and the choices that connect them.",
  alternates: { canonical: "/process" },
};

const studies = [
  {
    title: "Balloons In The Sky", href: "/balloons-in-the-sky", credit: "With Jennifer Ionson",
    image: "/balloons-case-study/jennifer-img_4587.webp", alt: "Balloons illuminated by their burners, photographed by Jennifer Ionson",
    methods: "Photography · Curation · StyleGAN · Interactive installation",
    text: "Before dawn at the Balloon Fiesta, a flight over New Mexico, and two photographic perspectives. Follow the original photographs, the 15,000-image training set, Latent Drift tests, and the visitor’s choice of a moment.",
  },
  {
    title: "Bones In The Sky", href: "/projects/sky-bones", credit: "Bård Ionson",
    image: "/collect-art/bones-process.jpg", alt: "Bård Ionson photographing bones against the sky",
    methods: "Film photography · Generative models · Image capture · Physical prints",
    text: "An idea inspired by Georgia O’Keeffe becomes a backyard photographic experiment. Explore the source photographs, film grain, generative imagery, and the installation that lets visitors capture an image.",
  },
  {
    title: "Painting With Fire", href: "/process/painting-with-fire", credit: "Bård Ionson · The Simulation Trilogy, Part I",
    image: "/painting-with-fire-process/dcgan512-grid.webp", alt: "A grid of generated fire studies from the DCGAN 512 archive",
    methods: "Legacy GANs · Training studies · DCGAN resolution experiments",
    text: "Old GAN models return to make fire. Follow the abstract forms that emerged during training, the push to larger DCGAN images, and how 200 works became a history of the medium.",
  },
  {
    title: "Tape T Is In The System", href: "/process/tape-t-is-in-the-system", credit: "Bård Ionson · SAGE Anomaly, 2018–ongoing",
    image: "/tape-q7-process/digital-cathedral.webp", alt: "Digital Cathedral of Fractured Prayers, a code-drawn Tape T artwork",
    methods: "Fiction · Agent personalities · Generative drawing · Live installation",
    text: "Stories lead to art, and art leads back into the story. Follow the long-running SAGE Anomaly process into the ./spiral installation, The Entity, and an evolving collection of artworks.",
  },
  {
    title: "Q7 Entity Display Scope", href: "/process/q7-display-scope", credit: "Bård Ionson",
    image: "/tape-q7-process/scope-hero.webp", alt: "The round Q7 Display Scope on its charging dock",
    methods: "ESP32 · Voice and touch · Art clocks · Wi-Fi-responsive experiments",
    text: "A gallery encounter becomes an object to take home. Explore the device’s development, the art arriving in collectors’ wallets, working clocks, and experiments that let a room affect the image.",
  },
  {
    title: "Soul Scroll / Holy Roller", href: "/process/soul-scroll", credit: "Bård Ionson · Begun in 2017",
    image: "/soul-scroll-process/metal-at-cadaf.webp", alt: "The metal Soul Scroll prayer machine at CADAF Art Fair NYC",
    methods: "Wood and metal · Twitter · Speech and printing · On-chain prayer documents",
    text: "From the wooden Twitter prayer machine to a metal blockchain installation. Follow the original build posts, photographs, testing, gallery presentation, and prayer outputs.",
  },
  {
    title: "Making the Knights of the Apocalypse Gas Masks",
    href: "/news/making-of-knights-of-the-apocalypse-gas-masks",
    credit: "Bård Ionson",
    image: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/articles/making-of-knights-of-the-apocalypse-gas-masks/gasmask1bluegreen.jpg",
    alt: "Bård Ionson’s blue and green oscilloscope drawing of a gas mask",
    methods: "Ink and oscilloscope drawings · StyleGAN2 · Latent walks",
    text: "See how gas masks, clock faces, and my own drawings became training material for the morphing portraits in Knights of the Apocalypse.",
  },
];
const archive = [
  { title: "Scanning the Scanner", href: "/projects/scan", text: "Light, feedback, and the image-making device turned toward itself." },
  { title: "We Are Anarchy On Chain", href: "/projects/we-are-anarchy-on-chains", text: "Code, noise, and generative artwork that lives on the blockchain." },
];

export default function ProcessPage() {
  return <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
    <header className="max-w-3xl mb-12">
      <h1 className="text-5xl sm:text-6xl font-bold tracking-tighter mb-6">Process</h1>
      <p className="text-xl leading-relaxed text-white/75">How the work gets made: the photographs, experiments, tools, and decisions that lead from an experience to an artwork.</p>
      <p className="mt-5 text-lg leading-relaxed text-white/60">These case studies open the studio archive. Source images sit beside the systems they helped shape, with the changes, tests, and human choices along the way.</p>
    </header>
    <section aria-labelledby="case-studies-title" className="mb-16">
      <h2 id="case-studies-title" className="text-3xl font-serif mb-7">Case studies</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {studies.map(study => <Link key={study.href} href={study.href} className="group block glassmorphism rounded-2xl overflow-hidden hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          <div className="relative aspect-[4/3] bg-black/40"><Image src={study.image} alt={study.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" /></div>
          <div className="p-6 sm:p-8"><p className="text-sm text-primary mb-3">{study.credit}</p><h3 className="text-3xl font-serif mb-4 group-hover:text-primary">{study.title}</h3><p className="text-base leading-relaxed text-white/75 mb-5">{study.text}</p><p className="text-sm leading-relaxed text-white/55 mb-5">{study.methods}</p><span className="text-base text-primary underline underline-offset-4">Read the case study</span></div>
        </Link>)}
      </div>
    </section>
    <section aria-labelledby="studio-archive-title" className="border-t border-white/15 pt-10">
      <h2 id="studio-archive-title" className="text-3xl font-serif mb-6">Further studio histories</h2>
      <div className="divide-y divide-white/15">{archive.map(entry => <Link key={entry.href} href={entry.href} className="block py-6 group"><h3 className="text-xl font-semibold mb-2 group-hover:text-primary">{entry.title}</h3><p className="text-base text-white/65 leading-relaxed">{entry.text}</p></Link>)}</div>
    </section>
  </div>;
}
