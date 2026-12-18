import { SplitWords } from "@/components/motion/split-words";

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-paper text-ink">
      <div className="shell pt-36 pb-14 md:pt-44 md:pb-20">
        <h1
          data-reveal="words"
          className="display-crop max-w-[16ch] font-display text-[clamp(2.75rem,7vw,7rem)] font-bold uppercase text-balance"
        >
          <SplitWords text={title} />
        </h1>
        {description ? (
          <p data-reveal="up" className="mt-8 max-w-[52ch] text-lg leading-relaxed text-ink/75 text-pretty md:text-xl">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </div>
  );
}
