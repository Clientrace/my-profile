import styles from "./styles.module.scss";

const techs = [
  {
    src: "https://user-images.githubusercontent.com/25181517/183423507-c056a6f9-1ba8-4312-a350-19bcbc5a8697.png",
    title: "python",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/192149581-88194d20-1a37-4be8-8801-5dc0017ffbbe.png",
    title: "golang",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183890598-19a0ac2d-e88a-4005-a8df-1ee36782fde1.png",
    title: "typescript",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183568594-85e280a7-0d7e-4d1a-9028-c8c2209e073c.png",
    title: "nodejs",
  },

  {
    src: "https://user-images.githubusercontent.com/25181517/117201156-9a724800-adec-11eb-9a9d-3cd0f67da4bc.png",
    title: "java",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183897015-94a058a6-b86e-4e42-a37f-bf92061753e5.png",
    title: "react",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/117448124-a2da9800-af3e-11eb-85d2-bd1b69b65603.png",
    title: "vue",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/192158954-f88b5814-d510-4564-b285-dff7d6400dad.png",
    title: "html",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183898674-75a4a1b1-f960-4ea9-abcb-637170a00a75.png",
    title: "css",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/192158956-48192682-23d5-4bfc-9dfb-6511ade346bc.png",
    title: "sass",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/202896760-337261ed-ee92-4979-84c4-d4b829c7355d.png",
    title: "tailwindcss",
  },
  {
    src: "https://cdn.brighttalk.com/ams/california/images/channel/19357/image_840418.png",
    title: "auth0",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/121401671-49102800-c959-11eb-9f6f-74d49a5e1774.png",
    title: "npm",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183049794-a3dfaddd-22ee-4ffe-b0b4-549ccd4879f9.png",
    title: "yarn",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183859966-a3462d8d-1bc7-4880-b353-e2cbed900ed6.png",
    title: "express",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/187896150-cc1dcb12-d490-445c-8e4d-1275cd2388d6.png",
    title: "redux",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/187955005-f4ca6f1a-e727-497b-b81b-93fb9726268e.png",
    title: "jest",
  },
  {
    src: "https://github.com/marwin1991/profile-technology-icons/assets/136815194/5f8c622c-c217-4649-b0a9-7e0ee24bd704",
    title: "nextjs",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183423775-2276e25d-d43d-4e58-890b-edbc88e915f7.png",
    title: "flask",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/184117132-9e89a93b-65fb-47c3-91e7-7d0f99e7c066.png",
    title: "pytest",
  },
  {
    src: "https://github.com/marwin1991/profile-technology-icons/assets/62091613/9bf5650b-e534-4eae-8a26-8379d076f3b4",
    title: "django",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/117208740-bfb78400-adf5-11eb-97bb-09072b6bedfc.png",
    title: "postgresSQL",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183896128-ec99105a-ec1a-4d85-b08b-1aa1620b2046.png",
    title: "MySQL",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/182884894-d3fa6ee0-f2b4-4960-9961-64740f533f2a.png",
    title: "redis",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/182884027-02cf00e4-6ac5-49a8-816d-3287a26bc5b4.png",
    title: "neo4j",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/182884177-d48a8579-2cd0-447a-b9a6-ffc7cb02560e.png",
    title: "mongodb",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/192158606-7c2ef6bd-6e04-47cf-b5bc-da2797cb5bda.png",
    title: "bash",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/117207330-263ba280-adf4-11eb-9b97-0ac5b40bc3be.png",
    title: "docker",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183896132-54262f2e-6d98-41e3-8888-e40ab5a17326.png",
    title: "awscloud",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/183911547-990692bc-8411-4878-99a0-43506cdb69cf.png",
    title: "gcp",
  },
  {
    src: "https://user-images.githubusercontent.com/68279555/200387386-276c709f-380b-46cc-81fd-f292985927a8.png",
    title: "cypress",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/184103699-d1b83c07-2d83-4d99-9a1e-83bd89e08117.png",
    title: "selenium",
  },
  {
    src: "https://github.com/marwin1991/profile-technology-icons/assets/25181517/37cb517e-d059-4cc0-8124-1a72b663167c",
    title: "playwright",
  },
  {
    src: "https://github.com/marwin1991/profile-technology-icons/assets/76662862/2481dc48-be6b-4ebb-9e8c-3b957efe69fa",
    title: "linux",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/186884153-99edc188-e4aa-4c84-91b0-e2df260ebc33.png",
    title: "ubuntu",
  },
  {
    src: "https://github.com/user-attachments/assets/63d6cb39-63c6-44fc-bbb1-2adcb8458a32",
    title: "raspberrypi ",
  },
  {
    src: "https://user-images.githubusercontent.com/25181517/192108372-f71d70ac-7ae6-4c0d-8395-51d8870c2ef0.png",
    title: "git",
  },
];

export const TechDump = ({ labelClassName = "" }) => {
  return (
    <div className="w-full h-full">
      <div className={labelClassName}>Tech Dump</div>
      <div className={styles["grid"]}>
        {techs.map((tech) => {
          return (
            <div key={tech.title} className={styles["tile"]} title={tech.title}>
              <img src={tech.src} alt={tech.title} loading="lazy" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
