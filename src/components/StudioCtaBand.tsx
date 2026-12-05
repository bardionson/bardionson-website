import Link from "next/link";

interface CtaAction {
  label: string;
  href: string;
}

interface StudioCtaBandProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction: CtaAction;
  secondaryAction?: CtaAction;
}

export default function StudioCtaBand({
  eyebrow = "Collect from this series",
  title,
  description,
  primaryAction,
  secondaryAction,
}: StudioCtaBandProps) {
  return (
    <section className="glassmorphism rounded-2xl border border-primary/30 p-6 sm:p-8 my-12 bg-gradient-to-r from-primary/10 to-transparent">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl font-serif font-normal text-white mb-3">
        {title}
      </h2>
      <p className="text-base text-white/75 leading-relaxed max-w-2xl mb-6">
        {description}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href={primaryAction.href}
          className="rounded-full bg-primary hover:bg-primary-dark px-6 py-2.5 text-sm font-semibold text-white transition-colors"
        >
          {primaryAction.label}
        </Link>
        {secondaryAction && (
          <Link
            href={secondaryAction.href}
            className="rounded-full border border-white/25 hover:bg-white/10 px-6 py-2.5 text-sm font-medium text-white transition-colors"
          >
            {secondaryAction.label}
          </Link>
        )}
      </div>
    </section>
  );
}
