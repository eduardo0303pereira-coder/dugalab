export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-2xl bg-white px-3 py-2.5 shadow-sm ${className ?? ""}`}>
      <span
        className="font-display text-[1.8rem] font-extrabold leading-none tracking-[-0.09em]"
        style={{ color: "#10146F", letterSpacing: "-0.095em" }}
        aria-label="Duga"
      >
        DUGA
      </span>
    </span>
  );
}
