import Image from "next/image";
import { studyLink } from "../study";

type Milestone = [name: string, description: string, href: string];

const history: { years: string; research: Milestone[]; art: Milestone[] }[] = [
  {
    years: "2014–2015",
    research: [
      ["GAN", "Ian Goodfellow and co-authors introduce a generator and discriminator trained against each other.", "https://arxiv.org/abs/1406.2661"],
      ["DCGAN", "Alec Radford, Luke Metz, and Soumith Chintala use convolutional networks for image generation.", "https://arxiv.org/abs/1511.06434"],
    ],
    art: [],
  },
  {
    years: "2016–2017",
    research: [
      ["BiGAN", "Jeff Donahue, Philipp Krähenbühl, and Trevor Darrell add a way to map an image back into the model’s internal representation.", "https://arxiv.org/abs/1605.09782"],
      ["Pix2Pix", "Phillip Isola, Jun-Yan Zhu, Tinghui Zhou, and Alexei A. Efros use a conditional GAN to translate one kind of image into another.", "https://arxiv.org/abs/1611.07004"],
      ["CAN / AICAN", "Ahmed Elgammal and collaborators train a system to learn artistic styles and depart from them.", "https://arxiv.org/abs/1706.07068"],
      ["AttnGAN", "Tao Xu and co-authors use attention to connect parts of a text description with the image being generated.", "https://arxiv.org/abs/1711.10485"],
    ],
    art: [
      ["Memo Akten", "His Webcam Pix2Pix experiments use a live camera as the model’s input.", "https://github.com/memo/webcam-pix2pix-tensorflow"],
      ["Robbie Barrat", "His Art-DCGAN fork increases DCGAN’s image size to 128 pixels and shares trained models for portraits, landscapes, and nudes.", "https://github.com/robbiebarrat/art-DCGAN"],
    ],
  },
  {
    years: "2018–2019",
    research: [
      ["BigGAN", "Andrew Brock, Jeff Donahue, and Karen Simonyan show what happens when GAN training is scaled up.", "https://arxiv.org/abs/1809.11096"],
      ["StyleGAN", "Tero Karras and collaborators at NVIDIA introduce a generator designed to control visual features at different scales.", "https://arxiv.org/abs/1812.04948"],
    ],
    art: [
      ["Obvious", "The collective’s Edmond de Belamy brings GAN art to a Christie’s auction in 2018.", "https://www.raster.art/token/ethereum/0x695bce11abe0ec88e83ad67a0e7e64d21e26f71a/13"],
      ["Sarah Zucker", "Portrait of the Cat in Digital Decay is the 2019 work linked from my DCGAN 128 Epoch 29 metadata.", "https://superrare.com/artwork/portrait-of-the-cat-in-digital-decay-3382"],
    ],
  },
  {
    years: "2020–2023",
    research: [
      ["StyleGAN2", "The NVIDIA team revises the generator to address artifacts in the first StyleGAN.", "https://arxiv.org/abs/1912.04958"],
      ["StyleGAN3", "The team redesigns the generator to make details move more consistently as an image shifts or rotates.", "https://arxiv.org/abs/2106.12423"],
    ],
    art: [
      ["Bård Ionson", "The 200 artworks in Painting With Fire use fourteen models and carry references to the history of GANs in their metadata.", "https://www.sovrn.art/curated/painting-with-fire/"],
    ],
  },
];

export function GanHistory() {
  return (
    <figure className="mt-8">
      <div className="hidden grid-cols-[7rem_1fr_1fr] gap-6 px-5 pb-3 text-sm font-semibold text-white/65 sm:grid" aria-hidden="true">
        <span>Year</span><span>Research and models</span><span>Artists and artworks</span>
      </div>
      <ol className="overflow-hidden rounded-2xl border border-white/15" aria-label="Selected milestones in GAN research and art">
        {history.map(({ years, research, art }) => (
          <li key={years} className="grid gap-5 border-b border-white/15 p-5 last:border-0 sm:grid-cols-[7rem_1fr_1fr] sm:gap-6">
            <h3 className="font-semibold text-primary">{years}</h3>
            {([{ label: "Research and models", items: research }, { label: "Artists and artworks", items: art }]).map(({ label, items }) => (
              items.length > 0 && (
                <div key={label}>
                  <p className="mb-2 text-sm font-semibold text-white/65 sm:sr-only">{label}</p>
                  <ul className="space-y-3">
                    {items.map(([name, description, href]) => (
                      <li key={name} className="text-sm leading-relaxed text-white/75">
                        <a href={href} className={studyLink}>{name}</a> · {description}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            ))}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-sm leading-relaxed text-white/65">
        Selected milestones from the <a href="https://www.sovrn.art/curated/painting-with-fire/gan-timeline/" className={studyLink}>full GAN timeline</a>. Dates include original papers or their preprints.
      </figcaption>
    </figure>
  );
}

const works = [
  {
    title: "Promethean Echo",
    token: 1,
    image: "display-0d50f0f99df11db221f4cda023095499.png",
    event: "The introduction of DCGAN, 2015",
    detail: "The description credits Alec Radford, Luke Metz, and Soumith Chintala and points to their original paper.",
  },
  {
    title: "Belamy’s Blaze",
    token: 13,
    image: "display-847efb8cfb6878e7363280a67b43f7c7.png",
    event: "Obvious, Edmond de Belamy, 2018",
    detail: "The metadata names Obvious as an Artist Tribute and records Forced Oversize as the technique.",
  },
  {
    title: "DCGAN 128 Epoch 29 (Beautiful People)",
    token: 15,
    image: "display-486ee052a39b923234e5378c99b18bef.gif",
    event: "Sarah Zucker GAN, 2019",
    detail: "The description credits the DCGAN researchers and links to Zucker’s Portrait of the Cat in Digital Decay.",
  },
];

export function HistoricEventExamples() {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {works.map(({ title, token, image, event, detail }) => (
        <article key={token} className="overflow-hidden rounded-xl border border-white/15 bg-white/5">
          <div className="relative aspect-square bg-black/40">
            <Image
              src={"https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/images/nfts/" + image}
              alt={title + " by Bård Ionson"}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-contain"
            />
          </div>
          <div className="space-y-3 p-5">
            <h3 className="font-serif text-xl">{title}</h3>
            <p className="text-sm font-semibold text-primary">Historic Event · {event}</p>
            <p className="text-sm leading-relaxed text-white/75">{detail}</p>
            <a href={"https://www.raster.art/token/ethereum/0x695bce11abe0ec88e83ad67a0e7e64d21e26f71a/" + token} className={studyLink + " inline-block text-sm"}>View artwork and traits</a>
          </div>
        </article>
      ))}
    </div>
  );
}
