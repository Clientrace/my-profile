import Head from "next/head";
import { useEffect, useState } from "react";
import Link from "next/link";
import Divider from "../../../components/divider/divider";
import dynamic from "next/dynamic";
import styles from "./markdown.module.scss";
import Navigator from "../../../components/navigator";
import Footer from "../../../components/footer";
import { GenericLoader } from "../../../components/genericLoader";
import { PageLoadWrapper } from "../../../components/pageLoadWrapper";

const INITIAL_PAGE_LOAD_DELAY = 800;
const ReactMarkdown = dynamic(() => import("react-markdown"), { ssr: false });
const s3HostUrl =
  "https://clarence-webprofile-articles.s3.ap-southeast-1.amazonaws.com/projects";

const ProjectDescription = (props) => {
  const { id } = props;
  const [project, setProject] = useState({});
  const [mdText, setMdText] = useState();
  const [toRenderPage, setToRenderPage] = useState(false);

  useEffect(() => {
    getArticle();
    setTimeout(() => setToRenderPage(true), INITIAL_PAGE_LOAD_DELAY);
  }, []);

  const getArticle = async () => {
    fetch(`${s3HostUrl}/${id}/info.json`).then((data) =>
      data.json().then((json) => {
        setProject(json);
        fetch(`${s3HostUrl}/${id}/article.md`).then((data) =>
          data.text().then((body) => {
            setMdText(body);
          })
        );
      })
    );
  };

  if (!mdText || !project || !toRenderPage) {
    return (
      <div
        className={`${styles["loader"]} flex w-screen h-screen text-white justify-center items-center`}
      >
        <div className="flex flex-col items-center -mt-20">
          <div className="flex h-16 w-24 items-center justify-center">
            <GenericLoader />
          </div>
          <div className="mt-4 font-mono text-xs tracking-widest text-gray-400">
            L O A D I N G
          </div>
        </div>
      </div>
    );
  }

  return (
    <PageLoadWrapper title="<Project />">
      <Head>
        <title>Project</title>
      </Head>
      <div className="flex justify-center bg-white px-6 sm:px-10 pt-10 sm:pt-14 pb-20">
        <article className="w-full max-w-3xl">
          <Navigator />
          <Link href="/projects" className={styles["backLink"]}>
            <span>←</span> All projects
          </Link>
          <header className="mt-6">
            <div className="flex items-center gap-x-4">
              <div className={styles["iconChip"]}>
                <img src="/assets/folder.svg" alt="" />
              </div>
              <div>
                <h1 className={styles["title"]}>{project["title"]}</h1>
                {project["platform"] && (
                  <div className={styles["platform"]}>{project["platform"]}</div>
                )}
              </div>
            </div>
            {project["description"] && (
              <p className={styles["lede"]}>{project["description"]}</p>
            )}
          </header>
          <Divider />
          <div className={styles["markdown"]}>
            <ReactMarkdown>{mdText}</ReactMarkdown>
          </div>
        </article>
      </div>
      <Footer />
    </PageLoadWrapper>
  );
};

ProjectDescription.getInitialProps = async (ctx) => {
  const d = {
    id: ctx.query.id,
  };

  return d;
};

export default ProjectDescription;
