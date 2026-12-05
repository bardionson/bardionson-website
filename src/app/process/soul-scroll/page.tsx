import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudyGallery } from "@/app/balloons-in-the-sky/gallery";
import { StudyLayout, StudySection, StudySteps, studyCopy, studyLink } from "../study";
import { metalInstallation, earlyBuild, blockchainPrototype, prayerOutputs, prayerLinks } from "./media";
import StudioCtaBand from "@/components/StudioCtaBand";

export const metadata: Metadata = {
  title: "Soul Scroll / Holy Roller — Process | Bård Ionson",
  description: "Building Soul Scroll from its 2017 wooden Twitter prayer machine to the 2022 Ethereum and metal installation: original construction photographs, development history, CADAF documentation, and on-chain prayer outputs.",
  alternates: { canonical: "/process/soul-scroll" },
  openGraph: {
    title: "Soul Scroll / Holy Roller — Process | Bård Ionson",
    description: "Building Soul Scroll from its 2017 wooden Twitter prayer machine to the 2022 Ethereum and metal installation.",
    url: "/process/soul-scroll",
    images: [{ url: "/soul-scroll-process/metal-at-cadaf.webp", alt: "The metal Soul Scroll prayer machine at CADAF Art Fair NYC" }],
  },
};
const sections: [string, string][] = [["idea", "The idea"], ["wood", "The wooden machine"], ["blockchain", "Moving on-chain"], ["contract", "The contract as artwork"], ["metal", "The metal version"], ["outputs", "The prayer documents"], ["timeline", "Build timeline"], ["archive", "The archive"]];
const milestones = [
  { date: "August 30, 2017", title: "A concept for the Holy Roller", text: "I shared a preview of the machine I was developing and began documenting its progress on Patreon. This is the earliest public concept post recovered in this archive.", href: "https://www.patreon.com/bardionson/posts/holy-roller-14120245" },
  { date: "September 2017", title: "Building the housing and writing the prayers", text: "Construction photographs show the wooden body taking shape. I drafted prayers in five categories—health, wealth, death, birth, and sin—drawing on Atwood’s fiction and my own experience of an evangelical community.", href: "https://www.patreon.com/bardionson/posts/draft-prayers-of-14585417" },
  { date: "October 2017", title: "The machine learns to read and speak", text: "The paper holder was finished and the camera arm was under construction. By October 22 the machine could read and speak, while QR-code recognition still needed refinement.", href: "https://www.patreon.com/bardionson/posts/soul-scroll-holy-14997023" },
  { date: "November–December 2017", title: "Twitter becomes the ordering interface", text: "I worked through paper-width and print-darkness problems, then published instructions for ordering prayers through @SoulScroll1. The December 2 description records the wooden version’s materials, software, and working Twitter connection.", href: "https://www.patreon.com/bardionson/posts/soul-scroll-holy-15674474" },
  { date: "January 2018", title: "A question about very small payments", text: "The Twitter version was free. Looking for a way to accept tiny payments for prayers led me to cryptocurrency and experiments with Steem and SBD. I did not yet know about Ethereum.", href: "https://hive.blog/steemit/@bardionson/why-i-am-on-steemit-and-using-steem" },
  { date: "2018–2019", title: "Ethereum and SuperRare take the work in another direction", text: "I encountered Ethereum through SuperRare. Making and selling NFT artworks drew my attention away from further development of the installation while my crypto art practice developed." },
  { date: "May–June 2022", title: "A prayer becomes an on-chain object", text: "I returned to the project with Rinkeby tests, a minting interface, prepared prayers, reading counts, and payment rules. The public development history records the Solidity contract being added in June.", href: "/news/soul-scroll-testing" },
  { date: "October–November 2022", title: "Designing, cutting, and bending the metal body", text: "I designed a template and uploaded it to an online metal fabricator. The parts arrived flat. A friend with a workshop helped me bend them into the housing for the exhibition version." },
  { date: "November 2022", title: "The blockchain version enters the gallery", text: "The production contract, gallery live feeds, and metal apparatus came together for CADAF Art Fair NYC, November 11–13, at Web3 NYC Gallery. Visitors could encounter the prayer as a digital token, printed strip, and spoken performance.", href: "/news/soul-scroll-at-cadaf" },
  { date: "Late November–December 2022", title: "Continuing after the exhibition", text: "Home live feeds followed the gallery presentation. Development continued on prayer composition and reading limits, while the machine’s reader used NFT metadata to connect the chain back to print and sound.", href: "https://github.com/bardionson/soul-scroll" },
];

function Film({ id, title, caption }: { id: string; title: string; caption: string }) {
  return <figure className="mt-8">
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-black/40"><iframe src={"https://player.vimeo.com/video/" + id + "?dnt=1"} title={title} loading="lazy" allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen className="absolute inset-0 h-full w-full border-0" /></div>
    <figcaption className="mt-3 text-sm leading-relaxed text-white/60">{caption} <a href={"https://vimeo.com/" + id} className={studyLink}>Watch on Vimeo</a>.</figcaption>
  </figure>;
}

export default function SoulScrollProcessPage() {
  return <StudyLayout title="Soul Scroll / Holy Roller" eyebrow="Case study · An installation begun in 2017" lead="A request becomes paper, a voice, and a record of belief." introduction="One of my earliest installations began as a wooden machine answering requests on Twitter. I returned to it with a smart contract and a metal body, bringing the same question into a different network." hero={metalInstallation} sections={sections}>
    <StudySection id="idea" title="Building a machine from a fictional world">
      <div className={studyCopy}>
        <p>I was reading Margaret Atwood’s <em>The Handmaid’s Tale</em> when I became interested in its Soul Scrolls: machines that turn paid requests into repeated prayers. Offred calls them Holy Rollers. I wanted to build my own version of that apparatus and see what happened when someone could actually use it.</p>
        <p>The work gave me a way to think about religion, money, technology, and power together. I wrote prayers in the voice of the fictional system, drawing on the book and my experience of an evangelical community. The machine’s authority was part of the question: who is allowed to speak, to read, and to make a request?</p>
        <p>I documented the idea on Patreon by August 2017. The following posts show an ordinary process of building: drilling wood, painting the winged eye, writing text and code, fitting a paper roll, and trying to make a camera recognize what the printer had just produced.</p>
      </div>
    </StudySection>

    <StudySection id="wood" title="Version one: the wooden Twitter machine" eyebrow="2017">
      <div className={studyCopy}>
        <p>The first body was wood painted with acrylic. A receipt printer fed a strip of paper through it, and a camera became the machine’s eye. Python code, QR codes, a CHIP computer, and Festival speech synthesis connected the physical parts to the spoken performance.</p>
        <p>The prayers were grouped into health, wealth, death, birth, and sin. On Twitter, a person could follow <em>@SoulScroll1</em>, be authorized by the system, and request a category using emoji. The request crossed from the network into an object that printed, read, and spoke.</p>
        <p>Making that crossing work took small adjustments. In October I reported that it could read and speak but did not always recognize the QR code. In November the thermal-paper rolls were about two millimetres too wide, and the printing was not dark enough. Those practical details shaped whether the machine could perform at all.</p>
      </div>
      <div className="mt-8"><CaseStudyGallery images={earlyBuild} label="Original 2017 Soul Scroll construction photographs" initialCount={4} /></div>
      <Film id="242487241" title="Soul Scroll / Holy Roller, wooden machine demonstration from 2017" caption="The wooden machine reading prayers during development. Video uploaded November 12, 2017, before the public Twitter-ordering instructions." />
      <p className="mt-5 text-base"><a href="https://vimeo.com/250999407" className={studyLink}>A short Twitter prayer-delivery recording, January 2018</a></p>
    </StudySection>

    <StudySection id="blockchain" title="Moving the request onto the blockchain" eyebrow="A question that led into crypto art">
      <div className={studyCopy}>
        <p>The Twitter version ran without a charge. I wanted to explore what it meant to pay a very small amount for a prayer, and how the machine could receive that payment. Trying to solve that problem led me to investigate cryptocurrency, including Steem, in early 2018. At that point I did not know about Ethereum.</p>
        <p>I later encountered Ethereum through SuperRare. Once I began creating art as NFTs, that work took my attention away from further development of the installation. When I returned in 2022, the request itself could become an NFT. Tests on Rinkeby let me work through the interface, the prayer text, how many times it should be spoken, and the financial rules before the exhibition version.</p>
        <p>The Ethereum contract selects the next prayer from a prepared queue and creates its JSON metadata and SVG document on-chain. The requested reading count is part of that record. The project combines authored prayer material with a coded selection and presentation system.</p>
        <p>I also built rules for approved prayer writers, their initiation into the fictional organization, and a share of the proceeds when their text was used. The economic arrangement became part of the work’s subject as well as part of its machinery.</p>
      </div>
      <div className="mt-8"><CaseStudyGallery images={blockchainPrototype} label="Soul Scroll prototype documentation from 2022" initialCount={2} /></div>
      <p className="mt-4 text-sm leading-relaxed text-white/60">The wooden apparatus photographed again during the 2022 development period. These are later photographs of the prototype, distinct from the original 2017 build images above.</p>
      <StudySteps label="The blockchain version's request and performance" steps={[
        { title: "Request", text: "A visitor orders a prayer and chooses how many times it should be read." },
        { title: "Mint", text: "The contract selects prepared text and stores a prayer document and reading count in the NFT." },
        { title: "Read the record", text: "The physical system reads the NFT’s metadata through Alchemy." },
        { title: "Perform", text: "The machine prints the prayer and speaks it, bringing the digital request back into the room." },
      ]} />
    </StudySection>

    <StudySection id="contract" title="The contract as part of the work">
      <div className={studyCopy}>
        <h3 className="text-xl font-semibold text-white">The bureaucracy becomes executable</h3>
        <p>The fictional institution has rules about who can write a prayer, who must pay, and who can be excluded. In the smart contract, those rules become instructions the system carries out. Functions named <code>addSonOfJacob</code>, <code>payInitiation</code>, <code>excommunicate</code>, and <code>orderPrayer</code> make the language of authority part of the machinery. The function names contribute to the work: membership, dues, exclusion, and supplication are written into its operation.</p>
        <h3 className="text-xl font-semibold text-white">The buyer participates in the contradiction</h3>
        <p>Ordering a prayer means paying an authorized machine to speak approved words. A visitor takes part in the arrangement the work questions. Choosing and paying for repetitions turns the relationship between belief, money, and institutional permission into an experience. The transaction becomes part of the performance, alongside the printed paper and the voice.</p>
        <h3 className="text-xl font-semibold text-white">A permanent prayer, a permanent record</h3>
        <p>The spoken prayer ends and its paper can be lost, but the on-chain text and transaction remain in Ethereum’s record. That persistence can be read as enduring spiritual testimony or as an enduring record of participation in the institution. It gives another edge to the question in my original technical notes: <em>Does God hear and see what is on the blockchain?</em> The same system that preserves the prayer also preserves evidence of the exchange.</p>
        <p><a href="https://etherscan.io/address/0xd44e37d09243a008ee1ae7838459d7faad9d250c#code" className={studyLink}>Read the deployed contract and its interface on Etherscan</a>, alongside the <Link href="/projects/soul-scroll-tech" className={studyLink}>original technical description</Link>.</p>
      </div>
    </StudySection>

    <StudySection id="metal" title="A metal body for the gallery" eyebrow="CADAF Art Fair NYC · November 11–13, 2022">
      <div className={studyCopy}>
        <p>The next physical version used an aluminum triangular housing with the winged eye on its sides. Paper, printer, speakers, and the supporting computer turned the smart contract’s record into something someone could see and hear in a gallery.</p>
        <p>I designed the template for the metal body and uploaded it to an online metal fabricator. They cut and supplied the parts flat. A friend with a workshop helped me bend the metal into shape.</p>
        <p>I presented the installation at CADAF Art Fair NYC at Web3 NYC Gallery, alongside works from the California series. The prayer existed in several forms at once: text on the blockchain, an SVG image in a wallet, a strip of receipt paper, and a voice repeating it aloud.</p>
        <p>The 2022 technical notes describe a Raspberry Pi reading the NFT’s metadata through Alchemy and sending it to the printer and speech system. The original QR-and-camera experiment had established a way for a machine to read its own printed output; the blockchain version extended the process through a shared digital record.</p>
      </div>
      <div className="mt-8 max-w-3xl"><CaseStudyGallery images={[metalInstallation]} label="Soul Scroll metal installation at CADAF" initialCount={1} /></div>
      <Film id="770199055" title="Soul Scroll prays for Eleonora Brizi at CADAF 2022" caption="Soul Scroll prays for Eleonora Brizi. Documentation from CADAF Art Fair NYC, November 2022." />
      <p className="mt-5 text-base"><Link href="/news/digital-art-fair-nyc" className={studyLink}>The wider CADAF presentation</Link></p>
    </StudySection>

    <StudySection id="outputs" title="What the machine leaves behind">
      <div className={studyCopy + " mb-8"}>
        <p>Each NFT records a category, its text, the requested number of readings, and an author credit. These examples were rendered from the SVG images stored in the Ethereum tokens themselves. They show how the same protocol carries different requests and repetitions.</p>
        <p>The prayer is also a trace of a performance. Its text can stay in a wallet after the paper has moved through the machine and the spoken words have ended.</p>
      </div>
      <CaseStudyGallery itemLabel="image" images={prayerOutputs} label="Verified on-chain Soul Scroll prayer outputs" initialCount={3} columns={3} />
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-base" aria-label="Soul Scroll token records">{prayerLinks.map(item => <li key={item.token}><a href={item.href} className={studyLink}>View token #{item.token} on OpenSea</a></li>)}</ul>
      <p className="mt-5 text-base"><a href="https://opensea.io/collection/soul-scroll" className={studyLink}>Explore the Soul Scroll collection on OpenSea</a></p>
    </StudySection>

    <StudySection id="timeline" title="From the first build to the gallery">
      <ol className="space-y-6">{milestones.map(event => <li key={event.date} className="grid gap-3 border-t border-white/15 pt-6 sm:grid-cols-[160px_1fr] sm:gap-8">
        <p className="text-base text-primary">{event.date}</p><div><h3 className="mb-2 text-xl font-semibold">{event.title}</h3><p className="max-w-3xl text-base leading-relaxed text-white/70">{event.text}</p>{event.href && <a href={event.href} className={studyLink + " mt-3 inline-block text-sm"} aria-label={"Source: " + event.title}>Read the source</a>}</div>
      </li>)}</ol>
    </StudySection>

    <StudySection id="archive" title="The continuing record">
      <div className={studyCopy}>
        <p>Soul Scroll brought together things I have continued to explore: a networked request, a physical action, a small payment, and a printed object. Those questions returned in <Link href="/projects/sky-bones" className={studyLink}>Bones In The Sky</Link> and <Link href="/balloons-in-the-sky#origins" className={studyLink}>Balloons In The Sky</Link>, where a person’s choice becomes another artwork.</p>
        <p>The original build posts and later technical notes remain part of the work’s history. They show a piece developing through use, interruption, and return.</p>
      </div>
      <ul className="mt-8 grid gap-4 text-base sm:grid-cols-2">
        <li><a href="https://www.patreon.com/cw/bardionson/posts" className={studyLink}>Original Patreon build archive</a></li>
        <li><Link href="/news/soul-scroll-testing" className={studyLink}>Testing notes, May 2022</Link></li>
        <li><Link href="/news/soul-scroll-history" className={studyLink}>Soul Scroll History, November 2022</Link></li>
        <li><Link href="/projects/soul-scroll-tech" className={studyLink}>Technical description of the installation</Link></li>
        <li><a href="https://github.com/bardionson/soul-scroll" className={studyLink}>Public contract and interface code</a></li>
        <li><a href="https://etherscan.io/address/0xd44e37d09243a008ee1ae7838459d7faad9d250c" className={studyLink}>Ethereum contract record</a></li>
      </ul>
    </StudySection>

    <StudioCtaBand
      eyebrow="Interactive & on-chain"
      title="Experience Soul Scroll or explore studio works"
      description="Open the interactive Soul Scroll prayer interface or browse physical artworks and electronic objects available through the studio."
      primaryAction={{ label: "Try Soul Scroll", href: "/soul-scroll" }}
      secondaryAction={{ label: "Explore Collect", href: "/collect" }}
    />
  </StudyLayout>;
}
