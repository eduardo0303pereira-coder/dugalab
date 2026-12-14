export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className ?? ""}`}>
      <img
        src="/logo-duga.svg"
        alt="Duga"
        width={58}
        height={66}
        className="h-[66px] w-[58px] object-contain"
      />
    </span>
  );
}
