export default function ImagePlaceholder({
  label = "Фото объекта",
  aspectRatio = "aspect-[4/3]",
  className = "",
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-center justify-center overflow-hidden bg-stone-200 ${aspectRatio} ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-stone-400/20" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)] [background-size:28px_28px]" />
      <span className="relative z-10 px-5 text-center text-sm font-medium tracking-wide text-stone-500">
        {label}
      </span>
    </div>
  );
}
