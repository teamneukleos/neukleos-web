export function ChevronDown({ up = false }: { up?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform ${up ? "rotate-180" : ""}`}
    >
      <path d="M3 4.5 6 7.5l3-3" />
    </svg>
  );
}
