"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Search,
  Network,
  History,
  BookOpen,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import {
  artists,
  exhibitions,
  institutions,
  sources,
  artistCuratorialReadings,
  artistGalleryRepresentations,
  artistStats,
  connections,
  selectArtists,
  RESEARCH_AS_OF,
  FIRST_RECORDED_YEAR,
  type DiscoveryLens,
  type EventKind,
} from "@/lib/research/data";
import ResearchDesk from "./research-desk";
import styles from "./research.module.css";

const kinds: { kind: EventKind; label: string; color: string }[] = [
  { kind: "practice", label: "Work & projects", color: "#c0b0ff" },
  { kind: "sharing", label: "Public sharing", color: "#dfdf8d" },
  { kind: "criticism", label: "Critical writing", color: "#eab18e" },
  { kind: "programme", label: "Programmes", color: "#83c6d7" },
  { kind: "exhibition", label: "Exhibitions", color: "#8fd1b0" },
  { kind: "collection", label: "Collection records", color: "#e6a9c6" },
];
const lenses: { id: DiscoveryLens; label: string; description: string }[] = [
  {
    id: "directory",
    label: "Artist directory",
    description: "An alphabetical list of artists in the research preview.",
  },
  {
    id: "worth-revisiting",
    label: "Worth Revisiting",
    description:
      "Three editorial selections, each with a work to start from and a reason to spend time with it. The date filter applies to their career records.",
  },
  {
    id: "longevity",
    label: "Documented longevity",
    description:
      "Ordered by earliest event in this seed archive. Record span is not continuous practice, and omitted early work can change the order.",
  },
  {
    id: "institutional",
    label: "Institutional context",
    description:
      "Profiles with a documented institutional exhibition or reported collection placement. Relationships and evidence status are shown separately.",
  },
  {
    id: "represented",
    label: "Represented artists",
    description:
      "Artists and selected works with documented current gallery representation. Each profile shows when its sources were checked.",
  },
  {
    id: "public-practice",
    label: "Public practice",
    description:
      "Profiles with researched evidence of publicly sharing work over time. Others may have equally substantial histories that are not researched here.",
  },
  {
    id: "needs-research",
    label: "Expand the archive",
    description:
      "Least-covered profiles first. This prioritises research effort, not artistic potential or lack of activity.",
  },
];
function SourceLink({ id }: { id: string }) {
  const source = sources.find((item) => item.id === id);
  if (!source) return null;
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      title={`${source.relationship}${source.note ? `. ${source.note}` : ""}`}
    >
      {source.title}
      <ArrowUpRight size={12} aria-hidden="true" />
    </a>
  );
}

export default function ResearchDashboard({
  initialArtistId = "robbie-barrat",
}: {
  initialArtistId?: string;
}) {
  const [lens, setLens] = useState<DiscoveryLens>("directory");
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");
  const [selected, setSelected] = useState(initialArtistId);
  const [year, setYear] = useState(2026);
  const [tab, setTab] = useState("career");
  const [programmes, setProgrammes] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const listed = useMemo(
    () => selectArtists(lens, query, tag, year),
    [lens, query, tag, year],
  );
  const active = listed.find((artist) => artist.id === selected) ?? listed[0];
  const stats = active ? artistStats(active.id, year) : null;
  const readings = active ? artistCuratorialReadings(active.id) : [];
  const representations = active ? artistGalleryRepresentations(active.id) : [];
  const chartStart = stats?.first ?? FIRST_RECORDED_YEAR;
  const peers = active ? connections(active.id, year, programmes) : [];
  const allTags = [
    "All",
    ...Array.from(new Set(artists.flatMap((artist) => artist.tags))).sort(),
  ];
  const activeLens = lenses.find((item) => item.id === lens)!;
  function choose(id: string) {
    setSelected(id);
    setFocused(null);
  }
  function exportDossier() {
    if (!active || !stats) return;
    const sourceIds = new Set([
      ...stats.records.flatMap((event) => event.sourceIds),
      ...(active.feature?.sourceIds ?? []),
      ...readings.flatMap((reading) => reading.sourceIds),
      ...representations.flatMap((record) => record.sourceIds),
    ]);
    const payload = {
      artist: active,
      asOf: RESEARCH_AS_OF,
      eventYearThrough: year,
      limitations:
        "Provisional seed archive; no market research or predictive model. Event-year filtering is not a historical information backtest.",
      events: stats.records,
      galleryRepresentations: representations,
      curatorialReadings: readings,
      exhibitions: exhibitions.filter(
        (show) => show.year <= year && show.artistIds.includes(active.id),
      ),
      sources: sources.filter((source) => sourceIds.has(source.id)),
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${active.id}-research.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className={styles.root}>
      <div className={styles.topline}>
        <span>FIELD NOTES / 001</span>
        <span>PUBLIC RESEARCH PREVIEW · {RESEARCH_AS_OF}</span>
      </div>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>ART, BEYOND THE TRANSACTION</p>
          <h1>
            The Invisible
            <br />
            <em>Canon.</em>
          </h1>
          <p className={styles.intro}>
            Follow the work. Trace the connections.
            <br />
            Find the histories a sales chart leaves out.
          </p>
        </div>
        <aside className={styles.heroAside}>
          <span className={styles.liveDot} /> A working archive, open to inquiry
          <p>
            Artist careers, institutional contexts and the people who bring work
            into view. Every record has a source. Every gap stays visible.
          </p>
          <Link href="/news/the-invisible-canon-ai-art-superrare">
            Read the essay that started it <ArrowUpRight size={16} />
          </Link>
        </aside>
      </header>
      <div className={styles.notice}>
        <strong>Public research preview.</strong> Coverage varies by artist.
        Bård Ionson is both a subject and this site&apos;s host.
      </div>
      <div className={styles.metrics}>
        {[
          [artists.length, "seed profiles"],
          [
            exhibitions.filter((item) => item.kind === "exhibition").length,
            "exhibition records",
          ],
          [sources.length, "source references"],
          ["—", "market coverage"],
        ].map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <nav className={styles.tabs} aria-label="Research views">
        {[
          ["career", "Directory & careers", History],
          ["connections", "Exhibition connections", Network],
          ["method", "Method & sources", BookOpen],
        ].map(([id, label, Icon]) => {
          const TabIcon = Icon as typeof History;
          return (
            <button
              key={id as string}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id as string)}
            >
              <TabIcon size={16} />
              {label as string}
            </button>
          );
        })}
      </nav>
      {tab === "method" ? (
        <section className={styles.method}>
          <div>
            <p className={styles.eyebrow}>HOW TO READ THIS ARCHIVE</p>
            <h2>Evidence before a score.</h2>
            <p>
              Dates belong to events, not necessarily to the pages that now host
              them. Source-checked means the linked source supports the record;
              it does not mean that the source is independent.
            </p>
            <h3>What the numbers mean</h3>
            <ul>
              <li>
                <strong>Record span:</strong> calendar years between the
                earliest and latest recorded event, inclusive. It is not an
                audited career length.
              </li>
              <li>
                <strong>Documented years:</strong> distinct years containing a
                seed record. Gaps mean unresearched, not inactive.
              </li>
              <li>
                <strong>Practice years:</strong> years with a project or
                public-sharing record. Exhibitions and acquisitions alone do not
                prove new production.
              </li>
              <li>
                <strong>Connections:</strong> shared exhibition participation,
                with programmes optional. No friendship, influence or
                collaboration is inferred. A programme may overlap an
                exhibition.
              </li>
            </ul>
            <h3>Institutional clout</h3>
            <p>
              We show specialist relevance, relationship type and evidence
              separately. A collection placement, exhibition and donation are
              different records. No brand hierarchy or automatic quality score
              is applied.
            </p>
            <h3>Gallery representation</h3>
            <p>
              Representation requires an explicit statement from an artist or
              gallery. Records show who or what is represented and when the
              sources were checked. The event-year filter applies to the career
              timeline. Representation is reported as of the date on each
              record.
            </p>
            <h3>Next research questions</h3>
            <p>
              Independent criticism, work-level checklists, accession numbers,
              pre-NFT archives and current projects. Market snapshots and tested
              forecasting would require a separate, dated dataset.
            </p>
            <p>
              <strong>Selection disclosure:</strong> this pilot starts from the
              artists discussed in the accompanying essay. It is not
              representative of all media, regions or career stages. Its uneven
              coverage makes comparative potential rankings inappropriate.
            </p>
          </div>
          <div>
            <h3>Source register</h3>
            <p className={styles.muted}>
              Checked for this seed archive on {RESEARCH_AS_OF}. Relationships
              remain visible.
            </p>
            {sources.map((source) => (
              <div key={source.id} className={styles.sourceCard}>
                <SourceLink id={source.id} />
                <p>{source.relationship}</p>
                {source.note && <small>{source.note}</small>}
              </div>
            ))}
          </div>
        </section>
      ) : (
        <>
          <section className={styles.controls} aria-label="Directory filters">
            <label className={styles.search}>
              <Search size={18} />
              <span className="sr-only">
                Search artists, practices or galleries
              </span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Find an artist, practice or gallery…"
              />
            </label>
            <label>
              Medium
              <select
                value={tag}
                onChange={(event) => setTag(event.target.value)}
              >
                {allTags.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className={styles.year}>
              Events through <strong>{year}</strong>
              <input
                aria-label="Filter by event year"
                type="range"
                min={FIRST_RECORDED_YEAR}
                max={2026}
                value={year}
                onChange={(event) => setYear(Number(event.target.value))}
              />
            </label>
          </section>
          <p className={styles.filterNote}>
            Year filter uses event dates. Sources may have been written later;
            this is not a prediction backtest.
          </p>
          <div className={styles.lenses} aria-label="Discovery lens">
            {lenses.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={lens === item.id}
                onClick={() => setLens(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className={styles.lensDescription}>{activeLens.description}</p>
          <div className={styles.workspace}>
            <aside className={styles.directory} aria-label="Artist directory">
              <div className={styles.listHeading}>
                <span>{listed.length} PROFILES</span>
                <span>SELECT TO EXPLORE</span>
              </div>
              {listed.map((artist, index) => {
                const item = artistStats(artist.id, year);
                return (
                  <button
                    type="button"
                    key={artist.id}
                    className={`${styles.artistRow} ${active?.id === artist.id ? styles.selected : ""}`}
                    aria-pressed={active?.id === artist.id}
                    onClick={() => choose(artist.id)}
                  >
                    <span
                      className={styles.monogram}
                      style={{
                        color: artist.color,
                        borderColor: artist.color + "55",
                      }}
                    >
                      {artist.initials}
                    </span>
                    <span>
                      <strong>
                        {lens === "longevity" ? `${index + 1}. ` : ""}
                        {artist.name}
                      </strong>
                      <small>{artist.tags.join(" / ")}</small>
                      <span className={styles.rowMeta}>
                        {item.first === item.last
                          ? item.first
                          : `${item.first}–${item.last}`}{" "}
                        · {item.sourceCount}{" "}
                        {item.sourceCount === 1 ? "source" : "sources"}
                      </span>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                );
              })}
              {!listed.length && (
                <p className={styles.empty}>
                  No profiles match these filters. Try another medium or a later
                  year.
                </p>
              )}
            </aside>
            <section
              className={styles.detail}
              aria-label={
                active ? `${active.name} research dossier` : "Research dossier"
              }
            >
              {active && stats ? (
                <>
                  <div className={styles.profileHead}>
                    <div>
                      <p className={styles.eyebrow}>
                        ARTIST DOSSIER /{" "}
                        {String(artists.indexOf(active) + 1).padStart(3, "0")}
                      </p>
                      <h2>{active.name}</h2>
                      <p>{active.description}</p>
                    </div>
                    <div className={styles.profileActions}>
                      <Link
                        href={`/research/artists/${active.id}`}
                        className={styles.export}
                      >
                        Profile <ArrowUpRight size={14} />
                      </Link>
                      <button
                        type="button"
                        className={styles.export}
                        onClick={exportDossier}
                        aria-label={`Download ${active.name} research dossier`}
                      >
                        <ArrowDownToLine size={17} /> JSON
                      </button>
                    </div>
                  </div>
                  {active.feature && (
                    <section className={styles.artistFeature}>
                      <h3>
                        {active.feature.selected
                          ? "Worth Revisiting"
                          : "Where to start"}
                      </h3>
                      <p>{active.feature.reason}</p>
                      {active.feature.disclosure && (
                        <p>{active.feature.disclosure}</p>
                      )}
                      <div className={styles.sourceLinks}>
                        {active.feature.sourceIds.map((id) => (
                          <SourceLink id={id} key={id} />
                        ))}
                      </div>
                    </section>
                  )}
                  <div className={styles.profileStats}>
                    <div>
                      <strong>{stats.span}</strong>
                      <span>year record span</span>
                    </div>
                    <div>
                      <strong>{stats.years.length}</strong>
                      <span>documented years</span>
                    </div>
                    <div>
                      <strong>{stats.sourceCount}</strong>
                      <span>source references</span>
                    </div>
                    <div>
                      <strong>{stats.exhibitions.length}</strong>
                      <span>shared exhibitions</span>
                    </div>
                  </div>
                  {tab === "career" ? (
                    <>
                      <div className={styles.sectionHeading}>
                        <h3>A career, in records</h3>
                        <span>
                          {chartStart}—{year} / SELECT A MARKER
                        </span>
                      </div>
                      <div
                        className={styles.chart}
                        role="group"
                        aria-label={`Career timeline for ${active.name}, with unrecorded years left empty`}
                      >
                        <div className={styles.axis}>
                          <span>{chartStart}</span>
                          <span>{year > chartStart ? year : ""}</span>
                        </div>
                        {kinds.map(({ kind, label, color }) => (
                          <div className={styles.track} key={kind}>
                            <span>{label}</span>
                            <div className={styles.trackLine}>
                              {Array.from(
                                new Set(
                                  stats.records
                                    .filter((record) => record.kind === kind)
                                    .map((record) => record.year),
                                ),
                              ).map((eventYear) => {
                                const group = stats.records.filter(
                                  (record) =>
                                    record.kind === kind &&
                                    record.year === eventYear,
                                );
                                return (
                                  <button
                                    type="button"
                                    key={eventYear}
                                    className={styles.marker}
                                    style={{
                                      left: `${((eventYear - chartStart) / Math.max(year - chartStart, 1)) * 100}%`,
                                      background: color,
                                    }}
                                    title={`${eventYear}: ${group.map((record) => record.title).join("; ")}`}
                                    aria-label={`${eventYear}, ${label}: ${group.map((record) => record.title).join("; ")}`}
                                    onClick={() => {
                                      setFocused(group[0].id);
                                      document
                                        .getElementById(`record-${group[0].id}`)
                                        ?.scrollIntoView({
                                          behavior: "smooth",
                                          block: "center",
                                        });
                                    }}
                                  >
                                    {group.length > 1 ? group.length : ""}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className={styles.filterNote}>
                        Markers represent documented events, not artistic
                        quality. Empty years have not been established as
                        inactive.
                      </p>
                      <div className={styles.records}>
                        {stats.records.map((record) => (
                          <article
                            key={record.id}
                            className={`${styles.record} ${focused === record.id ? styles.focused : ""}`}
                            id={`record-${record.id}`}
                          >
                            <span className={styles.recordYear}>
                              {record.year}
                            </span>
                            <div>
                              <div className={styles.recordTitle}>
                                <h4>{record.title}</h4>
                                <span
                                  className={
                                    record.status === "artist-reported"
                                      ? styles.reported
                                      : styles.checked
                                  }
                                >
                                  {record.status === "artist-reported"
                                    ? "Artist-reported"
                                    : "Source-checked"}
                                </span>
                              </div>
                              <p>{record.description}</p>
                              <div className={styles.sourceLinks}>
                                {record.sourceIds.map((id) => (
                                  <SourceLink key={id} id={id} />
                                ))}
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={styles.sectionHeading}>
                        <h3>Exhibited alongside</h3>
                        <label className={styles.checkbox}>
                          <input
                            type="checkbox"
                            checked={programmes}
                            onChange={(event) =>
                              setProgrammes(event.target.checked)
                            }
                          />{" "}
                          Include shared programmes
                        </label>
                      </div>
                      {peers.length > 0 ? (
                        <>
                          <svg
                            className={styles.graph}
                            viewBox="0 0 600 300"
                            role="img"
                            aria-label={`${active.name} linked to ${peers.map((item) => item.artist.name).join(", ")} through shared ${programmes ? "exhibitions or programmes" : "exhibitions"}. Use the cards below to explore.`}
                          >
                            {peers.map((item, index) => {
                              const angle =
                                (index / peers.length) * Math.PI * 2 -
                                Math.PI / 2;
                              const x = 300 + 210 * Math.cos(angle);
                              const y = 150 + 100 * Math.sin(angle);
                              return (
                                <g key={item.artist.id}>
                                  <line
                                    x1={300}
                                    y1={150}
                                    x2={x}
                                    y2={y}
                                    stroke="#587a6b"
                                    strokeWidth={
                                      1 + Math.min(item.shared.length, 3)
                                    }
                                  />
                                  <circle
                                    cx={x}
                                    cy={y}
                                    r={15}
                                    fill="#142720"
                                    stroke={item.artist.color}
                                  />
                                  <text
                                    x={x}
                                    y={y + 4}
                                    textAnchor="middle"
                                    fill={item.artist.color}
                                    fontSize={10}
                                  >
                                    {item.artist.initials}
                                  </text>
                                  <text
                                    x={x}
                                    y={y + 31}
                                    textAnchor="middle"
                                    fill="#d8ded5"
                                    fontSize={11}
                                  >
                                    {item.artist.name}
                                  </text>
                                </g>
                              );
                            })}
                            <circle
                              cx={300}
                              cy={150}
                              r={28}
                              fill="#254537"
                              stroke={active.color}
                            />
                            <text
                              x={300}
                              y={155}
                              textAnchor="middle"
                              fill={active.color}
                              fontSize={15}
                            >
                              {active.initials}
                            </text>
                          </svg>
                          <p className={styles.filterNote}>
                            A connection records shared participation, not
                            influence. Programme and exhibition records can
                            describe the same underlying event.
                          </p>
                          {peers.map((item) => (
                            <div className={styles.peer} key={item.artist.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  setLens("directory");
                                  setQuery("");
                                  setTag("All");
                                  choose(item.artist.id);
                                }}
                              >
                                {item.artist.name}
                                <ArrowUpRight size={16} />
                              </button>
                              {item.shared.map((show) => (
                                <div key={show.id}>
                                  <strong>
                                    {show.year} · {show.title}
                                  </strong>
                                  <p>
                                    {show.venue} · {show.kind}
                                  </p>
                                  <small>{show.note}</small>
                                  <div className={styles.sourceLinks}>
                                    {[
                                      show.sourceId,
                                      ...(show.supportingSourceIds ?? []),
                                    ].map((id) => (
                                      <SourceLink key={id} id={id} />
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ))}
                        </>
                      ) : (
                        <p className={styles.empty}>
                          No shared{" "}
                          {programmes
                            ? "exhibition or programme"
                            : "exhibition"}{" "}
                          records in this seed archive for these dates. This is
                          a research gap, not evidence of isolation.
                        </p>
                      )}
                    </>
                  )}
                  {stats.records.some((record) => record.institutionId) && (
                    <section className={styles.institutions}>
                      <h3>Institutional context</h3>
                      {institutions
                        .filter((institution) =>
                          stats.records.some(
                            (record) => record.institutionId === institution.id,
                          ),
                        )
                        .map((institution) => (
                          <div key={institution.id}>
                            <h4>{institution.name}</h4>
                            <p>{institution.context}</p>
                            {stats.records
                              .filter(
                                (record) =>
                                  record.institutionId === institution.id,
                              )
                              .map((record) => (
                                <small key={record.id}>
                                  {record.year} · {record.kind} ·{" "}
                                  {record.status === "artist-reported"
                                    ? "Artist-reported"
                                    : "Source-checked"}
                                </small>
                              ))}
                            <div className={styles.sourceLinks}>
                              <SourceLink id={institution.sourceId} />
                            </div>
                          </div>
                        ))}
                    </section>
                  )}
                  <section className={styles.institutions}>
                    <h3>Gallery representation</h3>
                    {representations.length ? (
                      representations.map((record) => (
                        <div key={record.gallery}>
                          <h4>{record.gallery}</h4>
                          <p>
                            {record.status === "current" ? "Current" : "Former"}
                            {" · "}
                            {record.scope === "artist"
                              ? "Artist representation"
                              : record.workTitle
                                ? `Selected work · ${record.workTitle}`
                                : "Selected works"}
                            {record.startYear && ` · Since ${record.startYear}`}
                            {record.endYear && ` · Ended ${record.endYear}`}
                          </p>
                          <small>Sources checked {record.checkedOn}</small>
                          <div className={styles.sourceLinks}>
                            {record.sourceIds.map((sourceId) => (
                              <SourceLink key={sourceId} id={sourceId} />
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p>
                        Gallery representation is undocumented in this archive.
                      </p>
                    )}
                  </section>
                  {readings.length > 0 && (
                    <section className={styles.institutions}>
                      <h3>Curatorial writing</h3>
                      {readings.map((reading) => (
                        <div key={reading.title}>
                          <h4>{reading.title}</h4>
                          <p>{reading.description}</p>
                          <small>
                            {reading.kind}
                            {reading.year && ` · ${reading.year}`}
                          </small>
                          <div className={styles.sourceLinks}>
                            {reading.sourceIds.map((id) => (
                              <SourceLink key={id} id={id} />
                            ))}
                          </div>
                        </div>
                      ))}
                    </section>
                  )}
                  <section className={styles.gaps}>
                    <h3>What we still need to establish</h3>
                    <ul>
                      {active.gaps.map((gap) => (
                        <li key={gap}>{gap}</li>
                      ))}
                    </ul>
                  </section>
                </>
              ) : (
                <div className={styles.empty}>
                  <h2>A gap is an invitation.</h2>
                  <p>
                    Adjust the filters to explore another documented history.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setTag("All");
                      setLens("directory");
                      setYear(2026);
                    }}
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </section>
          </div>
        </>
      )}
      <section className={styles.bottomNote}>
        <div>
          <p className={styles.eyebrow}>THE NEXT CHAPTER</p>
          <h2>Who have we stopped looking at?</h2>
          <p>
            Breakout detection needs dated market and reception histories. This
            preview establishes the evidence first. It makes no claims that an
            artist is inactive, undervalued or about to succeed.
          </p>
        </div>
        <a href="mailto:Bard@bardIonson.com?subject=Invisible%20Canon%20source%20or%20correction">
          Suggest a source or correction <ExternalLink size={16} />
        </a>
      </section>
      <ResearchDesk />
    </div>
  );
}
