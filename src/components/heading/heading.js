import Icon from "../../components/icon/icon";
import styles from "./heading.module.scss";

const Heading = ({
  children,
  description = "",
  subtitle = "",
  iconUrl = null,
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center gap-x-3">
        <div className={styles["iconChip"]}>
          <Icon src={iconUrl ? iconUrl : "/assets/block.svg"} small />
        </div>
        <div>
          <div className={styles["title"]}>{children}</div>
          {subtitle && <div className={styles["subtitle"]}>{subtitle}</div>}
        </div>
      </div>
      {description && (
        <div className={`${styles["description"]} text-sm sm:text-base`}>
          {description}
        </div>
      )}
    </div>
  );
};

export default Heading;
