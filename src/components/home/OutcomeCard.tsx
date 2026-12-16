import Image from "next/image";

type OutcomeCardProps = {
  title: string;
  body: string;
  /** Path under /public, with the file's real pixel size. */
  image: { src: string; width: number; height: number };
};

export default function OutcomeCard({ title, body, image }: OutcomeCardProps) {
  return (
    <article className="flex min-h-[468px] flex-col overflow-hidden rounded-[20px] border border-[#1C1C21] bg-[linear-gradient(180deg,#0B0B0E_0%,#070708_100%)]">
      <div className="flex h-[240px] w-full items-center justify-center border-b border-[#16161A] bg-[#0B0B0D] p-5">
        {/* Decorative: the card's title and text carry the meaning. */}
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes="275px"
          className="h-full max-h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-7 pb-8 pt-7">
        <h3 className="text-[24px] font-normal leading-[31px] tracking-[-0.015em] text-white lg:text-[26px]">
          {title}
        </h3>
        <p className="text-[14px] leading-[23px] text-[#9A9BA3]">{body}</p>
      </div>
    </article>
  );
}
