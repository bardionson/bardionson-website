export type EventKind =
  | "practice"
  | "sharing"
  | "criticism"
  | "exhibition"
  | "programme"
  | "collection";
export type EvidenceStatus = "source-checked" | "artist-reported";
export interface ResearchSource {
  id: string;
  title: string;
  url: string;
  relationship: string;
  note?: string;
}
export interface CareerEvent {
  id: string;
  artistId: string;
  year: number;
  title: string;
  description: string;
  kind: EventKind;
  sourceIds: string[];
  status: EvidenceStatus;
  institutionId?: string;
}
export interface ResearchArtist {
  id: string;
  name: string;
  initials: string;
  tags: string[];
  description: string;
  color: string;
  gaps: string[];
}
export interface ResearchExhibition {
  id: string;
  title: string;
  year: number;
  venue: string;
  kind: "exhibition" | "programme";
  artistIds: string[];
  sourceId: string;
  note: string;
}
export interface ResearchInstitution {
  id: string;
  name: string;
  context: string;
  sourceId: string;
}
export const RESEARCH_AS_OF = "2026-12-23";
export const sources: ResearchSource[] = [
  {
    id: "bailey",
    title: "AI Art Just Got Awesome · Artnome",
    url: "https://www.artnome.com/news/2018/3/29/ai-art-just-got-awesome",
    relationship: "Critic and collector; Bailey subsequently collected Barrat",
  },
  {
    id: "sr-first",
    title: "The Lost Robbies · SuperRare",
    url: "https://superrare.com/curation/editorial/775",
    relationship: "Platform editorial",
    note: "Historical account; migrated page dates are not used as event dates.",
  },
  {
    id: "sr-week",
    title: "Generative and AI Art Week · SuperRare",
    url: "https://superrare.com/curation/editorial/2032",
    relationship: "Organising platform",
    note: "The embedded announcement establishes September 2020, despite the migrated page displaying April 2025.",
  },
  {
    id: "brandi",
    title: "Place of Many · SuperRare profile",
    url: "https://superrare.com/placeofmany/collection",
    relationship: "Artist profile on marketplace",
    note: "A platform joining date does not establish the beginning of an artistic career.",
  },
  {
    id: "playform",
    title: "Artists using Playform",
    url: "https://playformart.medium.com/how-crypto-artists-are-using-playform-ai-to-scale-and-augment-creative-processes-playform-a4d880fde26a",
    relationship: "Tool vendor featuring its users",
  },
  {
    id: "crespo",
    title: "Sofia Crespo · Kate Vass Galerie",
    url: "https://www.katevassgalerie.com/sofia-crespo",
    relationship: "Gallery presentation",
  },
  {
    id: "realiti",
    title: "REALITI / RXALITI · Atay Ilgun",
    url: "https://atayilgun.co.uk/2025/03/28/realiti/",
    relationship: "Artist's account",
  },
  {
    id: "xcopy",
    title: "XCOPY · KnownOrigin Editions introduction",
    url: "https://xcopybook.com/introduction",
    relationship: "Collector-supported historical publication",
    note: "Historical account of 2010–2020 public practice; not a continuous audit of every year.",
  },
  {
    id: "xcopy-interview",
    title: "XCOPY interviewed by Cozomo de’ Medici",
    url: "https://xcopybook.com/chapters/an-interview-with-xcopy-by-cozomo-de-medici",
    relationship: "Collector interviewing artist",
  },
  {
    id: "museum",
    title: "Collection Francisco Carolinum · institution's roster",
    url: "https://www.ooekultur.at/exhibition-detail/collection-francisco-carolinum?lang=en",
    relationship: "Organising cultural institution",
    note: "Exhibition starts 9 September 2026; runs through 7 February 2027. The roster does not identify each token or acquisition route.",
  },
  {
    id: "bodleian",
    title: "Alphabets Alive! · Bodleian Libraries",
    url: "https://www.bodleian.ox.ac.uk/about/media/alphabets-alive",
    relationship: "Organising cultural institution",
  },
  {
    id: "bolick",
    title: "Battledore · Books On Books",
    url: "https://books-on-books.com/2023/07/09/books-on-books-collection-bard-ionson/",
    relationship: "Collector and curator; later donor",
    note: "The 2023 account discusses a future donation, not proof of a completed accession at that date.",
  },
  {
    id: "bard-collection",
    title: "Battledore acquisition announcement",
    url: "https://www.prnewswire.com/news-releases/bard-ionsons-battledore-enters-bodleian-libraries-weston-library-collection-as-nft--physical-artifact-302374375.html",
    relationship: "Artist-issued press release",
    note: "Dated February 2025; institutional accession record still needed.",
  },
  {
    id: "fire",
    title: "Painting With Fire · artist documentation",
    url: "https://bardionson.art/projects/painting-with-fire",
    relationship: "Artist's own documentation",
  },
  {
    id: "bard-bio",
    title: "Studio biography and collections",
    url: "https://bardionson.art/collect",
    relationship: "Artist's own documentation",
  },
  {
    id: "balloons",
    title: "Balloons In The Sky · process documentation",
    url: "https://bardionson.art/balloons-in-the-sky",
    relationship: "Artist's own documentation",
  },
  {
    id: "exhibitions",
    title: "Bård Ionson · exhibition record",
    url: "https://bardionson.art/exhibitions",
    relationship: "Artist's own documentation",
  },
  {
    id: "pindar",
    title: "Pindar Van Arman · SuperRare",
    url: "https://superrare.com/vanarman",
    relationship: "Artist profile on marketplace",
  },
];
export const artists: ResearchArtist[] = [
  {
    id: "bard-ionson",
    name: "Bård Ionson",
    initials: "BI",
    tags: ["AI", "GAN", "Installation"],
    description:
      "An ongoing practice moving between photography, custom models, fiction and physical installations.",
    color: "#c0b0ff",
    gaps: [
      "This archive is hosted by the artist; inclusion is disclosed and is not independent endorsement.",
      "Bodleian accession and Alternate Fires acquisition route need institutional records.",
      "Sales and private transactions have not been researched.",
    ],
  },
  {
    id: "robbie-barrat",
    name: "Robbie Barrat",
    initials: "RB",
    tags: ["AI", "GAN"],
    description:
      "Early neural-network experiments, critical advocacy and a foundational SuperRare placement.",
    color: "#ffb88c",
    gaps: [
      "Documentary release dates and their contribution to recognition remain unverified.",
      "Recent production and complete exhibition history are not covered by this seed archive.",
    ],
  },
  {
    id: "sofia-crespo",
    name: "Sofia Crespo",
    initials: "SC",
    tags: ["AI", "Biology"],
    description:
      "Neural-network studies connecting organic forms, speculative biology and machine perception.",
    color: "#95d8b2",
    gaps: [
      "Later projects and institutional holdings are not yet researched.",
      "The 2020 studio visit establishes programme participation, not participation in its virtual exhibition.",
    ],
  },
  {
    id: "brandi-kyle",
    name: "Brandi Kyle",
    initials: "BK",
    tags: ["AI", "Painting"],
    description:
      "Place of Many: fluid-painting textures developed through digital processes and GAN studies.",
    color: "#eea7ca",
    gaps: [
      "The 2018 profile date records joining SuperRare, not the first artwork or first GAN work.",
      "Recent activity is not established by this limited source set.",
    ],
  },
  {
    id: "atay-ilgun",
    name: "Atay Ilgun",
    initials: "AI",
    tags: ["AI", "GAN", "Curation"],
    description:
      "Realiti and subsequent projects explore constructed imagery, datasets and systems.",
    color: "#9dc9ff",
    gaps: [
      "Early collection used its own contract; it should not be labelled a SuperRare mint.",
      "Primary exhibition checklists and full secondary-market history remain to be researched.",
    ],
  },
  {
    id: "xcopy",
    name: "XCOPY",
    initials: "XC",
    tags: ["Glitch", "Animation"],
    description:
      "A public practice of animated experiments developed before and alongside NFT editions.",
    color: "#d7e779",
    gaps: [
      "The early history is a retrospective account with collector involvement.",
      "The present archive does not establish a continuous year-by-year output record or current market activity.",
    ],
  },
  {
    id: "pindar-van-arman",
    name: "Pindar Van Arman",
    initials: "PV",
    tags: ["AI", "Robotics"],
    description:
      "Artificial intelligence and robotic painting, discussed in early platform programmes.",
    color: "#79d5dd",
    gaps: [
      "The 2018 marketplace joining date is not the start of this much longer practice.",
      "Specific works and accession records behind the museum roster remain to be identified.",
    ],
  },
  {
    id: "yura-miron",
    name: "Yura Miron",
    initials: "YM",
    tags: ["Generative", "AI"],
    description:
      "A participant in SuperRare's 2020 exhibition and generative-art discussion.",
    color: "#deb58b",
    gaps: [
      "Only the 2020 programme has been researched here; sparse coverage is not evidence of inactivity.",
      "Earlier work, recent practice, collections and market history need research.",
    ],
  },
];
const e = (
  id: string,
  artistId: string,
  year: number,
  title: string,
  description: string,
  kind: EventKind,
  sourceIds: string[],
  status: EvidenceStatus = "source-checked",
  institutionId?: string,
): CareerEvent => ({
  id,
  artistId,
  year,
  title,
  description,
  kind,
  sourceIds,
  status,
  institutionId,
});
export const events: CareerEvent[] = [
  e(
    "b18",
    "bard-ionson",
    2018,
    "First neural-network experiments",
    "Studio biography dates training on the artist's own oscilloscope imagery to 2018.",
    "practice",
    ["bard-bio"],
    "artist-reported",
  ),
  e(
    "b20",
    "bard-ionson",
    2020,
    "Generative & AI Art Week",
    "Contributed a GPT-2 conversation and appeared in the virtual exhibition roster.",
    "programme",
    ["sr-week"],
  ),
  e(
    "b23",
    "bard-ionson",
    2023,
    "Painting With Fire",
    "A collection examining GAN development through experiments with curated training material.",
    "practice",
    ["fire", "exhibitions"],
    "artist-reported",
  ),
  e(
    "b23x",
    "bard-ionson",
    2023,
    "Battledore in Alphabets Alive!",
    "Books On Books discusses the work in the context of alphabet objects and the exhibition.",
    "exhibition",
    ["bolick", "bodleian"],
    "source-checked",
    "bodleian",
  ),
  e(
    "b24",
    "bard-ionson",
    2024,
    "California Collection in Essen",
    "Artist's record lists REIMAGINE TOMORROW in November 2024.",
    "exhibition",
    ["exhibitions"],
    "artist-reported",
  ),
  e(
    "b25",
    "bard-ionson",
    2025,
    "Battledore donation announced",
    "Artist-issued release reports acceptance of the physical work and token through Robert Bolick's donation. Institutional accession documentation is pending.",
    "collection",
    ["bard-collection"],
    "artist-reported",
    "bodleian",
  ),
  e(
    "b25p",
    "bard-ionson",
    2025,
    "Bones In The Sky at Marfa",
    "Artist documents an interactive image-selection, printing and minting installation.",
    "practice",
    ["exhibitions"],
    "artist-reported",
  ),
  e(
    "b26",
    "bard-ionson",
    2026,
    "Balloons In The Sky",
    "With Jennifer Ionson: photographic fieldwork becomes a generative installation.",
    "practice",
    ["balloons"],
    "artist-reported",
  ),
  e(
    "b26c",
    "bard-ionson",
    2026,
    "Alternate Fires collection placement documented",
    "Studio documentation identifies Alternate Fires as held by Francisco Carolinum. Acquisition date and route are not established here; 2026 is the documentation year.",
    "collection",
    ["fire", "exhibitions"],
    "artist-reported",
    "francisco",
  ),
  e(
    "r18",
    "robbie-barrat",
    2018,
    "Neural art discussed by Jason Bailey",
    "An interview discusses the images and the artist's process; Bailey is also a collector.",
    "criticism",
    ["bailey"],
  ),
  e(
    "r18p",
    "robbie-barrat",
    2018,
    "First SuperRare artwork",
    "SuperRare identifies AI Generated Nude Portrait #1 as its first tokenized artwork in April 2018.",
    "practice",
    ["sr-first"],
  ),
  e(
    "r20",
    "robbie-barrat",
    2020,
    "The Lost Robbies in platform editorial",
    "Included as an editorial topic in the 2020 programme; this is not a claim of personal exhibition participation.",
    "criticism",
    ["sr-week"],
  ),
  e(
    "s20",
    "sofia-crespo",
    2020,
    "foretold botany",
    "Gallery documentation identifies this neural-art work as 2020.",
    "practice",
    ["crespo"],
  ),
  e(
    "s20p",
    "sofia-crespo",
    2020,
    "Studio visit and panel",
    "Listed in the 2020 programme through a studio visit and a panel on female generative artists.",
    "programme",
    ["sr-week"],
  ),
  e(
    "k18",
    "brandi-kyle",
    2018,
    "Joined SuperRare",
    "Profile records September 2018. This dates platform participation only.",
    "programme",
    ["brandi"],
  ),
  e(
    "k20",
    "brandi-kyle",
    2020,
    "Exhibition and interview",
    "Place of Many appears in the virtual exhibition and interview programme.",
    "programme",
    ["sr-week"],
  ),
  e(
    "k21",
    "brandi-kyle",
    2021,
    "Fluids in GAN process documented",
    "Playform describes a dataset of photographs of her own fluid paintings and subsequent curation and animation.",
    "practice",
    ["playform"],
  ),
  e(
    "a19",
    "atay-ilgun",
    2019,
    "Realiti",
    "Artist dates the GAN collection to May 2019 and describes its own Ethereum contract.",
    "practice",
    ["realiti"],
    "artist-reported",
  ),
  e(
    "a25",
    "atay-ilgun",
    2025,
    "RXALITI",
    "Artist presents a thematic continuation of Realiti through a new collection.",
    "practice",
    ["realiti"],
    "artist-reported",
  ),
  e(
    "x10",
    "xcopy",
    2010,
    "Public experiments on Tumblr",
    "Retrospective archive dates the beginning of public Tumblr practice to 2010.",
    "sharing",
    ["xcopy"],
  ),
  e(
    "x20",
    "xcopy",
    2020,
    "A decade of public practice documented",
    "The archive describes sustained sharing through April 2020. This endpoint is not a count of independently checked annual records.",
    "sharing",
    ["xcopy"],
  ),
  e(
    "x22",
    "xcopy",
    2022,
    "Artist and collector discuss the practice",
    "Interview records how the platform's constraints shaped the animated work.",
    "criticism",
    ["xcopy-interview"],
  ),
  e(
    "p18",
    "pindar-van-arman",
    2018,
    "Joined SuperRare",
    "Artist profile records August 2018; practice predates this platform milestone.",
    "programme",
    ["pindar"],
  ),
  e(
    "p20",
    "pindar-van-arman",
    2020,
    "Robotic painting in public discussion",
    "Contributed process articles and participated in the virtual exhibition programme.",
    "programme",
    ["sr-week"],
  ),
  e(
    "y20",
    "yura-miron",
    2020,
    "Generative tools and virtual exhibition",
    "Programme includes an article on generative tools and names Yura Miron in its virtual exhibition.",
    "programme",
    ["sr-week"],
  ),
];
export const exhibitions: ResearchExhibition[] = [
  {
    id: "sr-exhibition",
    title: "Generative & AI Art Exhibit",
    year: 2020,
    venue: "Decentraland / SuperRare",
    kind: "exhibition",
    artistIds: ["bard-ionson", "brandi-kyle", "pindar-van-arman", "yura-miron"],
    sourceId: "sr-week",
    note: "Tracked participants from the embedded 10 September 2020 exhibition announcement. The full roster includes additional artists.",
  },
  {
    id: "sr-programme",
    title: "Generative and AI Art Week",
    year: 2020,
    venue: "SuperRare",
    kind: "programme",
    artistIds: [
      "bard-ionson",
      "brandi-kyle",
      "pindar-van-arman",
      "yura-miron",
      "sofia-crespo",
    ],
    sourceId: "sr-week",
    note: "Shared programme includes talks, articles and studio visits. It does not establish that all participants exhibited together. Overlaps with the virtual exhibition above.",
  },
  {
    id: "fc-collection",
    title: "Collection Francisco Carolinum",
    year: 2026,
    venue: "Francisco Carolinum, Linz",
    kind: "exhibition",
    artistIds: ["bard-ionson", "pindar-van-arman", "xcopy"],
    sourceId: "museum",
    note: "A large group exhibition, September 2026–February 2027. These are the tracked names in the institution's much larger roster. Co-exhibition does not establish collaboration or influence.",
  },
];
export const institutions: ResearchInstitution[] = [
  {
    id: "bodleian",
    name: "Bodleian Libraries, Oxford",
    context:
      "Alphabet objects, artists' books, scholarship and preservation. Exhibition participation and permanent acquisition are separate records.",
    sourceId: "bodleian",
  },
  {
    id: "francisco",
    name: "Francisco Carolinum, Linz",
    context:
      "Photo and media art, with a collection of blockchain-based work. Specialist relevance is distinct from general brand recognition.",
    sourceId: "museum",
  },
];
export function artistEvents(id: string) {
  const direct = events.filter((event) => event.artistId === id);
  const participation: CareerEvent[] = exhibitions
    .filter((show) => show.kind === "exhibition" && show.artistIds.includes(id))
    .map((show) => ({
      id: `${show.id}-${id}`,
      artistId: id,
      year: show.year,
      title: show.title,
      description: `${show.venue}. ${show.note}`,
      kind: "exhibition",
      sourceIds: [show.sourceId],
      status: "source-checked",
      ...(show.id === "fc-collection" ? { institutionId: "francisco" } : {}),
    }));
  return [...direct, ...participation].sort(
    (a, b) => a.year - b.year || a.id.localeCompare(b.id),
  );
}
export function artistStats(id: string, through = 2026) {
  const records = artistEvents(id).filter((event) => event.year <= through);
  const years = Array.from(new Set(records.map((event) => event.year))).sort(
    (a, b) => a - b,
  );
  const practiceYears = Array.from(
    new Set(
      records
        .filter(
          (event) => event.kind === "practice" || event.kind === "sharing",
        )
        .map((event) => event.year),
    ),
  ).sort((a, b) => a - b);
  const shared = exhibitions.filter(
    (show) => show.year <= through && show.artistIds.includes(id),
  );
  return {
    records,
    years,
    practiceYears,
    first: years[0] ?? null,
    last: years.at(-1) ?? null,
    span: years.length ? years[years.length - 1] - years[0] + 1 : 0,
    exhibitions: shared.filter((show) => show.kind === "exhibition"),
    programmes: shared.filter((show) => show.kind === "programme"),
    sourceCount: new Set(records.flatMap((event) => event.sourceIds)).size,
  };
}
export function connections(
  id: string,
  through = 2026,
  includeProgrammes = false,
) {
  return artists
    .filter((artist) => artist.id !== id)
    .map((artist) => ({
      artist,
      shared: exhibitions.filter(
        (show) =>
          show.year <= through &&
          (includeProgrammes || show.kind === "exhibition") &&
          show.artistIds.includes(id) &&
          show.artistIds.includes(artist.id),
      ),
    }))
    .filter((item) => item.shared.length > 0)
    .sort(
      (a, b) =>
        b.shared.length - a.shared.length ||
        a.artist.name.localeCompare(b.artist.name),
    );
}
export type DiscoveryLens =
  | "directory"
  | "longevity"
  | "institutional"
  | "public-practice"
  | "needs-research";
export function selectArtists(
  lens: DiscoveryLens,
  query: string,
  tag: string,
  through: number,
) {
  const filtered = artists.filter(
    (artist) =>
      (tag === "All" || artist.tags.includes(tag)) &&
      `${artist.name} ${artist.tags.join(" ")} ${artist.description}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      artistStats(artist.id, through).records.length > 0,
  );
  if (lens === "institutional")
    return filtered.filter((artist) =>
      artistStats(artist.id, through).records.some(
        (event) => event.institutionId,
      ),
    );
  if (lens === "public-practice")
    return filtered.filter((artist) =>
      artistStats(artist.id, through).records.some(
        (event) => event.kind === "sharing",
      ),
    );
  if (lens === "longevity")
    return filtered.sort(
      (a, b) =>
        (artistStats(a.id, through).first ?? Infinity) -
          (artistStats(b.id, through).first ?? Infinity) ||
        a.name.localeCompare(b.name),
    );
  if (lens === "needs-research")
    return filtered.sort(
      (a, b) =>
        artistStats(a.id, through).sourceCount -
          artistStats(b.id, through).sourceCount ||
        a.name.localeCompare(b.name),
    );
  return filtered.sort((a, b) => a.name.localeCompare(b.name));
}
