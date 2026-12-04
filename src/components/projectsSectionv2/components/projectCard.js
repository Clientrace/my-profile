import { useRouter } from "next/router";

import styles from "./projectCard.module.scss";

export const projectGridClass = styles["grid"];

// Lets a clickable card behave like a link for keyboard users too
export const linkProps = (onOpen) => ({
  role: "link",
  tabIndex: 0,
  onClick: onOpen,
  onKeyDown: (e) => {
    if (e.key === "Enter") {
      onOpen();
    }
  },
});

export const ProjectCard = ({
  name,
  imageUrl,
  platform,
  children,
  tech = [],
  year,
  linkoutUrl,
}) => {
  const router = useRouter();

  const renderTechIcons = () => {
    return (
      <div className="flex gap-x-1">
        {tech.map((data, idx) => {
          return (
            <img key={`proj-${idx}`} src={`/assets/${data}.svg`} alt={data} />
          );
        })}
      </div>
    );
  };
  return (
    <div
      {...linkProps(() => {
        if (linkoutUrl) {
          router.push(linkoutUrl);
        }
      })}
      className={styles["card"]}
    >
      <div className={styles["top"]}>
        <img src={imageUrl} alt={name} className={styles["logo"]} />
        <div className={`${styles["year"]} font-mono`}>{year}</div>
      </div>
      <div className={styles["platform"]}>{platform}</div>
      <div className={styles["name"]}>{name}</div>
      <div className={styles["desc"]}>{children}</div>
      <div className={styles["footer"]}>
        {renderTechIcons()}
        <div className={styles["cta"]}>
          View Project <span className={styles["arrow"]}>→</span>
        </div>
      </div>
    </div>
  );
};
