import SectionWrapper from "../sectionWrapper";
import Heading from "../heading/heading";

import Gauage from "../gauge/gauge";
import Divider from "../divider/divider";

import { useEffect, useState } from "react";
import { TechDump } from "../techdump";
import styles from "./styles.module.scss";

const BASIC_SKILLS = [
  "Python",
  "Javascript",
  "Typescript",
  "NodeJS",
  "Go lang",
  "HTML",
  "CSS",
  "SCSS",
  "Java",
  "C",
  "C++",
  "MySQL",
  "NoSQL",
];

const ADVANCED_SKILLS = [
  "ReactJS",
  "AngularJS",
  "MeteorJS",
  "VueJS",
  "DynamoDB",
  "AWS",
  "Serverless",
  "Terraform",
  "Postgres",
  "Redis",
  "OpenCV",
  "Linux",
  "MongoDB",
  "NativeScript",
  "DialogFlow",
  "Postman",
  "Cypress",
];

const GauageBar = ({ title, meter }) => {
  return (
    <div className={`${styles["gaugeRow"]} w-full`}>
      <div className="flex justify-between text-sm text-white">
        <span>{title}</span>
        <span className="font-mono text-xs text-gray-400">{meter}</span>
      </div>
      <div className={styles["track"]}>
        <Gauage percent={meter} />
      </div>
    </div>
  );
};

const SkillChips = ({ label, skills }) => {
  return (
    <div className="w-full">
      <div className={styles["label"]}>{label}</div>
      <div className={styles["chips"]}>
        {skills.map((skill) => (
          <span key={skill} className={styles["chip"]}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const computeExperience = (yearStarted) => {
  let currentDate = new Date();
  let currentYear = currentDate.getFullYear();
  return currentYear - yearStarted;
};

const Skills = ({ hoverAction, animationFlag }) => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    computeExperience();
  }, []);

  return (
    <SectionWrapper hoverAction={hoverAction}>
      <Heading subtitle="Languages, frameworks and the tools I reach for">
        Technical Skills
      </Heading>
      <Divider />
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="w-full">
          <SkillChips
            label="Basic — Languages, Styling and Databases"
            skills={BASIC_SKILLS}
          />
          <div className="mt-8">
            <SkillChips
              label="Advance — Frameworks, Platforms, Cloud and Others"
              skills={ADVANCED_SKILLS}
            />
          </div>
          <div className="mt-8">
            <TechDump labelClassName={styles["label"]} />
          </div>
        </div>
        <div className="w-full">
          <div className={styles["chart"]}>
            <div className="text-white">
              <div className="text-base font-semibold">
                Language Mastery Chart
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Rating myself in each programming languages
              </div>
            </div>
            <div className="w-full text-white mt-2">
              <GauageBar
                title={`Python (${computeExperience(2017)}yrs Exp)`}
                meter="85%"
              />
              <GauageBar
                title={`Javascript (${computeExperience(2018)}yrs Exp)`}
                meter="75%"
              />
              <GauageBar
                title={`NodeJS (${computeExperience(2018) - 1}yrs Exp)`}
                meter="75%"
              />
              <GauageBar title="Go lang (2yrs Exp)" meter="60%" />
              <GauageBar
                title={`HTML (${computeExperience(2018)}yrs Exp)`}
                meter="70%"
              />
              <GauageBar
                title={`CSS (${computeExperience(2018)}yrs Exp)`}
                meter="60%"
              />
              <GauageBar title="Java (2yrs Exp)" meter="40%" />
              <GauageBar title="C (1yr Exp)" meter="30%" />
              <GauageBar title="C++ (1yr Exp)" meter="20%" />
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Skills;
