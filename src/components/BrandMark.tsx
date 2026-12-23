export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex w-fit shrink-0 items-center bg-transparent ${className ?? ""}`}>
      <img
        src="/brand-horizontal.png?v=2"
        alt="Duga"
        width={220}
        height={90}
        className="brand-mark-image block h-auto w-[96px] object-contain sm:w-[108px]"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        style={{ background: "transparent" }}
      />
    </span>
  );
}
