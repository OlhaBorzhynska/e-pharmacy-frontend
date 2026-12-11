import css from "./Loader.module.css";

interface LoaderProps {
  size?: "small" | "medium" | "large";
  color?: "green" | "white";
}

export default function Loader({
  size = "medium",
  color = "green",
}: LoaderProps) {
  return (
    <span
      className={`${css.loader} ${css[size]} ${css[color]}`}
      role="status"
      aria-label="Loading"
    />
  );
}
