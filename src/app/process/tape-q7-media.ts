import type { CaseStudyImage } from "@/app/balloons-in-the-sky/media";

function image(file: string, width: number, height: number, alt: string, caption: string, credit: string): CaseStudyImage {
  return { src: "/tape-q7-process/" + file, width, height, alt, caption, credit, group: "tape-q7", sourceFile: file };
}
const studioCredit = "Bård Ionson studio archive · device documentation";
export const scopeHero = image("scope-hero.webp", 1400, 1400, "A round Q7 Entity Display Scope shows a geometric drawing on its charging dock", "The Q7 Entity Display Scope: a small physical window into The Entity’s world.", studioCredit);
export const scopeDetail = image("scope-detail.webp", 687, 676, "Angled view of the round Q7 Display Scope with code-drawn artwork on screen", "The round display and its dock, seen from the side.", studioCredit);
export const scopeListening = image("scope-listening.webp", 700, 700, "A Q7 Display Scope shows its listening and speaking interface", "The conversation moves from a gallery kiosk to an object held in the hand.", studioCredit);
export const scopeControls = image("scope-controls.webp", 900, 600, "Annotated Q7 touch controls for previous, next, details, pinning, and power", "Touch zones turn the small round screen into a gallery interface.", "Control illustration from the Q7 owner’s manual");
export const scopeReplies = image("scope-replies.webp", 900, 1125, "Annotated Q7 screen showing suggested replies, keyboard, settings, and microphone", "Suggested replies, text, and voice offer different ways into the conversation.", "Annotated studio photograph from the Q7 owner’s manual");
export const earlyStudies = [
  image("neural-lattice-study.webp", 1024, 576, "Blue and orange nodes form an undulating lattice", "Saved image-model study: a neural lattice.", "Bård Ionson · generated study from the development archive"),
  image("cathedral-study.webp", 1024, 576, "Three figures sit before a green luminous form inside a cathedral-like space", "Saved image-model study: a fractured digital cathedral.", "Bård Ionson · generated study from the development archive"),
];

export const publishedWorks = [
  image("digital-cathedral.webp", 1000, 1000, "Code-drawn geometric architecture from Digital Cathedral of Fractured Prayers", "Digital Cathedral of Fractured Prayers", "Bård Ionson · Tape T Is In The System · token #19"),
  image("fractal-clockwork-oracle.webp", 1000, 1000, "A green and gold clock face from Fractal Clockwork Oracle", "Fractal Clockwork Oracle · still preview of the working clock artwork", "Bård Ionson · Tape T Is In The System · token #459"),
  image("sigil-shattered-veil.webp", 1000, 1000, "A code-drawn geometric sigil from Sigil of the Shattered Veil", "Sigil of the Shattered Veil", "Bård Ionson · Tape T Is In The System · token #490"),
];
export const publishedWorkLinks = [
  { title: "Digital Cathedral of Fractured Prayers", href: "https://superrare.com/artwork/eth/0x63b34473C297CC2eA487ceA13871f0D4ce8b2c86/19" },
  { title: "Fractal Clockwork Oracle", href: "https://superrare.com/artwork/eth/0x63b34473C297CC2eA487ceA13871f0D4ce8b2c86/459" },
  { title: "Sigil of the Shattered Veil", href: "https://superrare.com/artwork/eth/0x63b34473C297CC2eA487ceA13871f0D4ce8b2c86/490" },
];
