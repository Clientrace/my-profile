import { useRouter } from "next/router";

import { linkProps } from "./projectCard";
import styles from "./projectCard.module.scss";

export const ViewMoreCard = ({}) => {
  const router = useRouter();
  return (
    <div
      {...linkProps(() => router.push("/projects"))}
      className={`${styles["card"]} ${styles["viewMore"]}`}
    >
      <div className={styles["viewMoreBg"]} />
      <div className={`${styles["cta"]} relative text-base`}>
        View More <span className={styles["arrow"]}>→</span>
      </div>
    </div>
  );
};
