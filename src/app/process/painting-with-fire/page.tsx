import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudyGallery } from "@/app/balloons-in-the-sky/gallery";
import { StudyLayout, StudySection, studyCopy, studyLink } from "../study";
import { dcganTraining, hero, styleganTraining, trainingSources } from "./media";
import { GanHistory, HistoricEventExamples } from "./history";

export const metadata: Metadata = {
  title: "Painting With Fire: A History in GANs — Process | Bård Ionson",
  description: "How Bård Ionson brought vintage GAN models back into use, followed their changing images of fire during training, and pushed DCGAN to larger image sizes.",
  alternates: { canonical: "https://www.bardionson.com/process/painting-with-fire" },
};

const sections: [string, string][] = [
  ["legacy-models", "Getting the old models running"],
  ["training", "What the models saw as fire"],
  ["dcgan", "Pushing DCGAN to larger images"],
  ["timeline", "A history inside the artwork"],
];

export default function PaintingWithFireProcessPage() {
  return (
    <StudyLayout
      title="Painting With Fire: A History in GANs"
      eyebrow="Case study · The Simulation Trilogy, Part I"
      lead="I wanted to tell the history of GANs by using them."
      introduction="I brought old models back into use and worked with fire across fourteen of them. Fire gave me a subject I could return to as the technology changed. I could see how differently each model represented it, especially while it was still learning."
      hero={hero}
      sections={sections}
    >
      <StudySection id="legacy-models" title="Getting the old models running again">
        <div className={studyCopy}>
          <p>I first got Robbie Barrat’s Art-DCGAN running on an AWS instance in 2018. It worked with 128 × 128 images. I cut my oscilloscope animations into about 20,000 frames and used them to train my first model. Some of the images from that run became my earliest works on SuperRare.</p>
          <p>For <em>Painting With Fire</em>, I went back to that generation of tools and worked through later ones, including Pix2Pix and several generations of StyleGAN. The collection also draws on BiGAN, BigGAN, AttnGAN, and Playform’s aiCAN. Getting legacy models to run again was part of making the work. It let me revisit the history through the software itself and see what each approach could do with fire.</p>
          <p><Link href="/news/bards-ai-artistic-journey" className={studyLink}>How I got started with Art-DCGAN</Link></p>
        </div>
      </StudySection>

      <StudySection id="training" title="What the models saw as fire">
        <div className={studyCopy}>
          <p>I gathered fire from photographs and video, oscilloscope drawings, earlier artworks, public-domain images, and material people sent me. Then I watched what happened during training. In the early images, fire could appear as a patch of color, a texture, or a shape without a recognizable flame. A run could start to make convincing fire, lose it, and find a different kind of fire later.</p>
          <p>I saved images along the way. Seen together, those images show what the finished flame leaves out. The Pix2Pix recordings capture several stages of one run. The DCGAN and StyleGAN3 grids below let you compare stages from two different training runs. The abstract images were part of what I was looking for.</p>
        </div>
        <div className="mt-8">
          <CaseStudyGallery images={trainingSources} label="Fire training sources" itemLabel="image" />
        </div>
        <ol aria-label="From source images to artwork" className="my-8 grid gap-3 sm:grid-cols-4">
          {["Gather photographs and drawings", "Train a model on fire", "Save samples during training", "Select artwork and add a historic event"].map((step, index) => (
            <li key={step} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-relaxed text-white/75">
              {index > 0 && <span aria-hidden="true" className="text-primary"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>}
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-8 space-y-8">
          <CaseStudyGallery images={dcganTraining} label="DCGAN training samples" itemLabel="image" />
          <CaseStudyGallery images={styleganTraining} label="StyleGAN3 fire training samples" itemLabel="image" />
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {[1, 46].map(epoch => (
            <figure key={epoch}>
              <video controls playsInline preload="metadata" aria-label={"Pix2Pix fire experiment, epoch " + epoch} className="w-full rounded-xl bg-black">
                <source src={"/painting-with-fire-process/pix2pix-epoch-" + epoch + ".mp4"} type="video/mp4" />
              </video>
              <figcaption className="mt-3 text-sm text-white/65">Pix2Pix fire experiment, an excerpt from epoch {epoch}.</figcaption>
            </figure>
          ))}
        </div>
      </StudySection>

      <StudySection id="dcgan" title="Pushing DCGAN to larger images">
        <div className={studyCopy}>
          <p>I wanted to see how far I could push DCGAN beyond the image sizes people had worked with when GPU power was more limited. I modified both sides of DCGAN before training. I added an upsampling stage to the generator and a downsampling stage to the discriminator so the model could train on and generate larger images directly.</p>
          <p>The 128-pixel version shows the change from the 64-pixel version. The studio archive also includes saved results from experiments at 256 and 512 pixels.</p>
          <p>I also used a technique I called <em>Forced Oversize</em>. It brought multiple fires together in a larger image, where the forms could overlap and lose their alignment. A separate experiment with a bug in the generator changed how the image was sized and produced another kind of fire.</p>
        </div>
      </StudySection>

      <StudySection id="timeline" title="A history of the models and the people who used them">
        <div className={studyCopy}>
          <p>Each of the 200 finished works carries a <em>Historic Event</em> in its metadata, linking it to a moment in GAN history. I wanted to credit the people who built the models and the artists who put them to work. Some pieces also carry an Artist Tribute trait. The images tell that history in their own way. Follow a few stages of training and you can see one model begin to make fire, then see another model arrive at something different.</p>
        </div>
        <GanHistory />
        <h3 className="mt-12 font-serif text-2xl">Three works and the histories they carry</h3>
        <HistoricEventExamples />
        <div className={studyCopy + " mt-8"}>
          <ul className="space-y-3">
            <li><Link href="/projects/painting-with-fire" className={studyLink}>Original project archive and GAN timeline</Link></li>
            <li><a href="https://www.sovrn.art/curated/painting-with-fire/" className={studyLink}>The collection and curatorial essay at Sovrn Art</a></li>
            <li><Link href="/news/why-fire-and-nakedness" className={studyLink}>Continuing with fire in Naked Flames</Link></li>
          </ul>
        </div>
      </StudySection>
    </StudyLayout>
  );
}
