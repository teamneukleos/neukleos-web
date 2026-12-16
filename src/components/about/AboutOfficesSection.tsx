import Image from "next/image";
import Link from "next/link";

const offices = [
  { city: "Lagos", image: "/images/about/office-lagos.jpg", alt: "Lagos skyline beside the lagoon", address: ["2 Reverend Ogunbiyi Street", "Ikeja GRA, Lagos, Nigeria"], phone: "+234 807 429 2521" },
  { city: "London", image: "/images/about/office-london.jpg", alt: "A cobbled street between brick office buildings in London", address: ["86–90 Paul Street", "London EC2A 4NE"], phone: "+44 (0)20 3519 0940" },
];

export default function AboutOfficesSection() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 pb-24 pt-10 lg:px-0 lg:pb-[120px] lg:pt-10">
        <h2 className="mb-12 flex flex-col text-[36px] leading-[1.2] tracking-[-0.02em] sm:text-[42px] lg:mb-12 lg:text-[48px] lg:leading-[56px]">
          <span className="text-[#F5F5F7]">Come and see us</span>
          <span className="text-[#6E6F77]">Lagos and London</span>
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {offices.map((office) => (
            <article key={office.city} className="flex flex-col gap-6">
              <div className="relative h-[280px] overflow-hidden rounded-2xl bg-[#0B0B0E] sm:h-[340px] lg:h-[400px]">
                <Image src={office.image} alt={office.alt} fill sizes="(min-width: 768px) 588px, 100vw" className="object-cover" />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[26px] leading-[31px] tracking-[-0.015em] text-[#F5F5F7]">{office.city}</h3>
                  <p className="text-[15px] leading-6 text-[#9A9BA3]">{office.address[0]}<br />{office.address[1]}</p>
                </div>
                <a href={`tel:${office.phone.replaceAll(" ", "")}`} className="whitespace-nowrap text-right text-[14px] leading-6 text-[#F5F5F7]">{office.phone}</a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-[#1C1C21] bg-[#0B0B0E] px-6 py-10 sm:py-12 lg:px-[120px] lg:py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-[23px] leading-[31px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[26px]">We’re hiring engineers, analysts and creatives</h2>
            <p className="text-[15px] leading-[22px] text-[#9A9BA3]">Lagos, London or remote across Africa.</p>
          </div>
          <Link href="/contact" className="inline-flex h-12 w-fit items-center justify-center rounded-lg bg-[#F5F5F7] px-[22px] text-[16px] font-medium text-black transition hover:bg-white">See open roles</Link>
        </div>
      </section>
    </>
  );
}
