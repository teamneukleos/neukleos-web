import Image from "next/image";

type HeroPhoto = {
  /**
   * Path under /public, e.g. "/images/hero/col-1.jpg".
   * Leave undefined to show the labelled placeholder.
   */
  src: string;
  alt: string;
  /** Tone for the placeholder only; ignored once src is set. */
  placeholderClassName: string;
};

const HERO_PHOTOS: HeroPhoto[] = [
  {
    src: "/images/hero/col-1.jpg",
    alt: "Two colleagues collaborating at a laptop in a warm, naturally lit studio",
    placeholderClassName: "bg-linear-to-b from-[#3a2a1c] to-[#17120d]",
  },
  {
    src: "/images/hero/col-2.jpg",
    alt: "A man in glasses focused at a curved monitor in indigo light",
    placeholderClassName: "bg-linear-to-b from-[#1c1a3d] to-[#0b0b1c]",
  },
  {
    src: "/images/hero/col-3.jpg",
    alt: "A smiling man in glasses and a headset at a desk, lit blue and amber",
    placeholderClassName: "bg-linear-to-r from-[#132a4a] to-[#4a2a12]",
  },
  {
    src: "/images/hero/col-4.jpg",
    alt: "A person in a white VR headset holding a controller in a cool-toned studio",
    placeholderClassName: "bg-linear-to-b from-[#2a3038] to-[#12151a]",
  },
];

export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1 gap-[2px] bg-black"
    >
      {HERO_PHOTOS.map((photo, index) => (
        <div
          key={photo.alt}
          className={`relative max-md:hidden max-md:first:block ${photo.src ? "" : "bg-[#0B0B0E]"}`}
        >
          {photo.src ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
              loading="eager"
              className={`object-cover ${index === 0 ? "object-[55%_30%]" : index === 1 ? "object-[70%_40%]" : index === 2 ? "object-[50%_30%]" : "object-[65%_35%]"}`}
            />
          ) : (
            <span className="sr-only">Hero photo {index + 1} has not been supplied</span>
          )}
        </div>
      ))}
    </div>
  );
}
