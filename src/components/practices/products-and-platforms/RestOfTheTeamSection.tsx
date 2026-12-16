import OtherPracticesSection, {
  type OtherPracticeCard,
} from "@/components/practices/OtherPracticesSection";

const cards: readonly OtherPracticeCard[] = [
  {
    title: "Growth and performance marketing",
    body: "Launches and performance marketing that fill the product with paying users.",
    image: {
      src: "/images/other-practices/growth.svg",
      alt: "Blue isometric performance bars rising across a platform grid",
    },
  },
  {
    title: "Creative technology and content",
    body: "The brand, content and creators that make people want it.",
    image: {
      src: "/images/other-practices/creative.svg",
      alt: "Blue AI cube connected to platform tiles",
    },
  },
  {
    title: "AI and digital transformation",
    body: "AI support and automation running inside the product from launch.",
    image: {
      src: "/images/other-practices/ai.svg",
      alt: "Blue isometric process diagram with connected product tiles",
    },
  },
];

export default function RestOfTheTeamSection() {
  return (
    <OtherPracticesSection subtitle="We build the product. They grow it" cards={cards} />
  );
}
