import Image from "next/image";

interface ProjectMediaProps {
  src?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Applique un léger zoom au survol d'un parent `.group`. */
  hoverZoom?: boolean;
  /** Classes de marge pour l'image nette (le fond flouté reste plein cadre). */
  insetClassName?: string;
}

/**
 * Affiche une image de projet en entier (object-contain) sur un fond flouté
 * tiré de la même image. Les affiches et visuels portrait ne sont plus
 * recadrés, et les photos paysage gardent un rendu plein cadre.
 * Le parent doit être positionné (relative) et dimensionné.
 */
export function ProjectMedia({ src, alt, sizes, priority, hoverZoom, insetClassName = "inset-0" }: ProjectMediaProps) {
  if (!src) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy to-navy-light">
        <span className="font-cormorant text-gold/60 text-lg tracking-[0.2em] uppercase">
          Madiba Group
        </span>
      </div>
    );
  }

  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        sizes="64px"
        quality={30}
        className="object-cover scale-110 blur-2xl opacity-70"
      />
      <div className="absolute inset-0 bg-navy/20" aria-hidden="true" />
      <div className={`absolute ${insetClassName}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-contain drop-shadow-xl ${
            hoverZoom ? "transition-transform duration-500 group-hover:scale-[1.03]" : ""
          }`}
        />
      </div>
    </>
  );
}
