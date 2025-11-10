"use client";

import styles from "./YumButton.module.css";

const YumButton = ({ title, func }: { title: string; func?: () => void }) => {
  return (
    <button className={styles.yumButton} onClick={func}>
      {title}
    </button>
  );
};

export default YumButton;
