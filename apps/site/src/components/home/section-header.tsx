import type { ReactNode } from "react";

const kicker = "font-mono text-[11px] font-bold uppercase tracking-[0.18em]";

/**
 * The header every home section uses: kicker and title on the left, the
 * explanation and the section's one action on the right, so the row is
 * balanced instead of leaving half the width empty. Stacks on small screens.
 */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        <p className={`${kicker} mb-4 text-muted-foreground`}>{eyebrow}</p>
        <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">{title}</h2>
      </div>
      {(lede || action) && (
        <div className="flex flex-col items-start gap-5">
          {lede && <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{lede}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
