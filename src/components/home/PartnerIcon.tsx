import Image from "next/image";
import type { PartnerIconName } from "./partners";

export default function PartnerIcon({ icon }: { icon: PartnerIconName }) {
  return (
    <Image
      src={`/images/home/partners/${icon}.svg`}
      alt=""
      aria-hidden="true"
      width={24}
      height={24}
      className="h-[22px] w-auto shrink-0"
    />
  );
}
