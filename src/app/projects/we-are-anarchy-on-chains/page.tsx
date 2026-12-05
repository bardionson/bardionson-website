import type { Metadata } from "next";
import Link from "next/link";

import { absoluteUrl } from "@/lib/site";

const projectUrl = absoluteUrl("/projects/we-are-anarchy-on-chains");
const bitcoinRevealTransaction = "588848d6abbc2822e67e9a305f0294ad1572806c50292ae6d71d26d55af9df22";
const bitcoinInscription = `${bitcoinRevealTransaction}i0`;
const studioEmail = "mailto:Bard@bardIonson.com?subject=We%20Are%20Anarchy%20mint%20inquiry";
const textLink = "text-primary hover:text-white underline underline-offset-4 transition-colors";

export const metadata: Metadata = {
    title: "We Are Anarchy On Chain(s) | Bård Ionson",
    description: "Bård Ionson’s on-chain generative art project across Ethereum, Bitcoin, Polygon, and Optimism. Explore the works, the code behind them, and studio-guided mint inquiries.",
    alternates: { canonical: "/projects/we-are-anarchy-on-chains" },
    openGraph: {
        title: "We Are Anarchy On Chain(s)",
        description: "Noise, randomness, and entropy in generative art whose code lives on chain.",
        url: projectUrl,
        images: [{
            url: absoluteUrl("/anarchy/bitcoin-preview.webp"),
            width: 1200,
            height: 632,
            alt: "A frame from Bård Ionson’s Bitcoin generative artwork preview",
        }],
    },
};

const releases = [
    {
        network: "Ethereum",
        title: "We Are Anarchy On Chain",
        description: "A Solidity contract assembles an animated SVG from on-chain data. The image and token metadata are generated and stored by the contract.",
        links: [
            { label: "View the Ethereum series", href: "https://verse.works/series/we-are-anarchy-on-chain-by-brd-ionson" },
            { label: "Read the Ethereum contract", href: "https://etherscan.io/address/0xb098930981e3b51563a7bb079b183814b4730dd5#code" },
        ],
    },
    {
        network: "Bitcoin",
        title: "We Are Anarchy on Bitcoin",
        description: "100% on-chain generative art. Bitcoin inscription #2,246,816 stores all 6,655 bytes of the HTML and JavaScript in its April 29, 2023 reveal transaction. Your browser draws the animation entirely from that code, using the inscription’s own ID as its seed.",
        links: [
            { label: "Open the live artwork", href: `https://ord.satflow.com/content/${bitcoinInscription}` },
            { label: "View the inscription record", href: `https://ord.satflow.com/inscription/${bitcoinInscription}` },
            { label: "View the Bitcoin reveal transaction", href: `https://mempool.space/tx/${bitcoinRevealTransaction}` },
            { label: "Check price and availability on Satflow", href: `https://www.satflow.com/ordinal/${bitcoinInscription}` },
        ],
    },
    {
        network: "Polygon",
        title: "Noise of Anarchy and Shape of Anarchy",
        description: "A mint creates two related works. The noise piece goes to the current mint recipient, and the companion shape goes to the previous mint recipient.",
        links: [
            { label: "View the Polygon series", href: "https://opensea.io/collection/we-are-anarchy-on-chain-polygon" },
            { label: "Read the Polygon contract", href: "https://polygonscan.com/address/0x6d9eeb379e432c12fe44d7391ebbce0e824cdba1#code" },
        ],
    },
    {
        network: "Optimism",
        title: "We Are Noise And Form",
        description: "This related release carries the pairing forward. The contract generates a field of noise and a companion work that isolates the form.",
        links: [
            { label: "View the Optimism series on OpenSea", href: "https://opensea.io/collection/we-are-noise-and-form-on-chain-generative-art" },
            { label: "Read the Optimism contract", href: "https://optimism.blockscout.com/address/0x7bcE387b19D05e2ace15024b5b8C0a0aC731a61c?tab=contract" },
        ],
    },
];

export default function WeAreAnarchyProjectPage() {
    return (
        <article className="container mx-auto px-4 py-12 md:py-16">
            <div className="mx-auto max-w-6xl">
                <Link href="/portfolio" className={textLink}>Portfolio</Link>

                <header className="mb-10 mt-8 grid items-end gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
                    <div>
                        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">On-chain generative art · Begun in 2023</p>
                        <h1 className="text-5xl font-bold leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">We Are Anarchy<br className="hidden sm:block" /> On Chain(s)</h1>
                    </div>
                    <p className="max-w-md text-xl leading-relaxed text-white/75">Noise, randomness, and entropy become animated works. The code that generates them lives on chain.</p>
                </header>

                <figure className="mb-16 md:mb-20">
                    <video controls playsInline preload="none" poster="/anarchy/bitcoin-preview.webp" aria-label="Play the We Are Anarchy on Bitcoin studio preview" className="aspect-[150/79] w-full rounded-2xl border border-white/10 bg-black">
                        <source src="/anarchy/bitcoin-preview.mp4" type="video/mp4" />
                    </video>
                    <figcaption className="mt-3 text-sm leading-relaxed text-white/65"><em>We Are Anarchy on Bitcoin</em> studio preview. The animation contains rapidly changing patterns.</figcaption>
                </figure>

                <section aria-labelledby="project-origins" className="mb-16 grid gap-5 md:mb-20 md:grid-cols-[1fr_2fr] md:gap-12">
                    <h2 id="project-origins" className="text-3xl font-bold tracking-tight">What comes out of noise?</h2>
                    <div className="space-y-4 text-lg leading-relaxed text-white/75">
                        <p>I started with a question about how form emerges from randomness. Inspired by Robness’s <a href="https://superrare.com/series/0xe4dd6488457b42c044fe4e32d8e5ff474f443c39" className={textLink}><em>We Are Noise</em></a>, I used digital static as the material for a moving image. A shifting field of color sits beside a shape drawn from the same generative data.</p>
                        <p>On Ethereum, Polygon, and Optimism, the smart contracts generate SVGs and store the resulting artwork and metadata on chain. On Bitcoin, the inscription itself carries the program that draws the work in the browser.</p>
                    </div>
                </section>

                <section aria-labelledby="releases-heading" className="mb-16 md:mb-20">
                    <h2 id="releases-heading" className="mb-6 text-3xl font-bold tracking-tight">The works across chains</h2>
                    <ul className="divide-y divide-white/10 border-y border-white/10">
                        {releases.map(({ network, title, description, links }) => (
                            <li key={network} className="grid gap-2 py-6 md:grid-cols-[8rem_1fr] md:gap-8">
                                <p className="text-sm font-medium text-primary md:pt-1.5">{network}</p>
                                <div>
                                    <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                                    <p className="mb-3 max-w-3xl leading-relaxed text-white/75">{description}</p>
                                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                                        {links.map(({ label, href }) => <a key={href} href={href} className={textLink}>{label}</a>)}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="mint-inquiries" className="rounded-2xl border border-primary/30 bg-primary/10 p-6 md:p-9">
                    <h2 id="mint-inquiries" className="mb-3 text-3xl font-bold tracking-tight">Interested in minting a piece?</h2>
                    <p className="mb-4 max-w-2xl text-lg leading-relaxed text-white/80">Contact me first. I’ll check which options are available and walk you through the mint price, what you’ll receive, and the estimated network fee before you decide. A failed on-chain mint can still cost a network fee.</p>
                    <a href={studioEmail} className="inline-block rounded-full bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-dark">Contact me about a mint</a>
                </section>
            </div>
        </article>
    );
}
