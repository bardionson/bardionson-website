import type { CaseStudyImage } from "@/app/balloons-in-the-sky/media";
function image(file: string, width: number, height: number, alt: string, caption: string, credit: string): CaseStudyImage {
  return { src: "/soul-scroll-process/" + file, width, height, alt, caption, credit, group: "soul-scroll", sourceFile: file };
}
const archiveCredit = "Bård Ionson studio archive";
export const metalInstallation = image("metal-at-cadaf.webp", 1400, 1131, "The metal Soul Scroll prayer machine and paper roll on a yellow gallery pedestal", "The metal version of Soul Scroll at CADAF Art Fair NYC, November 2022.", archiveCredit);
export const earlyBuild = [
  image("wood-construction-2017-09-18.webp", 1080, 816, "The unpainted wooden Soul Scroll structure around a receipt printer and paper roll", "Drilling, assembly, and the unpainted wooden structure. Build post, September 18, 2017.", "Bård Ionson · public Patreon build archive"),
  image("painted-wood-2017-10-16.webp", 1400, 1050, "The painted wooden side of Soul Scroll bearing a winged eye", "The painted winged eye on the wooden housing. Build post, October 16, 2017.", "Bård Ionson · public Patreon build archive"),
  image("paper-holder-2017-10-16.webp", 1051, 1400, "The finished paper holder and receipt printer inside the wooden sculpture", "The paper holder is finished; the camera arm is the next part of the build. October 16, 2017.", "Bård Ionson · public Patreon build archive"),
  image("twitter-machine-2017-11-27.webp", 1080, 953, "The working wooden Soul Scroll with printed QR codes, camera arm, and electronics", "The working wooden machine as Twitter ordering became public. November 27, 2017.", "Bård Ionson · public Patreon build archive"),
];
export const blockchainPrototype = [
  image("wood-prototype-front.webp", 1000, 750, "The wooden Soul Scroll with a strip of QR-coded receipt paper during later development", "The wooden prototype during the 2022 development period, before the metal exhibition version.", archiveCredit),
  image("wood-prototype-side.webp", 750, 1000, "A side view of the wooden machine showing the printer, paper, camera, and speaker", "The printer and camera arrangement in the 2022 prototype documentation.", archiveCredit),
];
export const prayerOutputs = [
  image("prayer-token-0.webp", 1200, 800, "The Health prayer document for Soul Scroll token zero", "Token #0 · Health · five readings.", "Soul Scroll · text credited on-chain to Bard Ionson"),
  image("prayer-token-9.webp", 1200, 800, "The Birth prayer document for Soul Scroll token nine", "Token #9 · Birth · ten readings.", "Soul Scroll · text credited on-chain to Bard Ionson"),
  image("prayer-token-11.webp", 1200, 800, "The Wealth prayer document for Soul Scroll token eleven", "Token #11 · Wealth · five readings.", "Soul Scroll · text credited on-chain to Bard Ionson"),
];
export const prayerLinks = [0, 9, 11].map(token => ({ token, href: "https://opensea.io/assets/ethereum/0xd44e37d09243a008ee1ae7838459d7faad9d250c/" + token }));
