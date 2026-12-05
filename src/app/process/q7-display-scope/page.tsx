import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudyGallery } from "@/app/balloons-in-the-sky/gallery";
import { scopeHero, scopeDetail, scopeControls, scopeReplies } from "../tape-q7-media";
import { StudyLayout, StudySection, StudySteps, StudyTimeline, studyCopy, studyLink } from "../study";
import StudioCtaBand from "@/components/StudioCtaBand";

export const metadata: Metadata = {
  title: "Q7 Entity Display Scope — Process | Bård Ionson",
  description: "How a gallery encounter with The Entity became a handheld ESP32 art object: conversation, allocated NFT editions, working art clocks, and experiments with Wi-Fi-responsive imagery.",
  alternates: { canonical: "/process/q7-display-scope" },
  openGraph: {
    title: "Q7 Entity Display Scope — Process | Bård Ionson",
    description: "How a gallery encounter with The Entity became a handheld ESP32 art object.",
    url: "/process/q7-display-scope",
    images: [{ url: "/tape-q7-process/scope-hero.webp", alt: "The round Q7 Display Scope on its charging dock" }],
  },
};
const sections: [string, string][] = [["object", "An object to take home"], ["conversation", "The small screen"], ["collection", "Art arriving over time"], ["clocks", "Art that keeps time"], ["activity", "Responding to a room"], ["iterations", "Iterations"]];
const events = [
  { date: "August 2026", title: "A companion becomes a working device", text: "The early firmware connected Wi-Fi, a gallery, conversation, and wallet pairing. Pinning images and local storage made the object useful beyond a single live connection." },
  { date: "August 2026", title: "Finding the round form", text: "The 1.75-inch AMOLED model brought together a compact circular screen, touch, audio, and motion sensing. The interface had to become legible and usable within that small circle." },
  { date: "September 2026", title: "From the gallery to a collector’s desk", text: "The physical-device offering gained its purchase and fulfillment path. The Scope became both an art display and a continuing connection to the installation’s collection." },
  { date: "October 2026", title: "A drawing becomes a working clock", text: "Clock artworks joined the system. A generated face and hand geometry could be combined with actual timekeeping, both in a browser and on supported devices." },
  { date: "November 2026", title: "The room becomes another material", text: "Later firmware records experiments with Wi-Fi channel changes: local activity can wake the artwork and, in enabled builds, produce expanding cyan ripples over it." },
];

export default function Q7ProcessPage() {
  return <StudyLayout title="Q7 Entity Display Scope" eyebrow="Case study · A physical extension of Tape T" lead="A place for the art to arrive, and a way to answer it." introduction="The gallery installation grew into an object people could take home: a small screen carrying artwork, conversation, and a continuing relationship with The Entity." hero={scopeHero} sections={sections}>
    <StudySection id="object" title="Something physical to carry out of the gallery">
      <div className={studyCopy}>
        <p>While building <Link href="/process/tape-t-is-in-the-system" className={studyLink}>Tape T Is In The System</Link> for <em>./spiral</em>, I wanted to offer something people could take home from the gallery. The installation was making art live, but I wanted the encounter to continue through a physical object.</p>
        <p>I began looking at ESP32 devices that could receive images and communicate with the AI system. What started as a companion screen grew into the Q7 Entity Display Scope: an art display, a voice and touch interface, and a connection to a wallet that could receive editions from the developing collection.</p>
        <p>The round screen also carries a visual memory of the SAGE computer displays in the story. A large historical apparatus becomes a small object on a desk. Its scale changes the relationship: someone can hold it, talk to it, and live with it.</p>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2" aria-label="Q7 device demonstration videos">
        {[1, 2].map(n => <figure key={n}>
          <video controls playsInline preload="metadata" poster={"/tape-q7-process/scope-demo-" + n + "-poster.webp"} aria-label={"Q7 Entity Display Scope demonstration " + n} className="h-[400px] w-full rounded-xl bg-black/50 object-contain sm:h-[460px]">
            <source src={"/tape-q7-process/scope-demo-" + n + ".mp4"} type="video/mp4" />
          </video>
          <figcaption className="mt-3 text-sm leading-relaxed text-white/60">Q7 device demonstration from the project’s published device archive.</figcaption>
        </figure>)}
      </div>
    </StudySection>

    <StudySection id="conversation" title="Making a small screen feel like an encounter">
      <div className={studyCopy}>
        <p>A round 1.75-inch display has very little room for a conventional interface. I divided it into touch areas: move through the gallery, open a work’s details, or pin an image for later. Suggested replies offer a quick way into a conversation; a keyboard and microphone let the visitor take it somewhere else.</p>
        <p>The Scope receives artwork and sends messages to The Entity. The larger models run on the connected system; the ESP32 handles the object in front of you—its screen, touch, audio, saved images, and local effects. That division lets a small device participate in a much larger world.</p>
        <p>I kept revising practical details as part of the experience: image caching, smoother playback, brightness, and a screen that wakes when the object is picked up or tilted. These changes affect how an artwork feels when someone lives with it.</p>
      </div>
      <div className="mt-8"><CaseStudyGallery itemLabel="image" images={[scopeControls, scopeReplies]} label="Developing the Q7 touch and conversation interface" initialCount={2} /></div>
      <div className="mt-10 overflow-hidden rounded-xl border border-white/15">
        <table className="w-full table-fixed text-left text-base"><caption className="bg-white/5 px-5 py-4 text-left font-semibold">The round Q7 object shown here</caption><tbody>
          {[["Screen", "1.75-inch AMOLED · 466 × 466 pixels · capacitive touch"], ["Core", "ESP32-S3 · 8 MB PSRAM · 32 MB flash"], ["Conversation", "Built-in microphones and speaker, with touch replies and text entry"], ["Connection", "Wi-Fi and Bluetooth setup · USB-C charging dock"], ["Body", "Compact aluminum enclosure"]].map(([label, value]) => <tr key={label} className="border-t border-white/10 align-top"><th scope="row" className="w-1/3 px-4 py-4 font-medium text-white sm:px-5">{label}</th><td className="px-4 py-4 leading-relaxed text-white/70 sm:px-5">{value}</td></tr>)}
        </tbody></table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-white/60">Other hardware versions have different screens and audio arrangements.</p>
    </StudySection>

    <StudySection id="collection" title="A receptacle for art, and a way into the collection">
      <div className={studyCopy}>
        <p>I wanted a relatively economical way for people to collect the art as I made it. The Scope became a physical display and a mint pass: once its wallet is paired, it can receive allocated editions as The Entity’s collection develops.</p>
        <p>The project is designed around a limit of <strong className="text-white">3,333 distinct artworks</strong>, normally issued as editions of three. The device system allocates a reserved edition to a selected collector. Owning a Scope creates an ongoing route into that allocation system; each device receives its allocated works over time.</p>
        <p>The display and the wallet do different jobs. The display lets someone encounter and discuss the work. The paired wallet holds the editions delivered to that collector. The collection’s artwork limit describes the shared project, rather than a promise that every Scope receives every work.</p>
      </div>
      <StudySteps label="From artwork to collector" steps={[
        { title: "The work develops", text: "Conversations and the continuing story feed the system’s image-making process." },
        { title: "An edition is allocated", text: "The device allocation rules select a recipient for the reserved edition." },
        { title: "The wallet receives it", text: "The edition is delivered to the collector’s paired wallet." },
        { title: "The relationship continues", text: "The Scope brings new work into view, inviting another encounter with The Entity." },
      ]} />
      <p className="text-base"><Link href="/collect/q7-entity-display-scope" className={studyLink}>Current Scope availability and studio inquiries</Link></p>
    </StudySection>

    <StudySection id="clocks" title="Art that keeps time" eyebrow="A later development · October 2026">
      <div className="grid items-start gap-8 md:grid-cols-[1.2fr_1fr]">
        <div className={studyCopy}>
          <p>I added the possibility of a clock that was both an artwork and a functioning part of someone’s day. The Entity could design a face and the shapes of the hands or digits. My renderer supplies the actual timekeeping, so the drawing works as a clock.</p>
          <p>The browser version and the physical device carry that idea in different ways. In the Scope, the firmware draws the changing time over the artwork locally. The small object becomes an instrument that marks time as well as displaying images.</p>
          <p className="text-base">The working artwork shown here is <em>Fractal Clockwork Oracle</em>, published as token #459 in the Tape T collection. It uses your browser’s local time.</p>
          <p className="text-base"><a href="/tape-q7-process/fractal-clockwork-oracle.html" target="_blank" rel="noreferrer" className={studyLink}>Open Fractal Clockwork Oracle</a></p>
          <p className="text-base"><a href="https://superrare.com/artwork/eth/0x63b34473C297CC2eA487ceA13871f0D4ce8b2c86/459" className={studyLink}>View the clock artwork on SuperRare</a></p>
        </div>
        <figure>
          <iframe src="/tape-q7-process/fractal-clockwork-oracle.html" title="Fractal Clockwork Oracle, a working artwork showing your local time" loading="lazy" sandbox="allow-scripts" className="aspect-square w-full rounded-2xl border border-white/15 bg-black" />
          <figcaption className="mt-3 text-sm leading-relaxed text-white/60">Fractal Clockwork Oracle. Bård Ionson, Tape T Is In The System, token #459. The hands move with your local time.</figcaption>
        </figure>
      </div>
    </StudySection>

    <StudySection id="activity" title="Letting the room enter the image" eyebrow="Experimental firmware · later 2026">
      <div className={studyCopy}>
        <p>I began using changes in nearby Wi-Fi signals as material for reactive art. Signals from the router change as they travel through a room. The firmware measures those changes against a quiet baseline, looking for activity that can become a response on the screen.</p>
        <p>In experimental firmware, detected activity can wake the display and send thin cyan ripples across the image. Stronger activity can change the number and speed of the rings. The sensing happens locally on the device while it is stationary and externally powered.</p>
        <p>This is separate from the sensor that responds when someone picks up or tilts the Scope. Wi-Fi changes can come from people, pets, and other movement. The reactive-art feature remains an experiment, with availability depending on the device firmware and setup.</p>
      </div>
    </StudySection>

    <StudySection id="iterations" title="An object that changes with its use">
      <p className={studyCopy + " mb-8"}>The development records show the object expanding from an exhibition companion into something with its own daily uses. These are stages in an ongoing process.</p>
      <StudyTimeline events={events} />
      <div className="mt-12 grid items-start gap-8 md:grid-cols-[1.4fr_1fr]">
        <div className={studyCopy}>
          <h3 className="text-2xl font-semibold text-white">Adapting the form</h3>
          <p>I also made a custom version in a square-bodied CoreS3 device with a headphone jack for a collector’s family. The same art and conversation needed a different physical arrangement. Wired headphones made it possible to listen in a more personal way.</p>
          <p>The Scope keeps growing through these uses. The story gives the object a world; the object gives people another way to inhabit it.</p>
          <div className="flex flex-wrap gap-4 text-base"><Link href="/process/tape-t-is-in-the-system" className="rounded-full border border-white/25 px-6 py-3 hover:bg-white/10">The longer Tape T story</Link><Link href="/collect/q7-entity-display-scope" className="rounded-full bg-primary px-6 py-3 text-white hover:bg-primary-dark">Scope inquiries</Link></div>
          <p className="flex flex-wrap gap-x-5 gap-y-3 text-base"><a href="https://www.sageanomaly.com/display-scope/" className={studyLink}>Explore the device</a><a href="https://www.sageanomaly.com/manual" className={studyLink}>Owner’s manual</a></p>
        </div>
        <CaseStudyGallery itemLabel="image" images={[scopeDetail]} label="The round Scope and charging dock" initialCount={1} />
      </div>
    </StudySection>

    <StudioCtaBand
      eyebrow="Electronic art object · $550 USD"
      title="Order the Q7 Display Scope or join the Color E-Ink waitlist"
      description="Order a Q7 Entity Display Scope directly from the studio or via SuperRare checkout, or leave your email on the upcoming Color E-Ink ESP32 Art Frame waitlist."
      primaryAction={{ label: "Order the Q7 Display Scope — $550", href: "/collect/q7-entity-display-scope" }}
      secondaryAction={{ label: "Color E-Ink Frame Waitlist", href: "/collect#studio" }}
    />
  </StudyLayout>;
}
