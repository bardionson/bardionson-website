import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudyGallery } from "@/app/balloons-in-the-sky/gallery";
import { digitalVariants, fieldwork, filmVariants, generatedFrame, installation, photographs, signedPrint, vanishingWorks } from "./media";
import { BONES_EXPERIENCE_URL } from "@/lib/microsites";

export const metadata: Metadata = {
  title: "Bones In The Sky — A Case Study | Bård Ionson",
  description: "How Bård Ionson’s bone photographs led to the live Bones In The Sky installation and the separately collected stills and videos of Vanishing Of The Genuine.",
  alternates: { canonical: "/projects/sky-bones" },
  openGraph: {
    title: "Bones In The Sky — A Case Study | Bård Ionson",
    description: "How Bård Ionson’s bone photographs led to the live Bones In The Sky installation and Vanishing Of The Genuine.",
    url: "/projects/sky-bones",
    images: [{ url: "/collect-art/bones-process.jpg", alt: "Bård Ionson photographing bones against the sky" }],
  },
};

const sections = [
  ["photographs", "The photographs"],
  ["training", "Training the model"],
  ["vanishing", "Vanishing Of The Genuine"],
  ["installation", "In Marfa"],
  ["prints", "The prints"],
];

const experienceUrl = BONES_EXPERIENCE_URL;
const studioUrl = "mailto:Bard@bardIonson.com?subject=Bones%20In%20The%20Sky%20inquiry";
const linkStyle = "text-primary underline underline-offset-4";
const copyStyle = "max-w-3xl space-y-5 text-lg leading-relaxed text-white/75";
const sectionStyle = "scroll-mt-24 mb-20";

export default function BonesInTheSkyPage() {
  const hero = photographs[0];
  return (
    <article className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-12 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-5 text-sm uppercase tracking-widest text-primary">Case study · The Simulation Trilogy, Part II</p>
          <h1 className="mb-5 text-5xl font-bold leading-[1.05] tracking-tighter sm:text-6xl">Bones In The Sky</h1>
          <p className="mb-5 text-xl text-white/85">Bård Ionson</p>
          <p className="font-serif text-xl leading-relaxed text-white/80 sm:text-2xl">From animal bones photographed against the sky to a frame chosen by hand and printed on paper.</p>
          <p className="mt-5 text-lg leading-relaxed text-white/65">An interactive generative installation presented at the Artist Fair during Art Blocks Marfa Weekend in October 2025. The same photographic archive also led to the finished stills and videos of <em>Vanishing Of The Genuine</em>.</p>
        </div>
        <figure>
          <img src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} fetchPriority="high" className="mx-auto max-h-[510px] w-full rounded-2xl object-contain" />
          <figcaption className="mt-3 text-center text-sm text-white/60">{hero.caption} {hero.credit}.</figcaption>
        </figure>
      </header>

      <nav aria-label="Case study sections" className="mb-16 flex flex-wrap gap-x-6 gap-y-3 border-y border-white/15 py-5 text-base text-white/75">
        {sections.map(([id, label]) => (
          <a key={id} href={"#" + id} className="underline-offset-4 hover:text-primary hover:underline">{label}</a>
        ))}
      </nav>

      <section id="photographs" className={sectionStyle}>
        <h2 className="mb-8 font-serif text-3xl leading-tight sm:text-4xl">Photographing bones against the sky</h2>
        <div className="mb-10 grid items-start gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className={copyStyle}>
            <p>I began developing <em>Bones In The Sky</em> in early 2021, building on ideas from my earlier <Link href="/projects/soul-scroll-tech" className={linkStyle}>Soul Scroll</Link> project and thinking about Georgia O’Keeffe’s paintings of bones against the New Mexico sky. One reason for my trip to New Mexico was to see her house. I imagined taking my own bone photographs at Ghost Ranch.</p>
            <p>When a possible gallery show gave me a reason to make the photographs sooner, I gathered animal bones and began photographing them against the sky in my own backyard. The show fell through, and I kept making the work.</p>
            <p>I made most of the photographs on film. On my phone, I used Dehancer to give digital photographs the look of different film stocks, including Kodak Gold. I wanted to see what would happen when StyleGAN encountered film grain as part of the material it learned from.</p>
            <p>After developing the film, I scanned the frames and used Photoshop to remove the filament that held the bones in place. That removal let the photographed objects appear suspended in the sky.</p>
          </div>
          <CaseStudyGallery images={[fieldwork]} label="Photographing the bones" initialCount={1} frameAspect="3/4" />
        </div>
        <h3 className="mb-6 text-2xl font-bold">Selected source photographs</h3>
        <CaseStudyGallery images={photographs} label="Original film and digital bone photographs" />
      </section>

      <section id="training" className={sectionStyle}>
        <h2 className="mb-8 font-serif text-3xl leading-tight sm:text-4xl">Training the model</h2>
        <div className="grid items-start gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className={copyStyle}>
            <p>I trained a StyleGAN model on the photographs. I was interested in what would carry over from the material I had put in front of the camera, from a bone’s silhouette against open sky to the grain in a film frame. The model generated unfamiliar forms from that photographic material.</p>
            <p>The installation moves continuously through the model’s latent space. Along this path, one generated image gives way to another and the forms change shape against an artificial sky. The frame someone sees depends on when they look.</p>
            <a href={experienceUrl} className={linkStyle}>Open the generative project</a>
          </div>
          <CaseStudyGallery images={[generatedFrame]} label="Generated frame shown in Marfa" initialCount={1} />
        </div>
        <div className="glassmorphism mt-10 rounded-2xl p-5 sm:p-8">
          <h3 className="mb-3 text-2xl font-bold">Variants from the training folder</h3>
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-white/70">The saved files show different colour treatments of the digital <em>Deer Leg</em> and different framings of the film photograph <em>Leg</em>. Compare them with the source photographs above.</p>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h4 className="mb-4 text-lg font-semibold">Digital colour treatments</h4>
              <CaseStudyGallery images={digitalVariants} label="Digital training-folder variants" />
            </div>
            <div>
              <h4 className="mb-4 text-lg font-semibold">Film crop variations</h4>
              <CaseStudyGallery images={filmVariants} label="Film training-folder variants" />
            </div>
          </div>
        </div>
      </section>

      <section id="vanishing" className={sectionStyle}>
        <p className="mb-3 text-sm uppercase tracking-widest text-primary">One photographic archive, two bodies of work</p>
        <h2 className="mb-8 font-serif text-3xl leading-tight sm:text-4xl">Vanishing Of The Genuine</h2>
        <div className={copyStyle + " mb-8"}>
          <p>I used the same film and digital source photographs to train different models and explore different visual directions. The process led to two distinct ways of making and experiencing the art.</p>
        </div>
        <div className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="glassmorphism rounded-2xl p-6 sm:p-8">
            <p className="mb-3 text-sm text-primary">Live installation</p>
            <h3 className="mb-4 text-2xl font-semibold">Bones In The Sky</h3>
            <p className="leading-relaxed text-white/75">The model generates a changing stream in real time. A visitor presses the physical button, chooses a frame, and receives a print. Their moment of attention shapes the artwork they take away.</p>
          </div>
          <div className="glassmorphism rounded-2xl p-6 sm:p-8">
            <p className="mb-3 text-sm text-primary">Artist-selected 1/1 works</p>
            <h3 className="mb-4 text-2xl font-semibold">Vanishing Of The Genuine</h3>
            <p className="leading-relaxed text-white/75">I produced and selected finished still images and videos from the models to tell a story or develop a concept. Each is a fixed artwork, collected as an individual 1/1 and sold separately from the live installation.</p>
          </div>
        </div>
        <div className={copyStyle + " mb-8"}>
          <p>For <em>Vanishing Of The Genuine</em>, I worked with models including StyleGAN 2 and Stable Diffusion LoRA. <em>Bone Flag</em> is a finished StyleGAN 2 video; <em>Holy Skull Of God</em> is a still generated with a Stable Diffusion LoRA model. Choosing an image or shaping a video let me give each work its own direction.</p>
          <p>The movement from a real bone to a photograph, an edited scan, and a model-generated image became part of the subject. Alongside O’Keeffe’s influence, Jean Baudrillard’s ideas about simulation and hyperreality helped me question what remains of the original object as its representations acquire lives of their own.</p>
        </div>
        <CaseStudyGallery itemLabel="image" images={vanishingWorks} label="Selected Vanishing Of The Genuine works" initialCount={2} />
        <p className="mt-4 text-sm leading-relaxed text-white/60">The <em>Bone Flag</em> image above is a still preview. The completed video can be viewed through its collection.</p>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-base">
          <a href="https://www.transient.xyz/nfts/ethereum/0xe3bd98d93438e4c6e4b5908bd518cd5618857c65" className={linkStyle}>Explore the 1/1 stills</a>
          <a href="https://www.transient.xyz/nfts/ethereum/0x787f1a337ad0a4c5641bbc0b81ceb5123130b771" className={linkStyle}>Explore the 1/1 videos</a>
        </div>
      </section>

      <section id="installation" className={sectionStyle}>
        <h2 className="mb-8 font-serif text-3xl leading-tight sm:text-4xl">A decision in front of the screen</h2>
        <p className={copyStyle + " mb-8"}>At the Artist Fair at Saint George Hall in Marfa on October 18, 2025, a large display, a physical button, and an archival printer brought the model into the room.</p>
        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          <div className="glassmorphism rounded-xl p-5"><h3 className="mb-2 text-xl font-semibold">Watch</h3><p className="leading-relaxed text-white/70">Bone-like shapes change as the model moves from frame to frame.</p></div>
          <div className="glassmorphism rounded-xl p-5"><h3 className="mb-2 text-xl font-semibold">Capture</h3><p className="leading-relaxed text-white/70">A visitor presses the button to choose a single frame from the stream.</p></div>
          <div className="glassmorphism rounded-xl p-5"><h3 className="mb-2 text-xl font-semibold">Print</h3><p className="leading-relaxed text-white/70">The selected image becomes a signed print the visitor can take away.</p></div>
        </div>
        <div className="max-w-3xl">
          <CaseStudyGallery images={[installation]} label="Documentation from the Marfa installation" initialCount={1} />
        </div>
        <p className="mt-6 text-base text-white/65"><a href="https://www.artblocks.io/articles/art-blocks-marfa-weekend-2025" className={linkStyle}>Art Blocks Marfa Weekend program</a></p>
      </section>

      <section id="prints" className={sectionStyle}>
        <h2 className="mb-8 font-serif text-3xl leading-tight sm:text-4xl">From a frame to a print</h2>
        <div className="mb-10 grid items-start gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className={copyStyle}>
            <p>The visitor makes a decision much like a photographer releasing the shutter. Many images pass on the screen, and the print records the one they chose. The signed sheet carried a key the visitor could use to mint that particular image as a digital artwork.</p>
            <p>I had imagined the installation itself as an NFT that could generate NFTs. What took shape in Marfa was a work that generated images, invited visitors to choose one, and made that choice printable and mintable. The larger idea of an installation embodied in an NFT was still taking form.</p>
            <p>In my Mint Gold Dust interview published on August 4, 2021, I described the planned visitor capture, the installation itself as an NFT, and revenue sharing to support its owner and host venue. Later in the conversation, I explained the idea of photographing bones at Ghost Ranch. It was a proposal still to be built. <Link href="/balloons-in-the-sky#origins" className={linkStyle}>Follow the idea into Balloons In The Sky</Link>.</p>
            <p className="text-base"><a href="https://mintgolddust.podbean.com/e/episode-5-genesis-artist-bard-ionson/" className={linkStyle}>Listen to the August 4, 2021 Mint Gold Dust interview</a><span className="block mt-2 text-white/60">Installation proposal around 16:15; bones and Ghost Ranch around 19:02.</span></p>
            <p>For inquiries about individual photographs or generated prints, see the studio collection page or contact the studio directly.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/collect/bones-in-the-sky" className="rounded-full bg-primary px-6 py-3 text-base font-medium text-white hover:bg-primary-dark">Physical print inquiries</Link>
              <Link href="/installations" className="rounded-full border border-white/25 px-6 py-3 text-base hover:bg-white/10">Rent or acquire this installation</Link>
              <a href={studioUrl} className="rounded-full border border-white/25 px-6 py-3 text-base hover:bg-white/10">Contact the studio</a>
            </div>
          </div>
          <CaseStudyGallery images={[signedPrint]} label="Signed installation print detail" initialCount={1} />
        </div>
      </section>

      <section aria-labelledby="trilogy-title" className="border-t border-white/15 pt-10">
        <h2 id="trilogy-title" className="mb-6 text-2xl font-bold">The Simulation Trilogy</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Link href="/projects/painting-with-fire" className="glassmorphism rounded-xl p-6 hover:border-primary"><p className="mb-2 text-sm text-white/55">Part I</p><h3 className="text-xl font-semibold">Painting With Fire</h3></Link>
          <Link href="/balloons-in-the-sky" className="glassmorphism rounded-xl p-6 hover:border-primary"><p className="mb-2 text-sm text-white/55">Part III</p><h3 className="text-xl font-semibold">Balloons In The Sky</h3></Link>
        </div>
      </section>
    </article>
  );
}
