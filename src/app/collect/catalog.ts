export type Picture = { src: string; caption: string };
export type AvailabilityStatus = "in_stock" | "made_to_order" | "inquiry_only" | "reserved" | "sold";
export type CheckoutVariant = {
  sku: string;
  label: string;
  price: string;
  unitAmountCents: number;
  currency?: "USD";
  availability?: AvailabilityStatus;
  checkoutUrl?: string;
  stripePriceId?: string;
};
type WorkStatus =
  | "Purchase through the studio"
  | "By inquiry"
  | "Framing in progress"
  | "Print inquiries"
  | "Studio or SuperRare"
  | "Reserved"
  | "Sold";
export type Work = {
  sku: string;
  slug: string;
  title: string;
  medium: string;
  dimensions?: string;
  status: WorkStatus;
  availability: AvailabilityStatus;
  unitAmountCents?: number;
  currency?: "USD";
  shippingMode?: "standard" | "studio_quote";
  originSite?: string;
  story: string;
  facts: [string, string][];
  pictures: Picture[];
  source: string;
  sourceLabel: string;
  store?: string;
  storeLabel?: string;
  price?: string;
  checkoutUrl?: string;
  stripePriceId?: string;
  variants?: CheckoutVariant[];
};
function image(file: string, caption: string): Picture {
  return { src: "/collect-art/" + file, caption };
}
export const works: Work[] = [
  {
    sku: "faces-in-the-cloud",
    slug: "faces-in-the-cloud",
    title: "Faces In The Cloud",
    medium: "Oil on canvas",
    dimensions: "24 × 24 inches",
    status: "By inquiry",
    availability: "in_stock",
    unitAmountCents: 240000,
    currency: "USD",
    shippingMode: "studio_quote",
    originSite: "studio",
    price: "Asking price $2,400 USD. Shipping quoted separately.",
    story:
      "I saw this as a place where a neural network’s memories of portraits could mingle. I took the image it generated and painted it in oil on a square canvas. The painting was part of my ARTificial exhibition at Bull Run Library in Manassas in June 2019.",
    facts: [
      ["Included with purchase", "The original oil painting and its associated Codex NFT (record 1748)."],
      ["Condition", "Premium condition, as described by the artist."],
      ["Exhibited", "ARTificial, Manassas, Virginia, 2019"],
    ],
    pictures: [
      image("faces_in_the_cloud-bard_ionson.jpg", "Faces In The Cloud, installed at the 2019 ARTificial exhibition."),
      image("faces.webp", "Angled outdoor view of the painting, with light catching the paint surface."),
    ],
    source: "/news/artificiallibrary-html",
    sourceLabel: "Explore the 2019 exhibition",
    checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_LINK_FACES_CLOUD || undefined,
  },
  {
    sku: "fountain-405",
    slug: "fountain-405",
    title: "Fountain #405",
    medium: "Signed large-format Polaroid",
    dimensions: "22 × 35 inches",
    status: "Purchase through the studio",
    availability: "in_stock",
    unitAmountCents: 400000,
    currency: "USD",
    shippingMode: "studio_quote",
    originSite: "fountain-art",
    price: "$4,000 USD plus shipping",
    story:
      "Fountain #405 began as one image in a series of 501 works I made with a GAN. Working with SuperSense, I brought it back into the analog world through a large-format Polaroid camera. The age of the film softened the colors. That muted palette belongs to this particular photograph. The signed Polaroid is now framed behind UV glass.",
    facts: [
      ["Frame dimensions", "26.5 × 38 inches"],
      ["Mat dimensions", "20.25 × 32.5 inches"],
      ["Offering", "Framed, signed Polaroid with the original Fountain #405 NFT. Contact the studio for final bundle and delivery details."],
      ["Framing", "Framed behind UV glass."],
    ],
    pictures: [
      image("fountain-framed.jpg", "Fountain #405, signed large-format Polaroid framed behind UV glass."),
      image("fountain-framed-with-books.jpg", "Fountain #405, framed Polaroid displayed with art books."),
      image("fountain-signature-detail.jpg", "Fountain #405, detail of Bård Ionson’s signature."),
      image("fountain-frame-detail.jpg", "Fountain #405, close-up of the frame and mat."),
      image("fountain-side-detail.jpg", "Fountain #405, side view showing the frame profile."),
      image("fountain-polaroid.jpg", "Fountain #405, large-format Polaroid before framing."),
      image("fountain-digital.jpg", "Fountain #405, original digital work."),
    ],
    source: "/news/fountain-large-format-polaroid",
    sourceLabel: "Read the Polaroid studio notes",
    checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_LINK_FOUNTAIN_405 || undefined,
  },
  {
    sku: "five-knights-of-the-apocalypse",
    slug: "five-knights-of-the-apocalypse",
    title: "Five Knights of the Apocalypse",
    medium: "Unframed canvas print",
    dimensions: "3.3 m wide × 0.7 m tall",
    status: "By inquiry",
    availability: "inquiry_only",
    shippingMode: "studio_quote",
    originSite: "studio",
    story:
      "I combined the faces of people wearing gas masks with the faces of clocks. Conquest, War, Apollyon, Famine, and Plague became five witnesses to an extraordinary time. The work took shape as a digital still, a video, and this panoramic print on canvas.",
    facts: [
      ["Year", "2020"],
      ["Augmented reality", "I created an Artivive layer for the five faces and the full composition."],
    ],
    pictures: [
      image("five-knights-of-the-apocalypse-canvas.webp", "Five Knights of the Apocalypse, photographed as a full unframed canvas print on a wall."),
      image("five-knights-of-the-apocalypse.webp", "Digital view of the full five-panel composition of Five Knights of the Apocalypse."),
    ],
    source: "/projects/5knights",
    sourceLabel: "Explore the Knights of the Apocalypse project",
  },
  {
    sku: "bones-in-the-sky",
    slug: "bones-in-the-sky",
    title: "Bones In The Sky",
    medium: "Photographs and AI prints",
    status: "Print inquiries",
    availability: "inquiry_only",
    currency: "USD",
    shippingMode: "studio_quote",
    originSite: "inthesky",
    story:
      "I gathered animal bones and photographed them against the sky with film and digital cameras. I trained a model on those photographs. In the installation, a visitor can catch one frame from the stream and send it to the printer.",
    facts: [["Studio selection", "Contact the studio for individual sheets, dimensions and availability. Images shown introduce the series."]],
    pictures: [
      image("bones-springbok.jpg", "Springbok Skull, film photograph from Bones In The Sky."),
      image("bones-process.jpg", "Bård photographing bones against the sky."),
      image("bones-print.jpg", "Signed installation print, an example from the series."),
    ],
    source: "/news/bones",
    sourceLabel: "See the installation",
    checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_LINK_BONES_SKY || undefined,
  },
  {
    sku: "q7-display-scope",
    slug: "q7-entity-display-scope",
    title: "Q7 Entity Display Scope",
    medium: "Handheld electronic art object",
    status: "Studio or SuperRare",
    availability: "in_stock",
    unitAmountCents: 55000,
    currency: "USD",
    shippingMode: "standard",
    originSite: "sage-anomaly",
    price: "$550 USD plus shipping",
    story:
      "The Scope gives the Entity a physical presence you can hold. Its screen brings the Entity’s artwork into your hand, and voice and touch let you communicate with it.",
    facts: [
      ["Project", "Tape T Is In The System"],
      [
        "Ordering",
        "Complete card or Apple Pay checkout here on bardionson.art, email the studio for a direct shipping quote, or choose a numbered device via SuperRare (spiral-bardionson.superrare.com / sage-66.sageanomaly.com).",
      ],
      [
        "International orders",
        "Ships with a US USB-C power plug (works with any standard USB-C power adapter). International buyers are responsible for any local import duties or VAT.",
      ],
    ],
    pictures: [
      image("scope.jpg", "Q7 Entity Display Scope."),
      image("scope-detail.jpg", "Q7 Entity Display Scope, device detail."),
    ],
    source: "/process/q7-display-scope",
    sourceLabel: "How the Display Scope developed",
    store: "https://spiral-bardionson.superrare.com/?view=device",
    storeLabel: "Choose a numbered scope for SuperRare checkout",
    variants: [
      {
        sku: "q7-display-scope-us",
        label: "United States Shipping (Card / Apple Pay)",
        price: "$550 USD + US shipping",
        unitAmountCents: 55000,
        currency: "USD",
        availability: "in_stock",
        checkoutUrl:
          process.env.NEXT_PUBLIC_STRIPE_LINK_Q7_SCOPE_US ||
          process.env.NEXT_PUBLIC_STRIPE_LINK_Q7_SCOPE ||
          "https://buy.stripe.com/3cI14o2960bE3HKdJm8N201",
      },
      {
        sku: "q7-display-scope-intl",
        label: "International Shipping (Card / Apple Pay)",
        price: "$550 USD + intl shipping",
        unitAmountCents: 55000,
        currency: "USD",
        availability: "in_stock",
        checkoutUrl:
          process.env.NEXT_PUBLIC_STRIPE_LINK_Q7_SCOPE_INTL ||
          "https://buy.stripe.com/fZufZi00YcYqceggVy8N200",
      },
    ],
  },
];
export const studioWorks = [
  ["Color e-paper frame", "An ESP32 color e-paper frame for Tape T Is In The System."],
  ["Bone head", "A video sculpture with an image projected into the eye."],
  ["Balloon on a gooseneck", "A balloon mounted on a gooseneck rising from a wooden box."],
  ["Projection-mapped balloon", "A moving image mapped onto the surface of a balloon."],
];
