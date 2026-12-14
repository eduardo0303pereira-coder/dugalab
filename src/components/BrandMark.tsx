export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex w-fit shrink-0 items-center bg-transparent ${className ?? ""}`}>
      <img
        src="/65C19F8A-5D34-4430-A50A-52D5302B6FED.png"
        alt="Duga"
        width={220}
        height={90}
        className="block h-auto w-[104px] object-contain mix-blend-multiply sm:w-[116px]"
        style={{ background: "transparent" }}
      />
    </span>
  );
}
