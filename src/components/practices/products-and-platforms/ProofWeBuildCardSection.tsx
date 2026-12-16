import Image from "next/image";

export default function ProofWeBuildCardSection() {
  return (
    <section aria-labelledby="proof-we-build-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-8 lg:py-28">
        <h2
          id="proof-we-build-heading"
          className="mb-10 text-left text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:mb-12 lg:text-[44px]"
        >
          <span className="block text-white">Proof we build for ourselves</span>
          <span className="block text-[#7A7A80]">The same team runs our own products</span>
        </h2>

        <article id="woosh-proof" className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D] lg:grid-cols-[1.05fr_1.1fr]">
          <div className="flex flex-col justify-between p-7 text-left sm:p-10 lg:p-12">
            <div>
              <p className="mb-3 text-[12px] font-normal text-[#8E8E93]">Woosh</p>
              <h3 className="max-w-[400px] text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-white sm:text-3xl lg:text-[34px]">
                <span className="block">A marketplace where</span>
                <span className="block">brands book creators</span>
                <span className="block">and pay for what sells</span>
              </h3>
              <p className="mt-4 max-w-[390px] text-[13px] leading-[1.55] text-[#8E8E93] sm:text-[13.5px]">
                Search thousands of creators, brief them in one place, approve the work and see the
                sales each video brought in.
              </p>
            </div>

            <div className="mt-12 flex items-end gap-10 sm:gap-12 lg:mt-16">
              <div>
                <p className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-[28px]">
                  12,000+
                </p>
                <p className="mt-1 text-[11.5px] text-[#7A7A80]">creators listed</p>
              </div>
              <div>
                <p className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-[28px]">
                  48 hrs
                </p>
                <p className="mt-1 text-[11.5px] text-[#7A7A80]">from brief to first video</p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[340px] w-full bg-[#141416] sm:min-h-[420px] lg:min-h-[460px]">
            <Image
              src="/images/products/woosh-creator.jpg"
              alt="Smiling creator filming a selfie video outdoors"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
