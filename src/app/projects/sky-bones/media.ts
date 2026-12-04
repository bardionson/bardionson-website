import type { CaseStudyImage } from "@/app/balloons-in-the-sky/media";

function preview(
  name: string,
  sourceFile: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
  credit: string,
  group: string,
): CaseStudyImage {
  return { src: `/bones-case-study/${name}.webp`, sourceFile, width, height, alt, caption, credit, group };
}

const photoCredit = "Photograph © Bård Ionson";
const documentationCredit = "Bones In The Sky project archive";

export const photographs = [
  preview("deer-leg-digital", "IMG_7761-print.jpg", 1024, 1024, "A deer leg bone photographed against the sky", "Deer Leg. Digital photograph.", photoCredit, "photographs"),
  preview("springbok-skull-film", "000050420055-print-sm-v.jpg", 683, 1024, "A pink springbok skull and horns against a dark background", "Springbok Skull. Film photograph.", photoCredit, "photographs"),
  preview("leg-film", "000050420028-print-sm-v.jpg", 1024, 683, "A leg bone photographed against the sky on film", "Leg. Film photograph.", photoCredit, "photographs"),
  preview("deer-skull-film", "000069660028-print-3-2-sm-v.jpg", 1024, 679, "A deer skull photographed against the sky on film", "Deer Skull. Film photograph.", photoCredit, "photographs"),
];

export const fieldwork = preview("taking-the-photographs", "1-wip-000017910017-sm.jpg", 755, 1024, "Bård Ionson lies on the grass with a camera aimed at bones above him", "Bård Ionson making the source photographs.", documentationCredit, "fieldwork");

export const generatedFrame = preview("generated-frame-marfa", "IMG_2512-hip-sign.jpg", 1024, 1024, "A screen at the Marfa installation displaying a generated bone form", "A frame from the generative stream in Marfa.", documentationCredit, "model");

export const installation = preview("marfa-artist-fair", "IMG_8045-pindar-mlo1.jpg", 1024, 768, "Visitors at the Bones In The Sky installation in Marfa", "Visitors at the installation during Art Blocks Marfa Weekend.", documentationCredit, "installation");

export const signedPrint: CaseStudyImage = {
  src: "/bones-case-study/signed-print-detail.jpg",
  sourceFile: "signed_sm-300x300.jpg",
  width: 300,
  height: 300,
  alt: "Detail of an orange bone print with Bård Ionson's signature below the image",
  caption: "Detail of a signed print from the installation.",
  credit: documentationCredit,
  group: "prints",
};

const trainingCredit = "Bård Ionson · saved training-folder variant";

export const digitalVariants = [
  preview("training-deer-leg-blue", "IMG_7761-velvia50.jpeg", 720, 720, "The deer leg against a deep blue sky", "Deer Leg. Deep blue treatment.", trainingCredit, "digital-variants"),
  preview("training-deer-leg-green", "IMG_7761-purp.jpeg", 720, 720, "The same deer leg against a green-tinted sky", "Deer Leg. Green-tinted treatment.", trainingCredit, "digital-variants"),
];

export const filmVariants = [
  preview("training-leg-wide", "000050420028.jpeg", 720, 720, "An orange leg bone with room around it in a square field of sky", "Leg. Wider framing.", trainingCredit, "film-variants"),
  preview("training-leg-close", "000050420028 copy 2.jpeg", 720, 720, "The same orange leg bone in a closer square framing", "Leg. Tighter framing.", trainingCredit, "film-variants"),
];

export const vanishingWorks = [
  preview("vanishing-holy-skull-of-god", "display-9d075cfeb4c3d16656e5688f1fcd0bdb.jpeg", 500, 500, "A generated skull suspended against a blue sky with clouds", "Vanishing Of The Genuine: Holy Skull Of God. Artist-selected still made with a Stable Diffusion LoRA model.", "Artwork © Bård Ionson", "vanishing"),
  preview("vanishing-bone-flag-video-preview", "display-3d6eb2e1f7a9c1bbac016c46ba46a6e7.gif", 500, 432, "Orange and white bands in a still preview from Bone Flag", "Vanishing Of The Genuine: Bone Flag. Still preview of a finished StyleGAN 2 video work.", "Artwork © Bård Ionson", "vanishing"),
];
