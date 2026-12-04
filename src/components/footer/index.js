import Icon from "../icon/icon";
import styles from "./styles.module.scss";

const Footer = ({ setCmdText = () => {} }) => {
  return (
    <div className={`${styles["footer"]} w-full flex justify-center pt-12 pb-20 bg-white`}>
      <div className="flex items-center w-fit px-6 sm:px-12 gap-x-4">
        <img
          src="/assets/display-profile.png"
          alt="Kim Clarence Peñaflor"
          className={styles["avatar"]}
        />
        <div className="w-full">
          <div className="font-semibold">Kim Clarence Peñaflor</div>
          <div className="text-gray-600 text-sm">
            Full Stack Software Engineer
          </div>
          <div className={styles["socials"]}>
            <Icon
              onHoverStart={() => setCmdText("> Jump to my facebook profile")}
              src="/assets/facebook_dark.svg"
              url="https://web.facebook.com/kcpenaflor11"
            />
            <Icon
              onHoverStart={() => setCmdText("> Jump to my github page")}
              src="/assets/github_dark.svg"
              url="https://github.com/Clientrace"
            />
            <Icon
              onHoverStart={() => setCmdText("> View my linkedin page")}
              src="/assets/linkedin_dark.svg"
              url="https://www.linkedin.com/in/kcpenaflor"
            />
            <Icon
              onHoverStart={() => setCmdText("> Visit my instagram")}
              src="/assets/instagram_dark.svg"
              url="https://www.instagram.com/kcpenaflor/"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
