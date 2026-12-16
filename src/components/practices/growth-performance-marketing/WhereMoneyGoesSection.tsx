import StatGridSection, {
  type StatItem,
} from "@/components/practices/StatGridSection";

const stats: readonly StatItem[] = [
  {
    value: "60%",
    title: "of budget set by last year’s plan",
    description:
      "The split between TV, radio, outdoor and digital is copied forward, not tested against sales.",
  },
  {
    value: "3",
    title: "versions of an ad, on average",
    description:
      "Too few to learn anything. The winner is picked in a meeting, not by the people who see it.",
  },
  {
    value: "After",
    title: "the money is spent",
    description: "That is when most reports arrive. By then there is nothing left to move.",
  },
];

export default function WhereMoneyGoesSection() {
  return (
    <StatGridSection
      id="where-money-goes-heading"
      heading="Where the money goes"
      subheading="What we find in most media plans"
      stats={stats}
    />
  );
}
