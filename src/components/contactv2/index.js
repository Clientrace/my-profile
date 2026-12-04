import Divider from "../divider/divider";
import Heading from "../heading/heading";
import Icon from "../icon/icon";
import SectionWrapper from "../sectionWrapper";
import styles from "./styles.module.scss";

const Contact = ({ setCmdText, hoverAction, animationFlag }) => {
  return (
    <SectionWrapper hoverAction={hoverAction}>
      <Heading
        iconUrl="/assets/contact.svg"
        subtitle="You can reach me via the following:"
      >
        Contact
      </Heading>
      <Divider />
      <div className={styles["card"]}>
        <img
          src="/assets/display-profile.png"
          alt="Kim Clarence Peñaflor"
          className={styles["avatar"]}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 w-full">
          <div>
            <div className={styles["label"]}>Email</div>
            <a className={styles["value"]} href="mailto:kimc.penalfor@gmail.com">
              kimc.penalfor@gmail.com
            </a>
          </div>
          <div>
            <div className={styles["label"]}>Mobile</div>
            <a className={styles["value"]} href="tel:+639260797073">
              +639260797073
            </a>
          </div>
          <div>
            <div className={styles["label"]}>Socials</div>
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
    </SectionWrapper>
  );
};

export default Contact;
