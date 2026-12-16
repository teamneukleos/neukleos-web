import StatGridSection, {
  type StatItem,
} from "@/components/practices/StatGridSection";

const stats: readonly StatItem[] = [
  {
    value: "4 to 6",
    title: "hand-offs on a simple request",
    description:
      "A complaint moves from WhatsApp to email to a spreadsheet to a manager and back. Each move adds a day.",
  },
  {
    value: "1 in 5",
    title: "cases sent back for missing details",
    description:
      "Forms arrive half filled. Someone chases the customer, waits, then starts again from the top.",
  },
  {
    value: "40%",
    title: "of the day spent retyping",
    description:
      "The same customer, order or invoice typed into three systems that never talk to each other.",
  },
];

export default function WhereHoursGoSection() {
  return (
    <StatGridSection
      id="where-hours-go-heading"
      heading="Where the hours go"
      subheading="What we find in almost every team"
      stats={stats}
    />
  );
}
