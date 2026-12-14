export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center overflow-hidden ${className ?? ""}`}>
      <img
        src="/65C19F8A-5D34-4430-A50A-52D5302B6FED.png"
        alt="Duga"
        width={150}
        height={60}
        className="h-[52px] w-[130px] object-cover object-center sm:h-[56px] sm:w-[140px]"
      />
    </span>
  );
}
