import { Reveal } from "./reveal";

export function SectionHeading({ label, title, children }: { label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <Reveal className="mb-8 grid gap-5 lg:mb-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
      <div>
        <p className="label mb-5">{label}</p>
        <h2 className="display h2">{title}</h2>
      </div>
      {children && <div className="flex flex-col items-start gap-5 text-muted lg:items-end lg:text-right">{children}</div>}
    </Reveal>
  );
}
