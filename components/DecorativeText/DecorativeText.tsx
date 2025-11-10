import styles from "./DecorativeStyle.module.css";

export default function DecorativeText({
  text,
  rotate = 0,
}: {
  text: string;
  rotate: number;
}) {
  return (
    <span
      className={styles.decorativeText}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {text}
    </span>
  );
}
