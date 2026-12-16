import OtherPracticesSection, {
  type OtherPracticeCard,
} from "@/components/practices/OtherPracticesSection";

const cards: readonly OtherPracticeCard[] = [
  {
    title: "Products and platforms",
    body: "Know which naira sold something before you plan the next one.",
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
  {
    title: "AI and digital transformation",
    body: "Answer every lead your campaigns bring in, fast.",
    image: {
      src: "/images/other-practices/ai.svg",
      alt: "Blue isometric process diagram with connected product tiles",
    },
  },
];

export default function RestOfTheTeamSection() {
  return (
    <OtherPracticesSection subtitle="Marketing works better with these" cards={cards} />
  );
}
