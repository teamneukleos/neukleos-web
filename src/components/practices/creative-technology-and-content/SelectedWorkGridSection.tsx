import Image from "next/image";
import Link from "next/link";

const STUDIO_WORK = "/#work-so-far";

const projects = [
  {
    image: "/images/work/beauty-ar-tryon.jpg",
    alt: "Two women looking at a smartphone AR makeup filter",
    title: "Try the shade before you buy it",
    caption: "AR try-on for a beauty brand, inside Instagram and WhatsApp. 1.2m sessions at launch.",
    position: "object-[50%_30%]",
    height: "h-[400px] lg:h-[520px]",
  },
  {
    image: "/images/work/telco-matchday-game.jpg",
    alt: "Two people playing a live football game together",
    title: "A match day you could play",
    caption: "A live football game for a telco, scored on real results. D&AD Wood Pencil.",
    position: "object-[50%_40%]",
    height: "h-[400px] lg:h-[520px]",
  },
  {
    image: "/images/work/fashion-400-ads.jpg",
    alt: "Woman on a phone modelling AI-made fashion ads",
    title: "400 ads, one tailor’s voice",
    caption:
      "AI-made versions for a fashion marketplace, each one checked by our creatives before it ran.",
    position: "object-[50%_30%]",
    height: "h-[400px]",
  },
  {
    image: "/images/work/bank-card-3d.jpg",
    alt: "Smiling woman with glasses holding a phone showing a 3D bank card",
    title: "A bank card in 3D",
    caption: "A product launch film and 3D card you can turn in your hand, for a new debit card.",
    position: "object-[50%_30%]",
    height: "h-[400px]",
  },
] as const;

export default function SelectedWorkGridSection() {
  return (
    <section aria-labelledby="selected-work-heading" className="bg-black text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-[120px] lg:pt-[120px] lg:pb-[100px]">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2
            id="selected-work-heading"
            className="text-3xl font-normal leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[48px] lg:leading-[56px]"
          >
            <span className="block text-[#F5F5F7]">Selected work</span>
            <span className="block text-[#6E6F77]">Made to be shared, built to sell</span>
          </h2>
          <Link
            href={STUDIO_WORK}
            className="mb-2.5 shrink-0 self-start text-[15px] leading-5 text-[#F5F5F7] underline decoration-1 underline-offset-[5px] transition hover:text-neutral-300 lg:self-end"
          >
            All studio work
          </Link>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-5 lg:flex-row">
            {projects.slice(0, 2).map((project, index) => (
              <article
                key={project.title}
                className={`flex min-w-0 flex-col gap-5 ${index === 0 ? "lg:flex-[1.4]" : "lg:flex-1"}`}
              >
                <div className={`relative w-full shrink-0 overflow-hidden rounded-[24px] bg-[#121215] ${project.height}`}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 688px, 100vw"
                    className={`object-cover ${project.position}`}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[26px] leading-[31px] tracking-[-0.015em] text-[#F5F5F7]">
                    {project.title}
                  </h3>
                  <p className="text-[15px] leading-[23px] text-[#9A9BA3]">{project.caption}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-5 lg:flex-row">
            {projects.slice(2).map((project) => (
              <article key={project.title} className="flex min-w-0 flex-1 flex-col gap-5">
                <div className={`relative w-full shrink-0 overflow-hidden rounded-[24px] bg-[#121215] ${project.height}`}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 590px, 100vw"
                    className={`object-cover ${project.position}`}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[26px] leading-[31px] tracking-[-0.015em] text-[#F5F5F7]">
                    {project.title}
                  </h3>
                  <p className="text-[15px] leading-[23px] text-[#9A9BA3]">{project.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
