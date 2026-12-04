import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseStudyImage } from "@/app/balloons-in-the-sky/media";

export const studyLink = "text-primary underline underline-offset-4";
export const studyCopy = "max-w-3xl space-y-5 text-lg leading-relaxed text-white/75";

export function StudyLayout({ title, eyebrow, lead, introduction, hero, sections, children }: {
  title: string; eyebrow: string; lead: string; introduction: string;
  hero: CaseStudyImage; sections: [string, string][]; children: ReactNode;
}) {
  return <article className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
    <Link href="/process" className={studyLink + " mb-8 inline-block text-base"}>All process case studies</Link>
    <header className="mb-12 grid items-center gap-10 lg:grid-cols-2">
      <div>
        <p className="mb-5 text-sm uppercase tracking-widest text-primary">{eyebrow}</p>
        <h1 className="mb-5 text-5xl font-bold leading-[1.05] tracking-tighter sm:text-6xl">{title}</h1>
        <p className="mb-5 text-xl text-white/85">Bård Ionson</p>
        <p className="font-serif text-xl leading-relaxed text-white/80 sm:text-2xl">{lead}</p>
        <p className="mt-5 text-lg leading-relaxed text-white/65">{introduction}</p>
      </div>
      <figure>
        <img src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} fetchPriority="high" className="mx-auto max-h-[520px] w-full rounded-2xl object-contain" />
        <figcaption className="mt-3 text-sm leading-relaxed text-white/60">{hero.caption}<span className="mt-1 block">{hero.credit}</span></figcaption>
      </figure>
    </header>
    <nav aria-label="Case study sections" className="mb-16 flex flex-wrap gap-x-6 gap-y-3 border-y border-white/15 py-5 text-base text-white/75">
      {sections.map(([id, label]) => <a key={id} href={"#" + id} className="underline-offset-4 hover:text-primary hover:underline">{label}</a>)}
    </nav>
    {children}
  </article>;
}

export function StudySection({ id, title, eyebrow, children }: { id: string; title: string; eyebrow?: string; children: ReactNode }) {
  return <section id={id} className="mb-20 scroll-mt-24">
    <div className="mb-8">{eyebrow && <p className="mb-3 text-sm uppercase tracking-widest text-primary">{eyebrow}</p>}<h2 className="font-serif text-3xl leading-tight sm:text-4xl">{title}</h2></div>
    {children}
  </section>;
}

export function StudySteps({ label, steps }: { label: string; steps: { title: string; text: string }[] }) {
  return <ol aria-label={label} className="my-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {steps.map((step, index) => <li key={step.title} className="glassmorphism rounded-xl p-5">
      <p aria-hidden="true" className="mb-3 text-sm text-primary">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="mb-3 text-xl font-semibold">{step.title}</h3><p className="text-base leading-relaxed text-white/70">{step.text}</p>
    </li>)}
  </ol>;
}

export function StudyTimeline({ events }: { events: { date: string; title: string; text: string }[] }) {
  return <ol className="space-y-6">{events.map(event => <li key={event.date + event.title} className="grid gap-3 border-t border-white/15 pt-6 sm:grid-cols-[150px_1fr] sm:gap-8">
    <p className="text-base text-primary">{event.date}</p><div><h3 className="mb-2 text-xl font-semibold">{event.title}</h3><p className="max-w-3xl text-base leading-relaxed text-white/70">{event.text}</p></div>
  </li>)}</ol>;
}
