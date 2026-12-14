export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className ?? ""}`}>
      <img
        src="/65C19F8A-5D34-4430-A50A-52D5302B6FED.png"
        alt="Duga"
        width={220}
        height={110}
        className="h-auto w-[120px] max-w-full object-contain"
      />
    </span>
  );
}
