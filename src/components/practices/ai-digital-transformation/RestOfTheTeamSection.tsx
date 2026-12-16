import OtherPracticesSection, {
  type OtherPracticeCard,
} from "@/components/practices/OtherPracticesSection";

const cards: readonly OtherPracticeCard[] = [
  {
    title: "Growth and performance marketing",
    body: "Campaigns that learn while they run and scale without adding headcount.",
    image: {
      src: "/images/other-practices/growth.svg",
      alt: "Blue isometric performance bars rising across a platform grid",
    },
  },
  {
    title: "Products and platforms",
    body: "Mix models and attribution built on your own sales data.",
    image: {
      src: "/images/other-practices/products.svg",
      alt: "Green isometric reporting columns on a matrix with system tiles",
    },
  },
  {
    title: "Creative technology and content",
    body: "AR, 3D and AI-made work from our D&AD-winning studio.",
    image: {
      src: "/images/other-practices/creative.svg",
      alt: "Blue AI cube connected to platform tiles",
    },
  },
];

export default function RestOfTheTeamSection() {
  return (
    <OtherPracticesSection
      subtitle="Most clients start here, then add one more"
      cards={cards}
      paddingClassName="lg:pt-[100px] lg:pb-[120px]"
    />
  );
}
