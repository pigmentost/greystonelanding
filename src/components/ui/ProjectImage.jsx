import Image from 'next/image';

export default function ProjectImage({
  projectId,
  alt,
  sizes,
  aspectRatio = 'aspect-[4/3]',
  className = '',
}) {
  return (
    <div className={`relative overflow-hidden bg-stone-200 ${aspectRatio} ${className}`}>
      <Image
        src={`/images/projects/${projectId}.webp`}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
