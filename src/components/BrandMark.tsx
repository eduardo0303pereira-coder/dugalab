export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-6 shrink-0 text-primary">
        <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="9" />
        <circle cx="32" cy="32" r="7" fill="currentColor" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight">
        duga<span className="text-muted-foreground"> lab</span>
      </span>
    </span>
  );
}
