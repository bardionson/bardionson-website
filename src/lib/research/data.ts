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
  aliases?: string[];
  feature?: {
    reason: string;
    sourceIds: string[];
    disclosure?: string;
    selected?: true;
  };
}
export interface ResearchExhibition {
  id: string;
  title: string;
  year: number;
  venue: string;
  kind: "exhibition" | "programme";
  artistIds: string[];
  institutionId?: string;
  sourceId: string;
  supportingSourceIds?: string[];
  note: string;
}
export interface ResearchInstitution {
  id: string;
  name: string;
  context: string;
  sourceId: string;
}
export interface GalleryRepresentation {
  artistId: string;
  gallery: string;
  status: "current" | "former";
  scope: "artist" | "selected-works";
  workTitle?: string;
  checkedOn: string;
  startYear?: number;
  endYear?: number;
  sourceIds: string[];
}
interface CuratorialReading {
  title: string;
  kind: string;
  description: string;
  year?: number;
  sourceIds: string[];
}

const curatorialReadings: Record<string, CuratorialReading[]> = {
  "max-dovey": [
    {
      title: "Breath (BRH)",
      kind: "Critical interview and commentary",
      year: 2017,
      description:
        "Régine Debatty discusses the body’s participation in financial systems. Dovey explains the connection between the spirometer’s history in diagnosing miners and the bodily effort required by his computational mining performance.",
      sourceIds: ["dovey-regine"],
    },
  ],
  "marko-zubak": [
    {
      title: "Papertoys and the anonymous office worker",
      kind: "Exhibition coverage quoting a curator",
      year: 2020,
      description:
        "Glas Istre quotes Višnja Slavica Gabout on the figures’ briefcases, ties and repeated forms, reading their humour and expressive qualities alongside criticism of social, economic and political relationships.",
      sourceIds: ["zubak-review"],
    },
  ],
  "moxarra-gonzalez": [
    {
      title: "DYOR: Crypto Glossary",
      kind: "Exhibition curator’s retrospective essay",
      year: 2025,
      description:
        "Nina Roehrs describes Moxarra’s illustrations and Adina Glickstein’s writing as a guide to crypto vocabulary that extends from physical exhibition cards into digital collectibles. This is the exhibition curator’s account.",
      sourceIds: ["roehrs-dyor-essay", "moxarra-glossary"],
    },
  ],
  "cesar-escudero-andaluz": [
    {
      title: "Bittercoin",
      kind: "Institutional curatorial essay",
      year: 2021,
      description:
        "Kim Yoonseo reads the inefficient calculator and accumulating paper through the physical resources consumed by digital capital and the open-source community sustaining cryptocurrency. The essay is published by Nam June Paik Art Center.",
      sourceIds: ["kim-art-commons"],
    },
  ],
  "martin-nadal": [
    {
      title: "Bittercoin",
      kind: "Institutional curatorial essay",
      year: 2021,
      description:
        "Kim Yoonseo reads the inefficient calculator and accumulating paper through the physical resources consumed by digital capital and the open-source community sustaining cryptocurrency. The essay is published by Nam June Paik Art Center.",
      sourceIds: ["kim-art-commons"],
    },
  ],
  "gabriel-dunne": [
    {
      title: "Claves Angelicæ",
      kind: "Gallery work interpretation",
      description:
        "Kate Vass Galerie describes the participant’s construction of a word, charitable transaction and plotted talisman through ritual, desire and the relationship between an action and its material trace.",
      sourceIds: ["claves-gallery"],
    },
  ],
  "cullen-miller": [
    {
      title: "Claves Angelicæ",
      kind: "Gallery work interpretation",
      description:
        "Kate Vass Galerie describes the participant’s construction of a word, charitable transaction and plotted talisman through ritual, desire and the relationship between an action and its material trace.",
      sourceIds: ["claves-gallery"],
    },
  ],
  "oficinas-tk": [
    {
      title: "Still Life",
      kind: "Critical essay",
      description:
        "Wang Xiang reads the golden apple in the foreground and a blurred work by Max Osiris in the background as an alchemical transformation of a nineteenth-century portrait.",
      sourceIds: ["oficinas-pioneers"],
    },
  ],
  "bard-ionson": [
    {
      title: "Bright Land",
      kind: "Critical essay",
      description:
        "Wang Xiang reads the figures and neon forms as an imagined meeting between organic life and machine vision. The essay describes how Ionson brought neural-network imagery and oscilloscope art into the same work.",
      sourceIds: ["oficinas-pioneers"],
    },
    {
      title: "Representation of the Entity (v.4)",
      kind: "Collection interpretation",
      description:
        "The Museum of Crypto Art’s commentary reads the work as part of a larger fiction. It traces how the linked narrative creates a setting for the image, comparable to the way an installation shapes the experience of a work.",
      sourceIds: ["moca-bard-entity", "lee-moca"],
    },
    {
      title: "Battledore",
      kind: "Collector’s essay",
      year: 2023,
      description:
        "Robert Bolick reads the augmented-reality alphabet through the history of the hornbook. He connects the letters’ transformation into corporate imagery with what children learn from digital devices and asks how the physical object complicates the NFT’s claim to ownership.",
      sourceIds: ["bolick"],
    },
    {
      title: "Global Reality",
      kind: "Collection interpretation",
      description:
        "The Edicurial Collection reads the AI-distorted film footage as an invitation to look past the influence of money, power and technology and consider how people might see the world collectively.",
      sourceIds: ["edicurial-global-reality"],
    },
    {
      title: "Painting with Fire",
      kind: "Curated collection essay",
      year: 2023,
      description:
        "Sovrn frames fire as a way to compare generations of GANs. Its essay reads the noise and abstraction associated with older models as deliberate artistic choices and links the recurring motif to invention and destruction.",
      sourceIds: ["sovrn-painting-with-fire"],
    },
    {
      title: "Bård Ionson at MoCDA",
      kind: "Institutional artist profile",
      description:
        "MoCDA describes GANs as collaborators in Ionson’s practice across images and writing, with generation by the model and imagination by the artist shaping the result.",
      sourceIds: ["mocda-bard-profile"],
    },
    {
      title: "Art for Space",
      kind: "Curatorial exhibition context",
      year: 2020,
      description:
        "Chiara Braidotti and Serena Tabacchi explain how the show paired curators’ picks with high-selling early SuperRare works. MoCDA lists Ionson among the exhibiting artists. The studio’s exhibition archive identifies Lake of Styx.",
      sourceIds: ["mocda-art-for-space", "exhibitions"],
    },
  ],
};

export function artistCuratorialReadings(id: string) {
  return curatorialReadings[id] ?? [];
}

export const RESEARCH_AS_OF = "2026-12-25";
export const sources: ResearchSource[] = [
  {
    id: "dovey-regine",
    title:
      "Using respiration to mine crypto-currencies · We Make Money Not Art",
    url: "https://we-make-money-not-art.com/using-respiration-to-mine-crypto-currencies/",
    relationship:
      "Régine Debatty’s contemporary interview and commentary, December 5, 2017",
  },
  {
    id: "zubak-free",
    title: "Marko Zubak on sharing paper toys · Novi list",
    url: "https://www.novilist.hr/ostalo/kultura/izlozbe/marko-zubak-jedini-je-predstavnik-paper-toy-scene-u-hrvatskoj-pogledajte-kakve-igracke-od-papira-radi/",
    relationship: "Newspaper interview with the artist, 2017",
    note: "Dates the freely distributed ye-boT initiative to 2009. The interview is evidence of the artist’s account.",
  },
  {
    id: "zubak-mag",
    title: "II LOVE magazine · issue 1, 2009",
    url: "https://www.yebomaycu.com/2.LOVE/IILOVE_01.pdf",
    relationship: "Artist-published magazine",
    note: "The magazine permits redistribution in its original form.",
  },
  {
    id: "zubak-review",
    title: "Papertoys virtual exhibition · Glas Istre",
    url: "https://www.glasistre.hr/kultura/marko-zubak-virtualno-predstavlja-svoje-papertoyse-644648",
    relationship:
      "Newspaper exhibition coverage, 2020, quoting curator Višnja Slavica Gabout",
  },
  {
    id: "zubak-cv",
    title: "Marko Zubak · studio biography and exhibitions",
    url: "https://www.markozubak.com/about-2/",
    relationship: "Artist’s retrospective career record",
  },
  {
    id: "dada-records",
    title: "Creeps & Weirdos · DADA collection documentation",
    url: "https://github.com/powerdada/dada_sc",
    relationship: "Collection organiser’s repository and contributor register",
    note: "Records October 31, 2017 as the collection launch and first-drawing dates for individual contributors. Repository activity does not establish their current production.",
  },
  {
    id: "dada-tate",
    title: "DADA at Tate Modern · programme announcement",
    url: "https://powerdada.medium.com/dada-at-tate-modern-1f6f8c18e50",
    relationship:
      "Participating organisation’s announcement, November 13, 2019",
    note: "Names the participating artists and selectors for November 29, 2019. Participation included remote drawing. This documents a public programme, with attendance and delivery unconfirmed for each artist.",
  },
  {
    id: "venus-skins",
    title: "Venus Skins · collaborative project",
    url: "https://www.isakost.net/collaborative-projects/",
    relationship: "Collaborating artist Isa Kost’s documentation",
    note: "Identifies the 2021 project’s five collaborators.",
  },
  {
    id: "moxarra-glossary",
    title: "DYOR: Crypto Glossary · Kunsthalle Zürich",
    url: "https://www.kunsthallezurich.ch/de/shop/7898-dyor-crypto-glossary",
    relationship:
      "Institution publishing a project developed for its exhibition",
    note: "Credits Moxarra’s illustrations, Adina Glickstein’s text and collaboration with Spike Art Magazine.",
  },
  {
    id: "roehrs-dyor-essay",
    title: "DYOR: Making Sense of the Crypto Art World · Nina Roehrs",
    url: "https://www.on-curating.org/files/oc/dateiverwaltung/issue63/PDF_to_Download_63/OnCurating_Issue63_WEB.pdf",
    relationship:
      "Exhibition curator’s retrospective essay in OnCurating issue 63, December 2025",
    note: "Essay on printed pages 111–125. Publication year and the 2022–2023 exhibition dates are distinct.",
  },
  {
    id: "claves-archive",
    title: "Claves Angelicæ · Gabriel Dunne",
    url: "https://gabrieldunne.com/claves-angelicae/",
    relationship: "Co-creator’s artwork documentation and exhibition history",
    note: "Lists 2018 presentations and a December 2021 ERC-721 release.",
  },
  {
    id: "claves-gallery",
    title: "Claves Angelicæ · Kate Vass Galerie",
    url: "https://katevassgalerie.squarespace.com/print/p/cullen-miller-claves-angelic",
    relationship: "Exhibiting gallery’s work record",
    note: "Documents the 2018–2019 Perfect & Priceless exhibition. A work listing does not establish ongoing gallery representation.",
  },
  {
    id: "gray-area-2018",
    title: "Distributed Systems · Gray Area Festival 2018",
    url: "https://2018.grayareafestival.io/exhibition/",
    relationship:
      "Presenting organisation’s exhibition checklist and work descriptions",
  },
  {
    id: "bittercoin-zkm",
    title: "Open Codes. Connected Bots · ZKM",
    url: "https://zkm.de/en/exhibition/2019/07/open-codes-connected-bots",
    relationship: "Co-organising institution’s exhibition record",
    note: "The 2019 venue was Chronus Art Center in Shanghai. Includes BitterCoin by Escudero Andaluz and Nadal.",
  },
  {
    id: "bittercoin-macao",
    title: "Bittercoin, The Worst Miner Ever · Art Macao 2021",
    url: "https://www.artmacao.mo/2021/en/artDetail/452",
    relationship: "Presenting festival’s work and venue record",
    note: "Lists the work as 2016 and the exhibition at Mong-Ha Villas from July 23 to October 24, 2021.",
  },
  {
    id: "kim-art-commons",
    title: "The Art Commons, the Condition of the Museum · Kim Yoonseo",
    url: "https://njpart.ggcf.kr/wp-content/uploads/2022/01/The-Art-Commons-the-Condition-of-the-Museum_Kim-Yoonseo.pdf",
    relationship:
      "Curator’s essay published by Nam June Paik Art Center in 2021",
    note: "Discusses Bittercoin on PDF page 9. Publication and exhibition participation are separate records.",
  },
  {
    id: "escudero-2026",
    title: "At the edge of the demiurge · New Media Caucus",
    url: "https://newmediacaucus.org/opportunities/at-the-edge-of-the-demiurge-online-exhibition-at-header-footer-gallery",
    relationship: "Organising arts association’s October 20, 2026 announcement",
    note: "Names César Escudero Andaluz, Dorotea Dolinšek, MORAKANA and Daris Rubio, curated by Rodrigo Guzman-Serrano.",
  },
  {
    id: "dovey-breath",
    title: "Respiratory Mining · Max Dovey",
    url: "https://www.maxdovey.com/respiratory_mining/",
    relationship: "Artist’s work documentation",
  },
  {
    id: "dovey-ual",
    title: "Max Dovey · University of the Arts London",
    url: "https://researchers.arts.ac.uk/1562-max-dovey",
    relationship: "University staff research profile",
    note: "Documents teaching, performance practice and publications. Employment does not establish a museum holding.",
  },
  {
    id: "dovey-treaty",
    title: "The Treaty of Finsbury Park 2025 · Max Dovey",
    url: "https://www.maxdovey.com/interspeciestreaty/",
    relationship: "Participating artist’s report",
    note: "Describes Dovey’s role as collaborative artist and live-action role-play host.",
  },
  {
    id: "kleee-gees",
    title: "kleee02 · Johannes Gees project archive",
    url: "https://johannesgees.com/",
    relationship: "Co-creator’s project documentation",
    note: "Credits Kelian Maissen and dates the Ethereum contract to April 10, 2019. Separately records 2022 projections and cyanotypes.",
  },
  {
    id: "kleee-swissinfo",
    title: "The art of making millions by accident · Swissinfo",
    url: "https://www.swissinfo.ch/eng/business/the-art-of-making-millions-by-accident/47103078",
    relationship: "Reported interview, November 11, 2021",
    note: "Reports limited early buying followed by August 2021 demand. This describes a historical episode, with no current market assessment.",
  },
  {
    id: "kleee-designboom",
    title: "Johannes Gees at Engadin Art Talks · designboom",
    url: "https://www.designboom.com/art/interview-johannes-gees-laser-nfts-engadin-art-talks-02-18-2022/",
    relationship: "Journalist’s interview with the artist, February 18, 2022",
    note: "Discusses Gees and Maissen’s 2019 collaboration and its presentation as a laser projection at Engadin Art Talks 2022.",
  },
  {
    id: "mlo-crypto-art-history",
    title: "History of Crypto Art and NFTs · Martin Lukas Ostachowski",
    url: "https://mlo.art/research/history-of-crypto-art/",
    relationship: "Researcher’s cross-chain chronology and source index",
    note: "A starting point for discovering artists and projects with documented early activity. Follow the individual references to verify claims and look for later work.",
  },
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
    url: "https://superrare.com/placeofmany",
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
    id: "edicurial-global-reality",
    title: "Global Reality · The Edicurial Collection",
    url: "https://www.edicurial.com/collection-gallery-1/global-reality-bard-ionson",
    relationship:
      "Collection publishing its interpretation of a work it acquired",
    note: "March 2021 is the acquisition date. The text’s publication date is unspecified.",
  },
  {
    id: "sovrn-painting-with-fire",
    title: "Painting with Fire · Sovrn",
    url: "https://www.sovrn.art/curated/painting-with-fire/",
    relationship: "Curated collection presentation by the publishing platform",
    note: "The page dates the release to December 2023.",
  },
  {
    id: "mocda-bard-profile",
    title: "Bård Ionson · MoCDA",
    url: "https://www.mocda.org/artists/b%C3%A5rd-ionson",
    relationship: "Institutional artist profile",
  },
  {
    id: "mocda-art-for-space",
    title: "Art for Space · MoCDA",
    url: "https://www.mocda.org/exhibitions/art-for-space",
    relationship: "Exhibition essay by Chiara Braidotti and Serena Tabacchi",
    note: "The public exhibition text describes the role of work captions and names the artists in the show.",
  },
  {
    id: "bard-collection",
    title: "Battledore acquisition announcement",
    url: "https://www.prnewswire.com/news-releases/bard-ionsons-battledore-enters-bodleian-libraries-weston-library-collection-as-nft--physical-artifact-302374375.html",
    relationship: "Artist-issued press release",
    note: "Public announcement dated February 2025. The Bodleian confirmed receipt of the NFT in January 2025.",
  },
  {
    id: "sovrn-francisco-collection",
    title: "Sovrn Ethereum set · Francisco Carolinum",
    url: "https://www.sovrn.art/collections/fransisco-carolinum/",
    relationship: "Donation organiser’s public collection record",
  },
  {
    id: "alternate-fires-transfer",
    title: "Alternate Fires #166 · Ethereum transfer",
    url: "https://etherscan.io/tx/0x926bea73057d8e4b79ee21ccd66a1190ad72960aff0debbf7eb5ee3beae81aef",
    relationship: "Public record of the token transfer on December 7, 2025",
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
    id: "bard-artificial",
    title: "ARTificial Exhibition · studio archive",
    url: "https://bardionson.art/news/artificiallibrary-html",
    relationship:
      "Artist's exhibition checklist and installation documentation",
    note: "The studio text dates the exhibition to June 2019.",
  },
  {
    id: "bard-color-magic",
    title: "Color Magic Planets · Art Blocks",
    url: "https://www.artblocks.io/collection/color-magic-planets-by-bard-ionson",
    relationship: "Publishing platform’s project record",
  },
  {
    id: "bard-artblocks-eight",
    title: "8 · Art Blocks",
    url: "https://www.artblocks.io/collection/8-by-bard-ionson",
    relationship: "Publishing platform’s project record",
  },
  {
    id: "moca-bard-entity",
    title: "Representation of the Entity (v.4) · Museum of Crypto Art",
    url: "https://forum.museumofcryptoart.com/forum/topic/representation-of-the-entity-v-4/",
    relationship:
      "Work-level commentary in the museum’s Genesis Collection forum",
  },
  {
    id: "superrare-spiral",
    title: "./spiral · SuperRare",
    url: "https://superrare.itm.studio/m/spiral-public-opening",
    relationship:
      "Exhibition organiser’s artist roster and opening announcement",
  },
  {
    id: "spiral-tape",
    title: "Tape T Is In The System · studio process archive",
    url: "https://bardionson.art/process/tape-t-is-in-the-system",
    relationship: "Artist's documentation of the work at ./spiral",
  },
  {
    id: "bard-cv",
    title: "Bård Ionson · curriculum vitae",
    url: "https://bardionson.art/cv",
    relationship: "Artist's exhibition record",
  },
  {
    id: "ethdenver-2019-recap",
    title: "ETHDenver 2019 recap · Zack Yanger",
    url: "https://medium.com/@YackZanger/ethdenver-recap-a-weekend-jam-packed-with-creativity-f6b5c4e8d1e9",
    relationship: "SuperRare participant’s contemporary recap",
  },
  {
    id: "ethdenver-2019-makerspace",
    title: "The MakerSpace at ETHDenver 2019 · Jessica Angel",
    url: "https://medium.com/artproject/an-interdisciplinary-ensemble-b882bf428d46",
    relationship:
      "MakerSpace organizer’s account of the gallery and its art programme",
  },
  {
    id: "oficinas-pioneers",
    title: "Among the Pioneers · Wang Xiang",
    url: "https://superrare.com/curation/editorial/86",
    relationship: "Critical essay published by SuperRare",
    note: "The text dates Still Life to February 2019.",
  },
  {
    id: "oficinas-raster",
    title: "Oficinas TK · Raster",
    url: "https://www.raster.art/artist/oficinas-tk/about",
    relationship: "Marketplace profile and bibliography",
  },
  {
    id: "kunsthalle-dyor",
    title: "DYOR · Kunsthalle Zürich",
    url: "https://dyor.kunsthallezurich.ch/",
    relationship:
      "Exhibition organiser’s roster and 24 Seeders programme notes",
  },
  {
    id: "cuttini-defined",
    title: "Defined Undefined · SuperRare",
    url: "https://superrare.com/curation/editorial/4532",
    relationship: "Platform editorial promoting the artist talk and release",
    note: "The text dates the talk and release to December 2020.",
  },
  {
    id: "ethdenver-auction",
    title: "ETHDenver 2020 Art Gallery Auction · OpenSea",
    url: "https://opensea.io/collection/ethdenver-2020-art-gallery-auction",
    relationship: "Auction collection published by IRL Art",
  },
  {
    id: "ethangelist-auction",
    title: "Ethangelist and Ethangelist Video · auction listings",
    url: "https://opensea.io/collection/ethdenver-2020-art-gallery-auction?page=2",
    relationship: "Auction listings and marketplace sale history",
    note: "The collection contains separate Ethangelist and Ethangelist Video entries. The displayed 2.50 WETH last sale is for Ethangelist Video.",
  },
  {
    id: "ethdenver-beeple",
    title: "Beeple’s early NFT auctions · FutureLearn",
    url: "https://www.futurelearn.com/info/courses/nfts-a-practical-guide/0/steps/307430",
    relationship: "Course article naming Beeple’s works at ETHDenver 2020",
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
  {
    id: "lee-chronology",
    title: "Lawrence W. Lee’s career chronology",
    url: "https://lawrenceleeart.com/canon",
    relationship: "Artist’s own documentation",
  },
  {
    id: "avant-barrat",
    title: "Robbie Barrat · Avant Galerie Vossen",
    url: "https://avant-galerie.com/en/artists/robbie-barrat",
    relationship: "Representing gallery",
  },
  {
    id: "lee-gallery-bio",
    title: "Lawrence W. Lee · studio biography",
    url: "https://lawrenceleeart.com/bio",
    relationship: "Artist's own account of gallery representation",
  },
  {
    id: "wilde-meyer-lee",
    title: "Lawrence Lee · Wilde Meyer Gallery",
    url: "https://wildemeyer.com/artist/lawrence-lee/",
    relationship: "Representing gallery",
  },
  {
    id: "sorrel-sky-lee",
    title: "Lawrence Lee · Sorrel Sky Gallery",
    url: "https://sorrelsky.com/collections/lawrence-lee",
    relationship: "Gallery artist page",
  },
  {
    id: "turquoise-tortoise-lee",
    title: "Lawrence Lee · Turquoise Tortoise Gallery",
    url: "https://turquoisetortoise.com/pages/lee-lawrence-artist-profile",
    relationship: "Gallery artist page",
  },
  {
    id: "hash-balloons",
    title: "Balloons In The Sky · project site",
    url: "https://www.inthesky.art/about",
    relationship:
      "Artist’s project page identifies HASH Gallery as the contact for the installation",
  },
  {
    id: "hash-nfc",
    title: "Bård & Jennifer Ionson presented by HASH Gallery · NFC Summit",
    url: "https://nfc26-art-catalogue.nfcsummit.com/exhibition/bard-jennifer-ionson-presented-by-hash-gallery",
    relationship:
      "Fair catalogue documenting the gallery’s presentation of the installation in Lisbon in 2026",
  },
  {
    id: "hash-gallery",
    title: "HASH Gallery",
    url: "https://www.hashgallery.digital/",
    relationship: "Gallery website",
  },
  {
    id: "raster-bard",
    title: "Bård Ionson · Raster",
    url: "https://www.raster.art/artist/bard-ionson",
    relationship: "Digital art aggregator and marketplace profile",
  },
  {
    id: "lee-convergence",
    title: "Convergence: Collaborating Across Realities",
    url: "https://bardionson.art/news/convergence",
    relationship: "Bård Ionson, collaborator and host of this archive",
  },
  {
    id: "lee-convergence-2020",
    title: "Convergence release announcement · June 2020",
    url: "https://www.linkedin.com/pulse/convergence-collaboration-b%C3%A5rd-ionson",
    relationship: "Contemporary release announcement by co-creator Bård Ionson",
  },
  {
    id: "lee-moca",
    title: "Genesis Collection · Museum of Crypto Art",
    url: "https://forum.museumofcryptoart.com/forum/forum/permanent-collection/",
    relationship: "Collection register",
    note: "Lists Convergence Aa. Acquisition date and terms are not documented here.",
  },
  {
    id: "lee-sr",
    title: "Lawrence Lee · SuperRare",
    url: "https://superrare.com/notoriousgangofone",
    relationship: "Artist profile on marketplace",
  },
  {
    id: "lee-ballet",
    title: "Spirit Garden · Ballet Tucson",
    url: "https://ballettucson.org/performances/spirit-garden/",
    relationship: "Presenting institution, 2026 revival programme",
  },
  {
    id: "proof-of-art",
    title: "Proof of Art · Ars Electronica programme archive",
    url: "https://ars.electronica.art/newdigitaldeal/en/proof-of-art/",
    relationship: "Exhibition programme",
    note: "The programme distinguishes the physical venue from its digital branch.",
  },
  {
    id: "nissla-token",
    title: "A true Hodler’s heart · token 1094",
    url: "https://superrare.com/artwork/eth/0x41a322b28d0ff354040e2cbc676f0320d8c8850d/1094",
    relationship: "Artwork record on SuperRare’s original contract",
  },
  {
    id: "nissla-acquisition",
    title: "Francisco Carolinum adds A True HODLER’s Heart",
    url: "https://www.tips.at/nachrichten/linz/kultur/673920-digitale-kunst-bedeutsames-nft-in-die-sammlung-aufgenommen",
    relationship: "Regional reporting, February 2025",
  },
  {
    id: "nissla-teletext",
    title: "Teletext is Art · Ars Electronica",
    url: "https://ars.electronica.art/planetb/en/teletext-is-art/",
    relationship: "Presenting institution",
  },
  {
    id: "florez-studio",
    title: "Gisel Florez · Studio and exhibition history",
    url: "https://www.giselflorez.com/info.html",
    relationship: "Artist’s own documentation",
  },
  {
    id: "florez-violet",
    title: "Violet : Indigo Transmissions of Light · Edicurial Collection",
    url: "https://www.edicurial.com/collection-gallery-1/violet-indigo-transmissions-of-light-giselx",
    relationship: "Collector’s work record and interpretation",
  },
  {
    id: "florez-sr",
    title: "Gisel Florez · SuperRare archive",
    url: "https://web3photo.com/sr/index.html",
    relationship: "Artist’s archive of tokenized photography",
  },
];
export const artists: ResearchArtist[] = [
  {
    id: "marko-zubak",
    name: "Marko Zubak",
    initials: "MZ",
    tags: ["Sculpture", "Animation", "Crypto art"],
    description:
      "Paper sculptures, downloadable toys and virtual characters connect a public practice of sharing with later crypto art.",
    color: "#e5b58e",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "Early project and exhibition dates are partly drawn from the artist’s retrospective accounts.",
    ],
    feature: {
      reason:
        "Start with the freely shared ye-boT initiative and II LOVE magazine, then follow the paper characters into animation and virtual exhibitions. The 2020 exhibition coverage quotes a curator’s reading of the office-worker figures as social criticism.",
      sourceIds: ["zubak-free", "zubak-mag", "zubak-review"],
      selected: true,
    },
  },
  {
    id: "moxarra-gonzalez",
    name: "Moxarra González",
    initials: "MG",
    tags: ["Crypto art", "Illustration"],
    description:
      "An early DADA contributor whose cartoons and collectible imagery also became an institutional guide to crypto culture.",
    color: "#b5df9d",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The first-drawing date is a platform record. It establishes one documented activity date.",
    ],
    aliases: ["Moxarra Gonzales", "Moxarra Gonzalez", "Moxarra"],
    feature: {
      reason:
        "Compare the DADA drawings with DYOR: Crypto Glossary, illustrated with text by Adina Glickstein. The Kunsthalle Zürich record and Nina Roehrs’s essay offer a way to examine how collecting imagery becomes cultural interpretation.",
      sourceIds: ["dada-records", "moxarra-glossary", "roehrs-dyor-essay"],
      selected: true,
    },
  },
  {
    id: "vanesa-stati",
    name: "Vanesa Stati",
    initials: "VS",
    tags: ["Crypto art", "Drawing"],
    description:
      "DADA drawings and collaborative projects provide a route through collective and individual artistic histories.",
    color: "#dcadd0",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The 2019 Tate record is an organiser’s programme announcement and included remote participation.",
    ],
    aliases: ["vVs"],
    feature: {
      reason:
        "Start with the DADA contribution and Venus Skins. Follow the artist’s individual work alongside the collaborations that connect her to other practitioners.",
      sourceIds: ["dada-records", "venus-skins"],
    },
  },
  {
    id: "serste",
    name: "Serste",
    initials: "SS",
    tags: ["Crypto art", "Drawing"],
    description:
      "Serena Stelitano’s DADA drawings and collaborations connect early digital community practice with later collective projects.",
    color: "#a5d0ba",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The 2019 Tate record is an organiser’s programme announcement and included remote participation.",
    ],
    aliases: ["Serena Stelitano"],
    feature: {
      reason:
        "Start with the DADA drawings and Venus Skins. An individual work review and more recent sources would help assess how the practice developed.",
      sourceIds: ["dada-records", "venus-skins"],
    },
  },
  {
    id: "gabriel-dunne",
    name: "Gabriel Dunne",
    initials: "GD",
    tags: ["Generative", "Installation", "Crypto art"],
    description:
      "Co-creator of Claves Angelicæ, a participatory Ethereum work producing a physically drawn talisman.",
    color: "#a6c8e4",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The gallery’s Claves Angelicæ listing establishes an exhibited work. Ongoing gallery representation needs separate evidence.",
    ],
    feature: {
      reason:
        "Start with Claves Angelicæ, made with Cullen Miller. Follow the participant’s action through a charitable transaction into a plotted drawing. The archive separates its 2018 presentations from the 2021 ERC-721 release.",
      sourceIds: ["claves-archive", "claves-gallery", "gray-area-2018"],
      selected: true,
    },
  },
  {
    id: "cullen-miller",
    name: "Cullen Miller",
    initials: "CM",
    tags: ["Generative", "Installation", "Crypto art"],
    description:
      "Co-creator of Claves Angelicæ, a participatory Ethereum work producing a physically drawn talisman.",
    color: "#a6c8e4",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The gallery’s Claves Angelicæ listing establishes an exhibited work. Ongoing gallery representation needs separate evidence.",
    ],
    feature: {
      reason:
        "Start with Claves Angelicæ, made with Gabriel Dunne. Follow the participant’s action through a charitable transaction into a plotted drawing. The archive separates its 2018 presentations from the 2021 ERC-721 release.",
      sourceIds: ["claves-archive", "claves-gallery", "gray-area-2018"],
      selected: true,
    },
  },
  {
    id: "cesar-escudero-andaluz",
    name: "César Escudero Andaluz",
    initials: "CE",
    tags: ["Media art", "Installation"],
    description:
      "Co-creator of Bittercoin, a printing calculator whose mining effort makes computation and resource consumption visible.",
    color: "#dec49a",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The documented exhibitions establish presentation. Museum acquisition and accession details remain unverified.",
    ],
    feature: {
      reason:
        "Start with Bittercoin and Kim Yoonseo’s interpretation of its accumulating paper and mining effort. Compare the work’s physical effects with the economic system it addresses.",
      sourceIds: ["bittercoin-zkm", "bittercoin-macao", "kim-art-commons"],
    },
  },
  {
    id: "martin-nadal",
    name: "Martín Nadal",
    initials: "MN",
    tags: ["Media art", "Installation"],
    description:
      "Co-creator of Bittercoin, a printing calculator whose mining effort makes computation and resource consumption visible.",
    color: "#dec49a",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The documented exhibitions establish presentation. Museum acquisition and accession details remain unverified.",
    ],
    feature: {
      reason:
        "Start with Bittercoin and Kim Yoonseo’s interpretation of its accumulating paper and mining effort. Compare the work’s physical effects with the economic system it addresses.",
      sourceIds: ["bittercoin-zkm", "bittercoin-macao", "kim-art-commons"],
    },
  },
  {
    id: "max-dovey",
    name: "Max Dovey",
    initials: "MD",
    tags: ["Performance", "Media art"],
    description:
      "An artist working with embodied computation, participatory scenarios and alternative economies.",
    color: "#c1b6e4",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The university profile establishes professional context. Collection acquisitions need work-specific records.",
    ],
    feature: {
      reason:
        "Start with Respiratory Mining, which maps breath to mining activity, and follow the practice into collaborative performance and the 2025 Treaty of Finsbury Park.",
      sourceIds: ["dovey-breath", "dovey-ual", "dovey-treaty"],
    },
  },
  {
    id: "johannes-gees",
    name: "Johannes Gees",
    initials: "JG",
    tags: ["Generative", "Installation", "Crypto art"],
    description:
      "Co-creator of kleee02, a 2019 generative work connecting Ethereum tokens, laser projection and later physical outputs.",
    color: "#b5cfe0",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The 2021 buying surge is historical reporting. Later market performance and continuous annual production remain unverified.",
    ],
    feature: {
      reason:
        "Follow kleee02 from the 2019 experiment through the sudden buying reported in 2021 and its presentation in 2022. This offers a documented career episode for studying rediscovery.",
      sourceIds: ["kleee-gees", "kleee-swissinfo", "kleee-designboom"],
    },
  },
  {
    id: "kelian-maissen",
    name: "Kelian Maissen",
    initials: "KM",
    tags: ["Generative", "Installation", "Crypto art"],
    description:
      "Co-creator of kleee02, a 2019 generative work connecting Ethereum tokens, laser projection and later physical outputs.",
    color: "#b5cfe0",
    gaps: [
      "Recent production, complete sales history and current collector holdings need further research.",
      "The 2021 buying surge is historical reporting. Later market performance and continuous annual production remain unverified.",
    ],
    feature: {
      reason:
        "Follow kleee02 from the 2019 experiment through the sudden buying reported in 2021 and its presentation in 2022. This offers a documented career episode for studying rediscovery.",
      sourceIds: ["kleee-gees", "kleee-swissinfo", "kleee-designboom"],
    },
  },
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
      "Public accession identifiers for Battledore and Alternate Fires would help reconcile the institutional and token records.",
      "Sales and private transactions have not been researched.",
    ],
  },
  {
    id: "oficinas-tk",
    name: "Oficinas TK",
    initials: "OT",
    tags: ["Crypto art", "Media art"],
    aliases: ["oficinastk", "Rodolfo Oliveira"],
    description:
      "A digital artist and exhibition maker whose work brings geometry and esoteric imagery into ordinary subjects.",
    color: "#dfbd86",
    feature: {
      selected: true,
      reason:
        "Start with Still Life. A golden apple sits in front of a blurred portrait reworked by Max Osiris, inviting a second look at how images change hands and meanings. Then trace the virtual exhibition spaces Oficinas TK built for other artists.",
      sourceIds: ["oficinas-pioneers", "oficinas-raster", "kunsthalle-dyor"],
      disclosure:
        "Selected by Bård Ionson, who was also featured in Matt Kane’s presentation at DYOR.",
    },
    gaps: [
      "The full Thoreau Centre exhibition roster and recent work need further research.",
    ],
  },
  {
    id: "mattia-cuttini",
    name: "Mattia Cuttini",
    initials: "MC",
    aliases: ["mattiac"],
    tags: ["AI", "Crypto art", "Media art"],
    description:
      "Cuttini works with rubber stamps, distortion and machine-generated patterns, using errors in reproduction as part of the image.",
    color: "#dfc3a8",
    gaps: [
      "The archive documents the Bufficorn exhibit and two 2020 projects. Recent work and collection history need further research.",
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
    aliases: ["Place of Many", "placeofmany"],
    feature: {
      selected: true,
      reason:
        "In Fluids in GAN, Kyle photographed her own poured acrylic paintings and used the images to generate material she then selected and animated. Look at Figs #2 alongside her other fluid works to see how the painted textures change once they move.",
      sourceIds: ["playform", "brandi", "sr-week"],
      disclosure:
        "The site host has collected Kyle’s work, as recorded on her SuperRare profile.",
    },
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
  {
    id: "lawrence-lee",
    name: "Lawrence W. Lee",
    initials: "LL",
    tags: ["Painting", "Digital art", "GAN", "Scenic design"],
    aliases: ["Lawrence Lee", "NotoriousGangOfOne"],
    description:
      "A Southwestern painter whose figures and landscapes connect a decades-long studio practice with digital illustration, GAN collaboration and stage design.",
    color: "#efba91",
    feature: {
      selected: true,
      reason:
        "Start with one of Lee’s original figure paintings and Convergence Aa. Lee’s paintings supplied the training material, and he painted into selected GAN outputs. Comparing them makes his contribution as a painter visible at both ends of the process.",
      sourceIds: ["lee-chronology", "lee-convergence", "lee-moca"],
      disclosure:
        "Bård Ionson, the host of this archive, co-created Convergence with Lee. The process account is a collaborator’s perspective.",
    },
    gaps: [
      "The early career dates come from Lee’s own chronology. The archive does not cover every year of practice.",
      "Individual museum accession records and recent NFT market activity need further research.",
    ],
  },
  {
    id: "nissla",
    name: "Ness Nissla",
    initials: "NN",
    tags: ["Media art", "Teletext", "Crypto art"],
    aliases: ["Nissla", "Bernhard Nessler"],
    description:
      "An Austrian media artist whose early SuperRare work and teletext exhibitions bridge two generations of digital image-making.",
    color: "#d5db94",
    feature: {
      selected: true,
      reason:
        "Follow A True HODLER’s Heart from its 2018 mint to the Francisco Carolinum collection, then look at Nissla’s participation in Teletext is Art. Together they raise a question about how images made for specific technologies survive and circulate.",
      sourceIds: ["nissla-token", "nissla-acquisition", "nissla-teletext"],
    },
    gaps: [
      "The archive records the museum placement from regional reporting. The acquisition terms and full artwork history need further research.",
      "Recent market visibility has not been measured.",
    ],
  },
  {
    id: "gisel-florez",
    name: "Gisel X Florez",
    initials: "GF",
    tags: ["Photography", "Media art", "Crypto art"],
    aliases: ["Gisel Florez", "GiselX"],
    description:
      "A photographer who turns light from New York signage into abstract forms, carrying a studio practice dating to 2003 into tokenized photography.",
    color: "#c4a6ec",
    feature: {
      reason:
        "Start with Violet : Indigo Transmissions of Light. Florez used long exposures to record light from New York City signs, turning familiar commercial displays into abstract forms. The collector’s account describes how the image was made.",
      sourceIds: ["florez-violet", "florez-sr"],
    },
    gaps: [
      "The studio founding date comes from the artist’s history.",
      "The Edicurial entry offers a collector’s interpretation. Acquisition dates and a complete exhibition and sales history remain to be researched.",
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
  {
    id: "dovey-respiration-2017",
    artistId: "max-dovey",
    year: 2017,
    title: "Respiratory Mining / Breath (BRH)",
    description:
      "The studio dates the work to 2017. Régine Debatty’s contemporary interview discusses its use of breathing, economic fiction and embodied computation.",
    kind: "practice",
    sourceIds: ["dovey-breath", "dovey-regine"],
    status: "source-checked",
  },
  {
    id: "zubak-2009",
    artistId: "marko-zubak",
    year: 2009,
    title: "ye-boT initiative and II LOVE",
    description:
      "The artist’s 2017 interview dates the freely distributed paper-toy initiative to 2009. The original magazine permits redistribution.",
    kind: "sharing",
    sourceIds: ["zubak-free", "zubak-mag"],
    status: "source-checked",
  },
  {
    id: "zubak-2020",
    artistId: "marko-zubak",
    year: 2020,
    title: "Papertoys in a virtual exhibition",
    description:
      "Glas Istre reports on the exhibition and quotes curator Višnja Slavica Gabout’s interpretation of Zubak’s figures.",
    kind: "criticism",
    sourceIds: ["zubak-review"],
    status: "source-checked",
  },
  {
    id: "zubak-2023",
    artistId: "marko-zubak",
    year: 2023,
    title: "Paper energy",
    description:
      "The studio CV lists a solo exhibition at Museum Croata insulanus in Prelog.",
    kind: "exhibition",
    sourceIds: ["zubak-cv"],
    status: "artist-reported",
  },
  {
    id: "moxarra-gonzalez-dada-first",
    artistId: "moxarra-gonzalez",
    year: 2014,
    title: "First drawing recorded by DADA",
    description:
      "DADA’s contributor register records a first drawing on the platform in this year.",
    kind: "sharing",
    sourceIds: ["dada-records"],
    status: "source-checked",
  },
  {
    id: "moxarra-gonzalez-dada-2017",
    artistId: "moxarra-gonzalez",
    year: 2017,
    title: "Creeps & Weirdos",
    description:
      "Named contributor to the curated collection launched October 31, 2017.",
    kind: "practice",
    sourceIds: ["dada-records"],
    status: "source-checked",
  },
  {
    id: "vanesa-stati-dada-first",
    artistId: "vanesa-stati",
    year: 2016,
    title: "First drawing recorded by DADA",
    description:
      "DADA’s contributor register records a first drawing on the platform in this year.",
    kind: "sharing",
    sourceIds: ["dada-records"],
    status: "source-checked",
  },
  {
    id: "vanesa-stati-dada-2017",
    artistId: "vanesa-stati",
    year: 2017,
    title: "Creeps & Weirdos",
    description:
      "Named contributor to the curated collection launched October 31, 2017.",
    kind: "practice",
    sourceIds: ["dada-records"],
    status: "source-checked",
  },
  {
    id: "serste-dada-first",
    artistId: "serste",
    year: 2016,
    title: "First drawing recorded by DADA",
    description:
      "DADA’s contributor register records a first drawing on the platform in this year.",
    kind: "sharing",
    sourceIds: ["dada-records"],
    status: "source-checked",
  },
  {
    id: "serste-dada-2017",
    artistId: "serste",
    year: 2017,
    title: "Creeps & Weirdos",
    description:
      "Named contributor to the curated collection launched October 31, 2017.",
    kind: "practice",
    sourceIds: ["dada-records"],
    status: "source-checked",
  },
  {
    id: "marko-zubak-tate-2019",
    artistId: "marko-zubak",
    year: 2019,
    title: "DADA at Tate Modern programme",
    description:
      "DADA’s November 13 announcement names the artist in the November 29 live drawing programme. Some participation was remote. Individual attendance and delivery have not been independently checked.",
    kind: "programme",
    sourceIds: ["dada-tate"],
    status: "artist-reported",
  },
  {
    id: "moxarra-gonzalez-tate-2019",
    artistId: "moxarra-gonzalez",
    year: 2019,
    title: "DADA at Tate Modern programme",
    description:
      "DADA’s November 13 announcement names the artist in the November 29 live drawing programme. Some participation was remote. Individual attendance and delivery have not been independently checked.",
    kind: "programme",
    sourceIds: ["dada-tate"],
    status: "artist-reported",
  },
  {
    id: "vanesa-stati-tate-2019",
    artistId: "vanesa-stati",
    year: 2019,
    title: "DADA at Tate Modern programme",
    description:
      "DADA’s November 13 announcement names the artist in the November 29 live drawing programme. Some participation was remote. Individual attendance and delivery have not been independently checked.",
    kind: "programme",
    sourceIds: ["dada-tate"],
    status: "artist-reported",
  },
  {
    id: "serste-tate-2019",
    artistId: "serste",
    year: 2019,
    title: "DADA at Tate Modern programme",
    description:
      "DADA’s November 13 announcement names the artist in the November 29 live drawing programme. Some participation was remote. Individual attendance and delivery have not been independently checked.",
    kind: "programme",
    sourceIds: ["dada-tate"],
    status: "artist-reported",
  },
  {
    id: "vanesa-stati-venus-2021",
    artistId: "vanesa-stati",
    year: 2021,
    title: "Venus Skins",
    description:
      "Isa Kost documents the artist among five collaborators in this 2021 project.",
    kind: "practice",
    sourceIds: ["venus-skins"],
    status: "artist-reported",
  },
  {
    id: "serste-venus-2021",
    artistId: "serste",
    year: 2021,
    title: "Venus Skins",
    description:
      "Isa Kost documents the artist among five collaborators in this 2021 project.",
    kind: "practice",
    sourceIds: ["venus-skins"],
    status: "artist-reported",
  },
  {
    id: "gabriel-dunne-claves-2018",
    artistId: "gabriel-dunne",
    year: 2018,
    title: "Claves Angelicæ",
    description:
      "Gray Area’s checklist credits both artists for the participatory installation connecting an Ethereum transaction to a physically drawn talisman.",
    kind: "practice",
    sourceIds: ["gray-area-2018"],
    status: "source-checked",
  },
  {
    id: "gabriel-dunne-claves-2021",
    artistId: "gabriel-dunne",
    year: 2021,
    title: "Claves Angelicæ ERC-721 release",
    description:
      "The co-creator’s project archive dates the token release to December 16, 2021.",
    kind: "practice",
    sourceIds: ["claves-archive"],
    status: "artist-reported",
  },
  {
    id: "cullen-miller-claves-2018",
    artistId: "cullen-miller",
    year: 2018,
    title: "Claves Angelicæ",
    description:
      "Gray Area’s checklist credits both artists for the participatory installation connecting an Ethereum transaction to a physically drawn talisman.",
    kind: "practice",
    sourceIds: ["gray-area-2018"],
    status: "source-checked",
  },
  {
    id: "cullen-miller-claves-2021",
    artistId: "cullen-miller",
    year: 2021,
    title: "Claves Angelicæ ERC-721 release",
    description:
      "The co-creator’s project archive dates the token release to December 16, 2021.",
    kind: "practice",
    sourceIds: ["claves-archive"],
    status: "artist-reported",
  },
  {
    id: "cesar-escudero-andaluz-bittercoin-2016",
    artistId: "cesar-escudero-andaluz",
    year: 2016,
    title: "Bittercoin, The Worst Miner Ever",
    description: "Art Macao dates the calculator-based mining work to 2016.",
    kind: "practice",
    sourceIds: ["bittercoin-macao"],
    status: "source-checked",
  },
  {
    id: "cesar-escudero-andaluz-kim-2021",
    artistId: "cesar-escudero-andaluz",
    year: 2021,
    title: "Bittercoin in The Art Commons",
    description:
      "Kim Yoonseo discusses the calculator’s accumulating paper, resource use and open-source infrastructure.",
    kind: "criticism",
    sourceIds: ["kim-art-commons"],
    status: "source-checked",
  },
  {
    id: "martin-nadal-bittercoin-2016",
    artistId: "martin-nadal",
    year: 2016,
    title: "Bittercoin, The Worst Miner Ever",
    description: "Art Macao dates the calculator-based mining work to 2016.",
    kind: "practice",
    sourceIds: ["bittercoin-macao"],
    status: "source-checked",
  },
  {
    id: "martin-nadal-kim-2021",
    artistId: "martin-nadal",
    year: 2021,
    title: "Bittercoin in The Art Commons",
    description:
      "Kim Yoonseo discusses the calculator’s accumulating paper, resource use and open-source infrastructure.",
    kind: "criticism",
    sourceIds: ["kim-art-commons"],
    status: "source-checked",
  },
  {
    id: "moxarra-2025-essay",
    artistId: "moxarra-gonzalez",
    year: 2025,
    title: "DYOR curatorial essay",
    description:
      "Nina Roehrs’s retrospective essay discusses Crypto Glossary and documents the digital exhibition space. The essay was published in December 2025.",
    kind: "criticism",
    sourceIds: ["roehrs-dyor-essay"],
    status: "source-checked",
  },
  {
    id: "dovey-treaty-2025",
    artistId: "max-dovey",
    year: 2025,
    title: "The Treaty of Finsbury Park 2025",
    description:
      "Dovey reports work as a collaborative artist and live-action role-play host in the project.",
    kind: "practice",
    sourceIds: ["dovey-treaty"],
    status: "artist-reported",
  },
  {
    id: "johannes-gees-kleee-2019",
    artistId: "johannes-gees",
    year: 2019,
    title: "kleee02",
    description:
      "The artist archive dates the shared generative project’s Ethereum contract to April 10, 2019.",
    kind: "practice",
    sourceIds: ["kleee-gees"],
    status: "artist-reported",
  },
  {
    id: "johannes-gees-kleee-2021",
    artistId: "johannes-gees",
    year: 2021,
    title: "A sudden buying surge",
    description:
      "Swissinfo reports limited initial interest followed by demand in August 2021, giving a dated account of market rediscovery.",
    kind: "criticism",
    sourceIds: ["kleee-swissinfo"],
    status: "source-checked",
  },
  {
    id: "johannes-gees-kleee-2022",
    artistId: "johannes-gees",
    year: 2022,
    title: "kleee02 laser projection",
    description:
      "Gees’s interview discusses the shared project’s presentation at Engadin Art Talks. It establishes the work’s later presentation, with individual attendance unverified for Maissen.",
    kind: "exhibition",
    sourceIds: ["kleee-designboom"],
    status: "source-checked",
  },
  {
    id: "kelian-maissen-kleee-2019",
    artistId: "kelian-maissen",
    year: 2019,
    title: "kleee02",
    description:
      "The artist archive dates the shared generative project’s Ethereum contract to April 10, 2019.",
    kind: "practice",
    sourceIds: ["kleee-gees"],
    status: "artist-reported",
  },
  {
    id: "kelian-maissen-kleee-2021",
    artistId: "kelian-maissen",
    year: 2021,
    title: "A sudden buying surge",
    description:
      "Swissinfo reports limited initial interest followed by demand in August 2021, giving a dated account of market rediscovery.",
    kind: "criticism",
    sourceIds: ["kleee-swissinfo"],
    status: "source-checked",
  },
  {
    id: "kelian-maissen-kleee-2022",
    artistId: "kelian-maissen",
    year: 2022,
    title: "kleee02 laser projection",
    description:
      "Gees’s interview discusses the shared project’s presentation at Engadin Art Talks. It establishes the work’s later presentation, with individual attendance unverified for Maissen.",
    kind: "exhibition",
    sourceIds: ["kleee-designboom"],
    status: "source-checked",
  },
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
    "b18-bright-land",
    "bard-ionson",
    2018,
    "Bright Land",
    "Wang Xiang dates this work combining neural-network imagery and oscilloscope art to December 2018.",
    "practice",
    ["oficinas-pioneers"],
  ),
  e(
    "b19-artificial",
    "bard-ionson",
    2019,
    "ARTificial at Bull Run Library",
    "The June 2019 solo exhibition in Manassas, Virginia, brought AI imagery, augmented reality and blockchain-linked art into a public library. The studio checklist includes Bright Land.",
    "exhibition",
    ["bard-artificial", "bard-cv"],
    "artist-reported",
  ),
  e(
    "b21-color-magic",
    "bard-ionson",
    2021,
    "Color Magic Planets",
    "Art Blocks released 256 unique works on May 1. The project uses token data to generate layered shapes and colours. Art Blocks credits Liza Grace’s Colorform Multiverse as the source artwork.",
    "practice",
    ["bard-color-magic"],
  ),
  e(
    "b21-eight",
    "bard-ionson",
    2021,
    "8",
    "Art Blocks released the generative series on October 22.",
    "practice",
    ["bard-artblocks-eight"],
  ),
  e(
    "b20-ethdenver",
    "bard-ionson",
    2020,
    "Ethangelist at ETHDenver",
    "Ionson exhibited Ethangelist in Denver. The ETHDenver Art Gallery Auction catalogues Ethangelist and Ethangelist Video, and includes Beeple’s SUPER EXTRACTION. OpenSea lists a last sale of 2.50 WETH for Ethangelist Video.",
    "exhibition",
    ["bard-cv", "ethdenver-auction", "ethangelist-auction", "ethdenver-beeple"],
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
    "Bodleian Libraries confirms receipt of Battledore NFT",
    "The Bodleian confirmed receipt of the NFT on January 13, 2025, and archived the accompanying video and photographs. The public announcement documents Robert Bolick’s donation of the artwork, including its physical component.",
    "collection",
    ["bard-collection"],
    "source-checked",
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
    "b25fc",
    "bard-ionson",
    2025,
    "Alternate Fires enters the Francisco Carolinum collection",
    "Sovrn identifies Alternate Fires as part of its donation to the museum’s permanent collection of photography and media art. The Ethereum record shows token #166 transferring on December 7, 2025. The museum’s 2026–27 exhibition documents the later presentation.",
    "collection",
    ["sovrn-francisco-collection", "alternate-fires-transfer", "museum"],
    "source-checked",
    "francisco",
  ),
  e(
    "oficinas-still-life",
    "oficinas-tk",
    2019,
    "Still Life",
    "Wang Xiang dates the work to February 2019 and discusses how it draws on still-life painting and a digital work by Max Osiris.",
    "practice",
    ["oficinas-pioneers"],
  ),
  e(
    "oficinas-thoreau",
    "oficinas-tk",
    2019,
    "Thoreau Centre for the Blockchain Arts founded",
    "Raster dates the founding to 2019. Wang Xiang describes the virtual exhibition spaces in Cryptovoxels and Decentraland as a way to present and preserve other crypto artists’ work.",
    "programme",
    ["oficinas-raster", "oficinas-pioneers"],
  ),
  e(
    "cuttini-art-for-space",
    "mattia-cuttini",
    2020,
    "Art for Space",
    "MoCDA lists Cuttini among the exhibiting artists in its study comparing curators’ picks with high-selling early SuperRare work.",
    "exhibition",
    ["mocda-art-for-space"],
  ),
  e(
    "cuttini-defined",
    "mattia-cuttini",
    2020,
    "Defined Undefined",
    "Cuttini fed hand-stamped images into Playform to explore how machine-generated patterns and glitches transform the marks made by hand.",
    "practice",
    ["cuttini-defined"],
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
  e(
    "lee76",
    "lawrence-lee",
    1976,
    "First solo exhibition",
    "Lee’s chronology identifies Knox and Campbell Gallery in Tucson as the venue for his first solo exhibition in May 1976.",
    "exhibition",
    ["lee-chronology"],
    "artist-reported",
  ),
  e(
    "lee89",
    "lawrence-lee",
    1989,
    "The Mirror",
    "Lee’s chronology dates publication of the children’s book he wrote and illustrated digitally to 1989.",
    "practice",
    ["lee-chronology"],
    "artist-reported",
  ),
  e(
    "lee16",
    "lawrence-lee",
    2016,
    "Spirit Garden premieres",
    "Lee’s chronology credits him with artwork and visual design for Chieko Imada’s Ballet Tucson production.",
    "practice",
    ["lee-chronology"],
    "artist-reported",
    "ballet-tucson",
  ),
  e(
    "lee18",
    "lawrence-lee",
    2018,
    "Joined SuperRare",
    "The marketplace profile records a November 2018 joining date under the handle NotoriousGangOfOne.",
    "programme",
    ["lee-sr"],
  ),
  e(
    "lee20",
    "lawrence-lee",
    2020,
    "Convergence with Bård Ionson",
    "The collaborators selected GAN outputs made from Lee’s paintings. Lee painted into the selected outputs, and some of the results became material for further training.",
    "practice",
    ["lee-convergence", "lee-convergence-2020", "lee-moca"],
    "artist-reported",
  ),
  e(
    "lee26",
    "lawrence-lee",
    2026,
    "Spirit Garden returns",
    "Ballet Tucson’s October programme credits Lee’s artwork in the revival of Chieko Imada’s production.",
    "programme",
    ["lee-ballet"],
    "source-checked",
    "ballet-tucson",
  ),
  e(
    "nissla18",
    "nissla",
    2018,
    "A True HODLER’s Heart",
    "The work was minted on SuperRare’s original shared contract as token 1094.",
    "practice",
    ["nissla-token", "nissla-acquisition"],
  ),
  e(
    "nissla22",
    "nissla",
    2022,
    "Teletext is Art",
    "Ars Electronica lists Nissla in a programme exploring artworks made for teletext and their preservation as NFTs.",
    "exhibition",
    ["nissla-teletext"],
  ),
  e(
    "nissla25",
    "nissla",
    2025,
    "A True HODLER’s Heart enters Francisco Carolinum",
    "A regional report documents the work entering the museum’s collection. The purchase or donation terms are unspecified.",
    "collection",
    ["nissla-acquisition", "nissla-token"],
    "source-checked",
    "francisco",
  ),
  e(
    "florez03",
    "gisel-florez",
    2003,
    "Photography studio founded",
    "Florez dates the founding of her New York art and photography studio to 2003.",
    "practice",
    ["florez-studio"],
    "artist-reported",
  ),
];
export const exhibitions: ResearchExhibition[] = [
  {
    id: "gray-area-distributed-2018",
    title: "Distributed Systems",
    year: 2018,
    venue: "Gray Area Festival, San Francisco",
    kind: "exhibition",
    artistIds: ["gabriel-dunne", "cullen-miller"],
    sourceId: "gray-area-2018",
    note: "The organiser’s checklist credits both artists for Claves Angelicæ. It also lists Sarah Friend, Primavera De Filippi, Harm van den Dorpel and other artists outside the current directory.",
  },
  {
    id: "perfect-priceless-2018",
    title: "Perfect & Priceless",
    year: 2018,
    venue: "Kate Vass Galerie, Zürich",
    kind: "exhibition",
    artistIds: ["gabriel-dunne", "cullen-miller"],
    sourceId: "claves-gallery",
    supportingSourceIds: ["claves-archive"],
    note: "The gallery records Claves Angelicæ in the 2018–2019 exhibition. This record uses the opening year.",
  },
  {
    id: "connected-bots-2019",
    title: "Open Codes. Connected Bots",
    year: 2019,
    venue: "Chronus Art Center, Shanghai",
    kind: "exhibition",
    artistIds: ["cesar-escudero-andaluz", "martin-nadal"],
    institutionId: "chronus-zkm",
    sourceId: "bittercoin-zkm",
    note: "Co-produced by Chronus Art Center and ZKM. Both artists are credited for BitterCoin.",
  },
  {
    id: "art-macao-bittercoin-2021",
    title: "Art Macao · Bittercoin",
    year: 2021,
    venue: "Mong-Ha Villas, Macao",
    kind: "exhibition",
    artistIds: ["cesar-escudero-andaluz", "martin-nadal"],
    sourceId: "bittercoin-macao",
    note: "The festival lists Bittercoin from July 23 to October 24, 2021.",
  },
  {
    id: "edge-demiurge-2026",
    title: "At the edge of the demiurge",
    year: 2026,
    venue: "Header/Footer Gallery, online",
    kind: "exhibition",
    artistIds: ["cesar-escudero-andaluz"],
    sourceId: "escudero-2026",
    note: "New Media Caucus’s October announcement names the artist. Curated by Rodrigo Guzman-Serrano.",
  },
  {
    id: "dada-tate-programme-2019",
    title: "DADA at Tate Modern · live drawing programme",
    year: 2019,
    venue: "Tate Modern, London, and remote participation",
    kind: "programme",
    artistIds: ["marko-zubak", "moxarra-gonzalez", "vanesa-stati", "serste"],
    sourceId: "dada-tate",
    note: "DADA’s announcement names all four artists among the participating roster for November 29. The programme included remote contributions. This is an announced programme relationship.",
  },
  {
    id: "dyor-crypto-glossary-2022",
    title: "DYOR · Crypto Glossary",
    year: 2022,
    venue: "Kunsthalle Zürich",
    kind: "exhibition",
    artistIds: ["moxarra-gonzalez"],
    institutionId: "kunsthalle-zurich",
    sourceId: "moxarra-glossary",
    supportingSourceIds: ["roehrs-dyor-essay"],
    note: "Moxarra’s illustrations and Adina Glickstein’s text were developed with Spike Art Magazine for the 2022–2023 exhibition curated by Nina Roehrs.",
  },
  {
    id: "spiral-fondazione-aversano",
    title: "./spiral",
    year: 2026,
    venue: "Fondazione Aversano, New York",
    kind: "exhibition",
    artistIds: [
      "bard-ionson",
      "atay-ilgun",
      "pindar-van-arman",
      "robbie-barrat",
    ],
    sourceId: "superrare-spiral",
    supportingSourceIds: ["spiral-tape"],
    note: "Curated by Atay Ilgun and Jonathan Carmel. The organiser lists eleven exhibitors, including the four artists tracked here. Ionson’s studio documents Tape T Is In The System in the installation.",
  },
  {
    id: "dyor-matt-kane-24-seeders",
    title: "DYOR · 24 Seeders, Matt Kane presentation",
    year: 2022,
    venue: "Kunsthalle Zürich",
    kind: "exhibition",
    artistIds: [
      "bard-ionson",
      "oficinas-tk",
      "lawrence-lee",
      "gisel-florez",
      "xcopy",
    ],
    sourceId: "kunsthalle-dyor",
    note: "Kunsthalle Zürich names these artists among those featured in Matt Kane’s presentation within 24 Seeders, part of the exhibition curated by Nina Roehrs.",
  },
  {
    id: "ethdenver-bufficorn-2019",
    title: "SuperRare Bufficorn exhibition",
    year: 2019,
    venue: "ETHDenver MakerSpace, Denver",
    kind: "exhibition",
    artistIds: ["bard-ionson", "mattia-cuttini"],
    sourceId: "ethdenver-2019-recap",
    supportingSourceIds: ["ethdenver-2019-makerspace", "bard-cv"],
    note: "Ionson’s CV lists Bufficorn. SuperRare’s recap names Mattia Cuttini’s The Dark Side of the Bufficorn as the winning work. These are the two tracked artists with a documented link to this exhibit.",
  },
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
    artistIds: ["bard-ionson", "pindar-van-arman", "xcopy", "nissla"],
    institutionId: "francisco",
    sourceId: "museum",
    note: "A large group exhibition, September 2026–February 2027. These are the tracked names in the institution's much larger roster. Co-exhibition does not establish collaboration or influence.",
  },
  {
    id: "proof-of-art-digital",
    title: "Proof of Art · digital exhibition",
    year: 2021,
    venue: "Digital Francisco Carolinum",
    kind: "exhibition",
    artistIds: ["gisel-florez", "nissla"],
    institutionId: "francisco",
    sourceId: "proof-of-art",
    note: "The venue’s digital branch lists both artists in its exhibition roster.",
  },
];
export const institutions: ResearchInstitution[] = [
  {
    id: "chronus-zkm",
    name: "Chronus Art Center / ZKM",
    context:
      "Media-art institutions that co-produced Open Codes. Connected Bots in Shanghai in 2019. The evidence establishes exhibition participation.",
    sourceId: "bittercoin-zkm",
  },
  {
    id: "kunsthalle-zurich",
    name: "Kunsthalle Zürich",
    context:
      "Contemporary-art institution presenting DYOR in 2022–2023. Project participation and collection accession require separate evidence.",
    sourceId: "moxarra-glossary",
  },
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
  {
    id: "ballet-tucson",
    name: "Ballet Tucson",
    context:
      "Lee’s visual work is credited in the company’s staging of Spirit Garden.",
    sourceId: "lee-ballet",
  },
];
export const galleryRepresentations: GalleryRepresentation[] = [
  {
    artistId: "robbie-barrat",
    gallery: "Avant Galerie Vossen",
    status: "current",
    scope: "artist",
    checkedOn: "2026-12-23",
    sourceIds: ["avant-barrat"],
  },
  {
    artistId: "lawrence-lee",
    gallery: "Wilde Meyer Gallery",
    status: "current",
    scope: "artist",
    checkedOn: "2026-12-23",
    sourceIds: ["lee-gallery-bio", "wilde-meyer-lee"],
  },
  {
    artistId: "lawrence-lee",
    gallery: "Sorrel Sky Gallery",
    status: "current",
    scope: "artist",
    checkedOn: "2026-12-23",
    sourceIds: ["lee-gallery-bio", "sorrel-sky-lee"],
  },
  {
    artistId: "lawrence-lee",
    gallery: "Turquoise Tortoise Gallery",
    status: "current",
    scope: "artist",
    checkedOn: "2026-12-23",
    sourceIds: ["lee-gallery-bio", "turquoise-tortoise-lee"],
  },
  {
    artistId: "bard-ionson",
    gallery: "HASH Gallery",
    status: "current",
    scope: "selected-works",
    workTitle: "Balloons In The Sky",
    checkedOn: "2026-12-23",
    sourceIds: ["hash-balloons", "hash-nfc", "hash-gallery"],
  },
];

export function artistGalleryRepresentations(id: string) {
  return galleryRepresentations.filter((record) => record.artistId === id);
}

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
      sourceIds: [show.sourceId, ...(show.supportingSourceIds ?? [])],
      status: "source-checked",
      institutionId: show.institutionId,
    }));
  return [...direct, ...participation].sort(
    (a, b) => a.year - b.year || a.id.localeCompare(b.id),
  );
}
export const FIRST_RECORDED_YEAR = Math.min(
  ...events.map((event) => event.year),
  ...exhibitions.map((show) => show.year),
);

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
  | "worth-revisiting"
  | "longevity"
  | "institutional"
  | "represented"
  | "public-practice"
  | "needs-research";
export function selectArtists(
  lens: DiscoveryLens,
  query: string,
  tag: string,
  through: number,
) {
  const search = query.trim().toLowerCase();
  const filtered = artists.filter(
    (artist) =>
      (tag === "All" || artist.tags.includes(tag)) &&
      `${artist.name} ${artist.aliases?.join(" ") ?? ""} ${artist.tags.join(" ")} ${artist.description} ${artistGalleryRepresentations(
        artist.id,
      )
        .map((record) => record.gallery)
        .join(" ")}`
        .toLowerCase()
        .includes(search) &&
      artistStats(artist.id, through).records.length > 0,
  );
  if (lens === "worth-revisiting")
    return filtered
      .filter((artist) => artist.feature?.selected)
      .sort((a, b) => a.name.localeCompare(b.name));
  if (lens === "institutional")
    return filtered.filter((artist) =>
      artistStats(artist.id, through).records.some(
        (event) => event.institutionId,
      ),
    );
  if (lens === "represented")
    return filtered
      .filter((artist) =>
        artistGalleryRepresentations(artist.id).some(
          (record) => record.status === "current",
        ),
      )
      .sort((a, b) => a.name.localeCompare(b.name));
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
