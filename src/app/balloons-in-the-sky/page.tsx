import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CaseStudyGallery } from "./gallery";
import { imagesFor } from "./media";
import StudioCtaBand from "@/components/StudioCtaBand";

export const metadata: Metadata = {
  title: "Balloons In The Sky — A Case Study | Bård & Jennifer Ionson",
  description: "From photographs at the Albuquerque Balloon Fiesta to 15,000 curated balloon images, Latent Drift contract tests, and an interactive generative installation by Bård and Jennifer Ionson.",
  alternates: { canonical: "/balloons-in-the-sky" },
  openGraph: {
    title: "Balloons In The Sky — A Case Study | Bård & Jennifer Ionson",
    description: "From photographs at the Albuquerque Balloon Fiesta to 15,000 curated balloon images and an interactive generative installation.",
    url: "/balloons-in-the-sky",
    images: [{ url: "/balloons-case-study/jennifer-img_4587.webp", width: 1600, height: 1067, alt: "Balloons illuminated by their burners before dawn at the Albuquerque International Balloon Fiesta" }],
  },
};

const sections = [
  ["origins", "Where the idea began"], ["fieldwork", "Before the simulation"], ["photographs", "The photographs"],
  ["training", "Making the model"], ["latent-drift", "Latent Drift"],
  ["installation", "The installation"], ["artists", "The artists"],
];
const developments = [
  ["March 2026", "Giving the installation an owner", "The first contract work established an NFT deed, the installation’s revenue vault, and the individual artworks. Payment integration followed so the visitor’s purchase could connect to the on-chain system."],
  ["April 2026", "Making the whole cycle recoverable", "The software gained print queues, reprints, recovery handling, and visible payment balances. A completed image, a completed purchase, and a completed print had to stay connected even when a step failed."],
  ["May 2026", "Matching the moment on screen and paper", "Development added a visible screen freeze at the button press, print brightness and gamma adjustments, and more legible QR labels. These details shaped what a visitor could see, understand, and take away."],
  ["2026 · Lisbon", "Meeting an audience", "Presented with HASH Gallery at NFC Summit, the finished installation brought the generative stream, physical button, digital artwork, and printed image into one public encounter."],
];
const hardware = [
  ["Workstation", "Ubuntu Linux in a Fractal Design Terra case · 343 × 153 × 218 mm"],
  ["Processor & graphics", "AMD Ryzen 7 9700X · PNY NVIDIA RTX PRO 4000 Blackwell, 24 GB"],
  ["Memory & storage", "32 GB DDR5 RAM · 1 TB NVMe SSD"],
  ["Display", "75-inch display, shown in portrait orientation; panel and orientation can be adapted to the venue"],
  ["Generative image", "Custom StyleGAN · native portrait model output 512 × 1024 pixels, upscaled for exhibition display"],
  ["Interaction", "Physical red button connected to the workstation by USB"],
  ["Physical output", "Dye-sublimation photograph · DNP DP-QW410 in the published US hardware specification"],
  ["Digital output", "Individual 1/1 NFTs on Ethereum · separate installation and ownership-deed contracts"],
];
const trilogy = [
  { part: "Part I", title: "Painting With Fire", href: "/projects/painting-with-fire" },
  { part: "Part II", title: "Bones In The Sky", href: "/projects/sky-bones" },
  { part: "Part III", title: "Balloons In The Sky", href: "/balloons-in-the-sky" },
];

function SectionHeading({ children, eyebrow }: { children: React.ReactNode; eyebrow?: string }) {
  return <div className="mb-8">{eyebrow && <p className="text-sm uppercase tracking-widest text-primary mb-3">{eyebrow}</p>}<h2 className="text-3xl sm:text-4xl font-serif leading-tight">{children}</h2></div>;
}

export default function BalloonsInTheSkyPage() {
  const jennifer = imagesFor("jennifer");
  const film = imagesFor("film");
  const digitalSource = jennifer.filter(image => image.sourceFile === "IMG_5709.jpg");
  const filmSource = film.filter(image => image.sourceFile === "000162070033.jpg");
  return <article className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 max-w-6xl">
    <header className="grid lg:grid-cols-2 gap-10 items-center mb-12">
      <div>
        <p className="text-sm uppercase tracking-widest text-primary mb-5">Case study · The Simulation Trilogy, Part III</p>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tighter leading-[1.05] mb-5">Balloons In The Sky</h1>
        <p className="text-xl text-white/85 mb-5">Bård &amp; Jennifer Ionson</p>
        <p className="text-xl sm:text-2xl font-serif leading-relaxed text-white/80">From a morning in New Mexico to a living installation.</p>
        <p className="mt-5 text-lg text-white/65 leading-relaxed">A story of looking, choosing, and learning to carry a shared experience into photographs, code, a generative model, and another person’s hands.</p>
        <Link href="/news/art-award-2026-finalists" className="mt-6 inline-flex items-center gap-3 text-sm text-primary underline underline-offset-4">
          <Image src="/awards/art-award-2026-finalist-white.svg" alt=".ART Award 2026 finalist badge" width={54} height={54} unoptimized />.ART Award 2026 finalists
        </Link>
      </div>
      <figure>
        <img src="/balloons-case-study/jennifer-img_4587.webp" alt="Balloons illuminated by their burners before dawn at the Albuquerque International Balloon Fiesta" width={1600} height={1067} fetchPriority="high" className="w-full h-auto rounded-2xl" />
        <figcaption className="mt-3 text-sm text-white/60">The launch field before dawn. Photograph © Jennifer Ionson.</figcaption>
      </figure>
    </header>

    <nav aria-label="Case study sections" className="flex flex-wrap gap-x-6 gap-y-3 border-y border-white/15 py-5 mb-16 text-base text-white/75">
      {sections.map(([id, label]) => <a key={id} href={"#" + id} className="hover:text-primary underline-offset-4 hover:underline">{label}</a>)}
    </nav>

    <section id="origins" className="scroll-mt-24 mb-20">
      <SectionHeading eyebrow="An idea carried forward · early 2021">Where the idea began</SectionHeading>
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-white/75">
        <p>I began developing the idea for an artwork that could generate more art in early 2021, building on ideas from my earlier <Link href="/projects/soul-scroll-tech" className="text-primary underline underline-offset-4">Soul Scroll</Link> project. Soul Scroll explored the relationship between a physical machine, payment, and a performed response. I wanted to carry that relationship between a system and its audience into an installation that kept making new images.</p>
        <p>In a Mint Gold Dust interview published on August 4, 2021, I described a public installation running a model trained on my own photographs. Visitors would watch its changing images, press a button to choose a moment, and collect that image as an NFT. I also proposed making the model and installation itself an NFT, with revenue shared between its owner and the host venue to help support its operation.</p>
        <p>At that stage, I imagined photographing animal bones against the sky at Ghost Ranch as an homage to Georgia O’Keeffe. That proposal became a thread connecting <Link href="/projects/sky-bones" className="text-primary underline underline-offset-4">Bones In The Sky</Link> and, later, <em>Balloons In The Sky</em>, made with Jennifer. The imagery changed, while the central idea remained: a living stream of possibilities becomes a particular artwork through someone’s choice.</p>
        <p className="text-base"><a href="https://mintgolddust.podbean.com/e/episode-5-genesis-artist-bard-ionson/" className="text-primary underline underline-offset-4">Listen to the August 4, 2021 Mint Gold Dust interview</a><span className="block mt-2 text-white/60">The installation, visitor capture, and revenue-sharing proposal begins around 16:15; the bones and Ghost Ranch idea follows around 19:02.</span></p>
      </div>
    </section>

    <section id="fieldwork" className="scroll-mt-24 mb-20">
      <SectionHeading eyebrow="Albuquerque International Balloon Fiesta · October 2025">Before the simulation</SectionHeading>
      <div className="grid md:grid-cols-[1.5fr_1fr] gap-10 items-start">
        <div className="space-y-5 text-lg leading-relaxed text-white/75">
          <p>We got up before dawn each day to find parking and reach the launch field before the balloons rose. In the darkness, the burners lit the envelopes from within. The field became a gathering of colour and fire before it became a landscape of flight.</p>
          <p>Jennifer photographed the event digitally. I worked with 35mm half-frame film. We photographed from the ground, then joined the ascent ourselves. Looking down from the basket changed the scale of everything: the crowd, the fields of fabric, the city, and the river became parts of the same moving picture.</p>
          <p>On Wednesday, October 8, we launched at approximately <strong className="text-white">7:15 a.m.</strong> and landed around <strong className="text-white">8:40 a.m.</strong> New Mexico time. For about 85 minutes we were inside the experience that would become the work.</p>
          <blockquote className="border-l-2 border-primary pl-5 py-2 text-2xl font-serif text-white/90">A memento vitae. A reminder that you were alive.</blockquote>
          <p>The flight track records a path through the real landscape. The later generative stream follows a different kind of path: through images learned from those mornings. Both depend on movement, attention, and a moment that cannot be held for long.</p>
        </div>
        <CaseStudyGallery images={imagesFor("flight-map")} label="Balloon flight track" initialCount={1} frameAspect="3/4" />
      </div>
      <div className="mt-10 grid sm:grid-cols-2 gap-6" aria-label="Original field recordings">
        <figure>
          <video controls playsInline preload="metadata" poster="/balloons-case-study/launch-poster.webp" aria-label="Burner inflating a balloon before the October 8 flight" className="w-full h-[360px] sm:h-[420px] object-contain rounded-xl bg-black/50">
            <source src="/balloons-case-study/launch-2025-10-08.mp4" type="video/mp4" />
          </video>
          <figcaption className="mt-3 text-base text-white/75">Before launch, October 8, 2025. The burner brings a balloon to life.<span className="block mt-1 text-sm text-white/55">Original field recording from the artists’ archive.</span></figcaption>
        </figure>
        <figure>
          <video controls playsInline preload="metadata" poster="/balloons-case-study/basket-poster.webp" aria-label="A view from inside the balloon basket near the end of the October 8 flight" className="w-full h-[360px] sm:h-[420px] object-contain rounded-xl bg-black/50">
            <source src="/balloons-case-study/basket-2025-10-08.mp4" type="video/mp4" />
          </video>
          <figcaption className="mt-3 text-base text-white/75">Inside the basket near the end of the October 8 flight.<span className="block mt-1 text-sm text-white/55">Original field recording from the artists’ archive.</span></figcaption>
        </figure>
      </div>
    </section>

    <section id="photographs" className="scroll-mt-24 mb-20">
      <SectionHeading eyebrow="The source material">Two ways of seeing</SectionHeading>
      <p className="max-w-3xl text-lg leading-relaxed text-white/75 mb-10">Digital detail and colour sit beside the grain and texture of film. These photographs are the beginning of the model, and a body of work in their own right.</p>
      <div className="mb-14">
        <h3 className="text-2xl font-bold mb-3">Jennifer’s selected photographs</h3>
        <p className="text-base text-white/60 mb-6">Ten photographs from Jennifer’s own selects: the glow of launch, character balloons, and the view from the air.</p>
        <CaseStudyGallery images={jennifer} label="Jennifer Ionson selected photographs" />
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-3">Bård’s film photographs</h3>
        <p className="text-base text-white/60 mb-6">Eight selected 35mm half-frame photographs. The softness, grain, and shifts of colour belong to the film images themselves.</p>
        <CaseStudyGallery images={film} label="Bård Ionson film photographs" />
      </div>
      <div className="mt-10 border-l-2 border-primary/50 pl-5 max-w-3xl">
        <p className="text-base leading-relaxed text-white/70">We are developing these photographs as a possible print presentation and gallery exhibition. For photography and exhibition inquiries, <a href="mailto:Bard@bardIonson.com?subject=Balloons%20photography%20and%20exhibition%20inquiry" className="text-primary underline underline-offset-4">contact the studio</a>.</p>
      </div>
    </section>

    <section id="training" className="scroll-mt-24 mb-20">
      <SectionHeading eyebrow="Detection, cropping, and curation">Making the model</SectionHeading>
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-white/75 mb-10">
        <p>The source archive combined roughly 3,000 of Jennifer’s digital photographs with 700 of my film frames. A single photograph could contain a hundred balloons. I used AI object recognition to find balloons within each image and crop them into separate images, then curated the results into a training set of about <strong className="text-white">15,000 balloon images</strong>.</p>
        <p>The distinction matters: 3,700 source photographs became many more training images. The model was not simply trained on 3,700 untouched frames.</p>
        <p>I kept crops with enough detail to prepare them for the 1024-pixel processing I was using. I looked for bright colours and interesting character balloons. I also removed repeated appearances of the same balloons across different photographs and different days.</p>
        <p>The aim was a more even distribution of forms. If one balloon appeared again and again, it could dominate the model. Curation gave the eventual stream room for difference.</p>
        <blockquote className="border-l-2 border-primary pl-5 py-2 text-xl font-serif text-white/90">“The key was to get a uniform distribution so that all the balloons do not look the same when they are generated.”<span className="block mt-3 text-sm font-sans text-white/60">Bård Ionson</span></blockquote>
      </div>
      <div className="glassmorphism rounded-2xl p-5 sm:p-8 mb-8">
        <h3 className="text-2xl font-bold mb-6">From Jennifer’s photograph to training crops</h3>
        <div className="grid lg:grid-cols-2 gap-8">
          <CaseStudyGallery images={digitalSource} label="Jennifer original training-source photograph" initialCount={1} />
          <CaseStudyGallery images={imagesFor("digital-crops")} label="Actual digital training crops" initialCount={2} />
        </div>
      </div>
      <div className="glassmorphism rounded-2xl p-5 sm:p-8 mb-8">
        <h3 className="text-2xl font-bold mb-6">From a film frame to individual balloons</h3>
        <div className="grid lg:grid-cols-2 gap-8">
          <CaseStudyGallery images={filmSource} label="Bård original training-source film photograph" initialCount={1} />
          <CaseStudyGallery images={imagesFor("film-crops")} label="Actual film training crops" initialCount={4} />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-white/60">Saved crops from the actual training folders, shown beside their original photographs.</p>
      </div>
      <p className="max-w-3xl text-lg leading-relaxed text-white/75">A custom StyleGAN model learned from the curated images. Moving through its latent space produces new combinations of form, texture, and colour. The result keeps a connection to the photographs while moving beyond any single scene we saw.</p>
    </section>

    <section id="latent-drift" className="scroll-mt-24 mb-20">
      <SectionHeading eyebrow="Pre-production · 2026">Latent Drift: testing the system</SectionHeading>
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-white/75 mb-8">
        <p>Before the finished installation, I built a test project called <em>Latent Drift</em>. It used a separate pre-built model to test the software and smart contracts. The installation itself had an NFT deed, while the images it generated became individual NFTs.</p>
        <p>The difficult part was making the whole system agree about a purchase. Tests exposed missing pieces in how money was held inside the contract and allocated between artist, gallery, venue, and collector. I used the prototype to test credit-card purchases and check that the money reached the intended wallets.</p>
        <p>For these tests I raised StyleGAN’s truncation setting, psi, until the imagery became much more abstract. Saved prototype metadata records <strong className="text-white">psi = 2.0</strong> for the first two examples below. These images document the pre-production test system, made with a different model from the finished installation.</p>
      </div>
      <CaseStudyGallery images={imagesFor("prototype")} label="Latent Drift prototype test outputs" initialCount={3} columns={3} />
      <div className="flex flex-wrap gap-5 mt-6 text-base text-primary underline underline-offset-4">
        <a href="https://opensea.io/collection/latent-drift-527149787" target="_blank" rel="noreferrer">View the test collection on OpenSea</a>
        <a href="https://verse.works/series/latent-drift-by-bard-and-jennifer-ionson" target="_blank" rel="noreferrer">View Latent Drift on Verse</a>
      </div>
      <div className="mt-12 space-y-6">
        <h3 className="text-2xl font-bold">From tests to a public encounter</h3>
        <p className="text-base text-white/60">Development milestones recorded in the project’s Git history.</p>
        {developments.map(([date, title, text]) => <div key={date} className="grid sm:grid-cols-[150px_1fr] gap-3 sm:gap-8 border-t border-white/15 pt-6">
          <p className="text-base text-primary">{date}</p><div><h4 className="text-xl font-semibold mb-2">{title}</h4><p className="text-base leading-relaxed text-white/70 max-w-3xl">{text}</p></div>
        </div>)}
      </div>
    </section>

    <section id="installation" className="scroll-mt-24 mb-20">
      <SectionHeading eyebrow="The human signature">Choosing a moment</SectionHeading>
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-white/75 mb-8">
        <p>The installation keeps producing a changing stream of images. A visitor watches until something feels right, then presses the red button. That choice stops a moment in the flow and turns it into a particular work: a digital artifact and a physical photograph.</p>
        <p>The visitor’s decision is part of the work. The same attention that guided our cameras at the Fiesta is offered to someone standing in front of the screen. Within a world of possibilities, they find a moment that belongs to them.</p>
      </div>
      <figure className="mb-10">
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/40">
          <iframe src="https://player.vimeo.com/video/1201213359?badge=0&autopause=0" title="Balloons In The Sky installation film by Bård and Jennifer Ionson" loading="lazy" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen className="absolute inset-0 w-full h-full border-0" />
        </div>
        <figcaption className="mt-3 text-sm text-white/60">Balloons In The Sky, installation documentation. <a href="https://vimeo.com/1201213359" target="_blank" rel="noreferrer" className="underline underline-offset-4">Watch on Vimeo</a>.</figcaption>
      </figure>
      <div className="grid sm:grid-cols-2 gap-6 mb-12">
        {["IMG_5111%20copy.jpg", "IMG_5118.JPG"].map((file, index) => <figure key={file}>
          <img src={"https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/" + file} alt={index === 0 ? "The Balloons In The Sky display and red button at the Lisbon installation" : "Visitors encountering the Balloons In The Sky installation"} loading="lazy" className="w-full h-auto rounded-xl" />
          <figcaption className="mt-3 text-sm text-white/60">Balloons In The Sky, presented with HASH Gallery at NFC Summit, Lisbon, 2026.</figcaption>
        </figure>)}
      </div>
      <h3 className="text-2xl font-bold mb-5">The physical and digital instrument</h3>
      <p className="max-w-3xl text-base leading-relaxed text-white/65 mb-6">The hardware supports the encounter: a local generative computer, a large display, a tactile button, and a printer. This overview follows the published installation specification; display and printer configurations can vary by venue.</p>
      <dl className="border-t border-white/15 mb-6">{hardware.map(([label, value]) => <div key={label} className="grid sm:grid-cols-[190px_1fr] gap-2 sm:gap-8 border-b border-white/15 py-5"><dt className="font-semibold text-base">{label}</dt><dd className="text-base text-white/70 leading-relaxed">{value}</dd></div>)}</dl>
      <div className="flex flex-wrap gap-5 text-base text-primary underline underline-offset-4">
        <a href="https://www.inthesky.art/specs" target="_blank" rel="noreferrer">Read the installation specifications</a>
        <a href="https://www.inthesky.art/images/Balloons_In_The_Sky_Spec_Sheet.pdf" target="_blank" rel="noreferrer">Download the hardware spec sheet (PDF)</a>
      </div>
    </section>

    <section id="artists" className="scroll-mt-24 mb-16">
      <SectionHeading>The artists and the continuing practice</SectionHeading>
      <div className="grid md:grid-cols-[1fr_2fr] gap-8 items-start">
        <figure><img src="/balloons-case-study/jennifer-with-camera.webp" alt="Jennifer Ionson with her camera at the Balloon Fiesta" width={imagesFor("portrait")[0].width} height={imagesFor("portrait")[0].height} loading="lazy" className="w-full h-auto rounded-xl" /><figcaption className="mt-3 text-sm text-white/60">Jennifer Ionson, photographer and co-artist.</figcaption></figure>
        <div className="space-y-5 text-lg leading-relaxed text-white/75">
          <p>Bård Ionson, born in Denver, works across photography, code, generative models, painting, film, and electronic devices. His practice moves images between physical and digital forms, asking how perception and memory change along the way. He began creating art in 2012 and entered the NFT space in 2018.</p>
          <p>Jennifer Ionson is the photographer and co-artist of <em>Balloons In The Sky</em>. Her digital photographs bring the colours, forms, and scale of the Balloon Fiesta into the project. Alongside Bård’s half-frame film, they form a shared photographic archive, made both on the launch field and from a balloon in flight.</p>
          <p>For this collaboration, Bård developed the image-detection and curation process, generative model, and installation system. The photographs, the decisions about what the model should learn, and the visitor’s choice of a moment all contribute to the finished work. It is the third part of The Simulation Trilogy, following <em>Painting With Fire</em> and <em>Bones In The Sky</em>.</p>
          <Link href="/cv" className="inline-block text-primary underline underline-offset-4">View Bård’s full CV</Link>
        </div>
      </div>
    </section>

    <section aria-labelledby="trilogy-title" className="border-t border-white/15 pt-10 mb-12">
      <h2 id="trilogy-title" className="text-2xl font-bold mb-6">The Simulation Trilogy</h2>
      <div className="grid sm:grid-cols-3 gap-5">{trilogy.map(item => <Link key={item.href} href={item.href} className="glassmorphism rounded-xl p-6 hover:border-primary"><p className="text-sm text-white/55 mb-2">{item.part}</p><h3 className="text-xl font-semibold">{item.title}</h3></Link>)}</div>
    </section>

    <StudioCtaBand
      eyebrow="Collect or exhibit Balloons In The Sky"
      title="Host or acquire Balloons In The Sky for your venue or event"
      description="Available for single-event rentals, monthly venue placements, rent-to-own pilots, outright acquisition (including offline print-only configuration), or commercial print licensing."
      primaryAction={{ label: "Rent or Acquire This Installation", href: "/installations" }}
      secondaryAction={{ label: "Explore Print Licensing", href: "/licensing#balloons" }}
    />
    <div className="flex flex-wrap gap-4">
      <a href="https://www.inthesky.art/about" target="_blank" rel="noreferrer" className="rounded-full bg-primary hover:bg-primary-dark px-6 py-3 font-medium">Explore the project at inthesky.art</a>
      <a href="mailto:Bard@bardIonson.com?subject=Balloons%20In%20The%20Sky%20inquiry" className="rounded-full border border-white/25 px-6 py-3 hover:bg-white/10">Studio &amp; exhibition inquiries</a>
    </div>
  </article>;
}
