import { StarIcon } from "./icons";

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <StarIcon />
      <span>AURORA</span>
    </span>
  );
}
