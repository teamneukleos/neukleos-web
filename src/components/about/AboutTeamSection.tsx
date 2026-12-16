import Image from "next/image";

const team = [
  { name: "Babs", image: "babs.jpg" },
  { name: "Barene", image: "barene.jpg" },
  { name: "Bukola", image: "bukola.jpg" },
  { name: "Daramola", image: "daramola.jpg" },
  { name: "David", image: "david.jpg" },
  { name: "Elvis", image: "elvis.jpg" },
  { name: "GB", image: "gb.jpg" },
  { name: "Lanre", image: "lanre.jpg" },
  { name: "Lydia", image: "lydia.jpg" },
  { name: "Motola", image: "motola.jpg" },
  { name: "Oyin", image: "oyin.jpg" },
  { name: "Precious", image: "precious.jpg" },
  { name: "Seye", image: "seye.jpg" },
  { name: "Tomisin", image: "tomisin.jpg" },
  { name: "Tosin", image: "tosin.jpg" },
];

export default function AboutTeamSection() {
  return (
    <section id="team" className="mx-auto max-w-[1200px] scroll-mt-8 px-6 py-24 lg:px-0 lg:py-[100px]">
      <h2 className="mb-10 flex flex-col text-[36px] leading-[1.2] tracking-[-0.02em] sm:text-[42px] lg:mb-10 lg:text-[48px] lg:leading-[56px]">
        <span className="text-[#F5F5F7]">The people you’ll work with</span>
        <span className="text-[#6E6F77]">Strategists, engineers, analysts and creatives</span>
      </h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {team.map((person) => (
          <article key={person.name} className="flex flex-col gap-3.5">
            <div className="relative aspect-[0.8/1] overflow-hidden rounded-xl bg-[#0B0B0E]">
              <Image src={`/images/about/team/${person.image}`} alt={`Portrait of ${person.name}`} fill sizes="(min-width: 1024px) 227px, (min-width: 640px) 30vw, 45vw" className="object-cover object-top grayscale" />
            </div>
            <h3 className="text-[17px] leading-[22px] text-[#F5F5F7]">{person.name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
