import type { IndustryIconName } from "@/types/business-demo";

const paths: Record<IndustryIconName, string> = {
  tooth:
    "M7 3C3 3 3 8 5 12L7 20Q8 22 10 16Q12 12 14 16Q16 22 17 20L19 12C21 8 21 3 17 3Q14 3 12 5Q10 3 7 3Z",
  dumbbell: "M3 8V16M6 5V19M18 5V19M21 8V16M6 12H18",
  sparkles:
    "M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5ZM20 2V6M18 4H22",
  utensils: "M4 3V8Q4 11 7 11Q10 11 10 8V3M7 3V21M18 3Q14 7 15 13H19M19 3V21",
  calendar: "M5 5H19V21H5ZM8 2V8M16 2V8M5 10H19M8 14H10M14 14H16M8 17H10",
  person: "M8 6A4 4 0 1 0 16 6A4 4 0 1 0 8 6M4 22V18Q4 13 12 13Q20 13 20 18V22",
  website: "M3 4H21V20H3ZM3 9H21M6 6.5H6.1M9 6.5H9.1M7 13H17M7 16H13",
  database:
    "M3 6C3 1 21 1 21 6C21 11 3 11 3 6ZM3 6V18C3 23 21 23 21 18V6M3 12C3 17 21 17 21 12",
  dashboard: "M3 3H10V11H3ZM14 3H21V8H14ZM3 15H10V21H3ZM14 12H21V21H14Z",
  notification: "M6 16V10Q6 4 12 4Q18 4 18 10V16L20 18H4ZM9 21H15M12 2V4",
  membership: "M3 5H21V19H3ZM3 10H21M7 15H11M16 14V16M15 15H17",
  form: "M6 3H18V21H6ZM9 7H15M9 11H15M9 16L11 18L15 14",
};
export function IndustryIcon({
  name,
  size = 24,
}: {
  name: IndustryIconName;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
