import type { ReactNode } from "react";

export function SectionLabel({
  index,
  id,
  children,
}: {
  index: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className="flex items-center gap-3 font-mono text-[11px] font-normal tracking-[0.16em] text-muted-foreground"
    >
      <span className="tabular-nums">{index}</span>
      <span aria-hidden="true" className="h-px w-7 bg-border" />
      <span className="uppercase">{children}</span>
    </h2>
  );
}