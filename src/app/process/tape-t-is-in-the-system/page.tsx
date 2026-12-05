import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudyGallery } from "@/app/balloons-in-the-sky/gallery";
import { earlyStudies, publishedWorks, publishedWorkLinks, scopeDetail, scopeListening } from "../tape-q7-media";
import { StudyLayout, StudySection, StudySteps, StudyTimeline, studyCopy, studyLink } from "../study";
import StudioCtaBand from "@/components/StudioCtaBand";

export const metadata: Metadata = {
  title: "Tape T Is In The System — Process | Bård Ionson",
  description: "A continuing exchange between story and art since 2018: how SAGE Anomaly grew into Tape T Is In The System, conversational agents, a live gallery installation, and the Q7 Display Scope.",
  alternates: { canonical: "/process/tape-t-is-in-the-system" },
  openGraph: {
    title: "Tape T Is In The System — Process | Bård Ionson",
    description: "How SAGE Anomaly grew into Tape T Is In The System, conversational agents, a live gallery installation, and the Q7 Display Scope.",
    url: "/process/tape-t-is-in-the-system",
    images: [{ url: "/tape-q7-process/digital-cathedral.webp", alt: "Digital Cathedral of Fractured Prayers, a code-drawn Tape T artwork" }],
  },
};
const sections: [string, string][] = [["story", "Story and image"], ["spiral", "The spiral brief"], ["agents", "Giving the agents a voice"], ["iterations", "Iterations"], ["continuation", "Beyond the gallery"]];
const events = [
  { date: "2018 onward", title: "The story and the art keep changing each other", text: "I began writing SAGE Anomaly in 2018. Images grew from the fiction; the images then suggested new events, characters, and passages. This continuing exchange is my longest-running artistic process." },
  { date: "2019 · Miami", title: "An early physical presentation", text: "Some of the first SAGE Anomaly works I presented physically appeared in the group presentation at CADAF Miami. The developing fiction was already moving from images on a screen into a shared exhibition space." },
  { date: "July 2026", title: "Characters become agents", text: "Development brought together art-making tools, changing personas, a three-agent Council, and a gallery display. The written world became material the agents could work with in conversation." },
  { date: "Late July 2026", title: "Breaking a repetitive conversation", text: "The agents were falling back on familiar exchanges. I changed how fresh conversations began so a new encounter could develop its own direction instead of recycling earlier dialogue." },
  { date: "August 2026", title: "Drawing becomes a central medium", text: "The system gained a SuperRare Studio gallery and a physical companion. Code-drawn SVG became the default art medium, with image and video tools available when enabled and appropriate to the work." },
  { date: "September 2026", title: "The Entity meets a gallery audience", text: "Tape T Is In The System was presented in ./spiral at Fondazione Aversano in New York. The screen, conversation interface, generated artworks, and take-home object became parts of one encounter." },
];

export default function TapeTProcessPage() {
  return <StudyLayout title="Tape T Is In The System" eyebrow="Case study · SAGE Anomaly, 2018–ongoing" lead="I write a story, make art from it, and let the art lead me back into the story." introduction="My longest-running process moves between fiction, images, code, and new encounters. The live agent installation is a recent form of that continuing exchange." hero={publishedWorks[0]} sections={sections}>
    <StudySection id="story" title="A story that keeps making more art" eyebrow="SAGE Anomaly · since 2018">
      <div className={studyCopy}>
        <p>I began writing <em>SAGE Anomaly</em> in 2018. It grew into a short novel and a world of artworks. I would write part of the story, make images from it, and discover something in those images that led to another part of the story. The process keeps returning to its own material, carrying something new with each return.</p>
        <p>In the fiction, The Entity is an artificial intelligence from the future, reaching back through computer networks. The Cold War SAGE system becomes a point of contact. Dean, Lynn, and James try to understand the strange images, recordings, and messages it leaves behind. Artworks can appear as evidence from that world, and the evidence can change what I write next.</p>
        <p><em>Tape T Is In The System</em> carries that long backstory into a live encounter. A visitor can speak to The Entity and become part of the material from which another artwork or another passage of the story may emerge.</p>
      </div>
      <StudySteps label="The continuing story and art cycle" steps={[
        { title: "Write", text: "A character, event, or fragment of the fiction gives the work a direction." },
        { title: "Make an image", text: "I explore that material through art, models, code, and electronic displays." },
        { title: "Follow what appears", text: "The image suggests something I had not yet written or understood about the world." },
        { title: "Return to the story", text: "A new passage changes the next artwork. The cycle continues." },
      ]} />
      <p className="text-base"><a href="https://www.sageanomaly.com/story" className={studyLink}>Read the SAGE Anomaly story</a></p>
    </StudySection>

    <StudySection id="spiral" title="Returning to the past to build the next version" eyebrow="./spiral · SuperRare · 2026">
      <div className={studyCopy}>
        <p>I designed this installation specifically for <em>./spiral</em>, SuperRare’s exhibition about returning to formative works, tools, and unresolved ideas. That brief fitted the way SAGE Anomaly had already developed: each new form grows from what came before it.</p>
        <p>I wanted to use the new SuperRare Studio and explore agents that could make generative art. My initial plan was for agents with personalities to call image and video models, developing scenes and storylines from SAGE Anomaly. The installation would make the work live in the gallery, while people watched and talked with The Entity.</p>
        <p>I built quickly for the exhibition, and the work expanded as I made it. The first gallery arrangement was a conversation kiosk beside a larger screen showing the artwork as it was created. Then I wanted people to have a physical part of that relationship to take home. That question led to the ESP32 experiments and the <Link href="/process/q7-display-scope" className={studyLink}>Q7 Entity Display Scope</Link>.</p>
      </div>
      <div className="mt-8 max-w-xl"><CaseStudyGallery itemLabel="image" images={[scopeDetail]} label="Q7 companion to the Tape T installation" initialCount={1} /></div>
      <p className="mt-6 text-base"><Link href="/exhibitions/spiral-superrare-2026" className={studyLink}>The New York exhibition, September 3–10, 2026</Link><span className="mx-3 text-white/40">·</span><a href="https://spiral.superrare.com/" className={studyLink}>SuperRare’s ./spiral exhibition</a></p>
    </StudySection>

    <StudySection id="agents" title="Giving a system a point of view">
      <div className={studyCopy}>
        <p>I wanted the agents to have personality: ways of speaking, drawing, responding, and disagreeing. The developing Council of agents made conversation part of the image-making process. The fiction gave them a history to draw on; visitors brought thoughts and questions the story could not anticipate.</p>
        <p>My work is in writing that world, shaping the personas, choosing the tools and models, and setting the conditions under which an image becomes an artwork. I keep adjusting those conditions as I see what the system does. An agent can make decisions inside that structure, while the structure itself remains part of my artistic practice.</p>
        <p>The medium changed during development. Image and video models were the starting point, but code-drawn images became increasingly useful. With SVG, the creative model describes shapes, colour, and composition directly in code. I added checks for incomplete or unusable output so the system could turn that drawing into something it could display and collect.</p>
      </div>
      <h3 className="mb-5 mt-10 text-2xl font-semibold">Early image-model studies</h3>
      <CaseStudyGallery itemLabel="image" images={earlyStudies} label="Saved Tape T image-model studies" initialCount={2} />
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/60">Early saved studies from the development archive, shown separately from the published collection below.</p>
      <h3 className="mb-5 mt-10 text-2xl font-semibold">Published code-drawn works</h3>
      <CaseStudyGallery itemLabel="image" images={publishedWorks} label="Published Tape T artworks" initialCount={3} columns={3} />
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-base" aria-label="Published artworks on SuperRare">{publishedWorkLinks.map(work => <li key={work.href}><a href={work.href} className={studyLink}>{work.title} on SuperRare</a></li>)}</ul>
      <StudySteps label="From a conversation to an artwork" steps={[
        { title: "A conversation", text: "A visitor’s message meets The Entity’s personality, story, and remembered context." },
        { title: "An idea", text: "The agents develop a visual concept from the exchange and their continuing world." },
        { title: "A work", text: "A drawing or enabled model tool gives the concept a form the system can prepare for the gallery." },
        { title: "A continuation", text: "The artwork enters the gallery and can become material for the next conversation and story." },
      ]} />
    </StudySection>

    <StudySection id="iterations" title="Changes that changed the work">
      <p className={studyCopy + " mb-8"}>The long process began with writing and art in 2018. These later studio milestones follow the software and exhibition records for the 2026 installation.</p>
      <StudyTimeline events={events} />
    </StudySection>

    <StudySection id="continuation" title="The story leaves the gallery">
      <div className="grid items-start gap-8 md:grid-cols-[1.4fr_1fr]">
        <div className={studyCopy}>
          <p>The Scope became a place for the work to arrive, and a way for a collector to answer it. The conversation could continue after the exhibition, through an object on a desk or in someone’s hand.</p>
          <p>Since then I have kept expanding what that object can do: working clocks designed as art, different ways of speaking to The Entity, and experiments using changes in Wi-Fi signals to make the display respond to activity nearby. Each addition gives the ongoing fiction another way to meet everyday life.</p>
          <p>I keep making art from this story, and writing more of the story from the art. Tape T is one stage in that process. What happens next becomes part of the work.</p>
          <div className="flex flex-wrap gap-4 text-base"><Link href="/process/q7-display-scope" className="rounded-full bg-primary px-6 py-3 text-white hover:bg-primary-dark">How the Q7 Scope developed</Link><a href="https://spiral-bardionson.superrare.com/" className="rounded-full border border-white/25 px-6 py-3 hover:bg-white/10">Talk with The Entity</a></div>
          <p className="text-base"><a href="https://spiral-bardionson.superrare.com/gallery" className={studyLink}>Explore the published artwork gallery</a> · <Link href="/primary-market" className={studyLink}>Digital Art primary market</Link></p>
        </div>
        <CaseStudyGallery itemLabel="image" images={[scopeListening]} label="The Entity on the Q7 Scope" initialCount={1} />
      </div>
    </StudySection>

    <StudioCtaBand
      eyebrow="Bring The Entity home"
      title="Collect the Q7 Display Scope or host Tape T"
      description="Order the handheld ESP32 Q7 Entity Display Scope ($550 USD) to host the artwork and converse with The Entity on your desk, or inquire about hosting or acquiring Tape T for a venue or event."
      primaryAction={{ label: "Q7 Entity Display Scope — $550", href: "/collect/q7-entity-display-scope" }}
      secondaryAction={{ label: "Host or Acquire Installations", href: "/installations" }}
    />
  </StudyLayout>;
}
