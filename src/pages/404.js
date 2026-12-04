import Head from "next/head";
import Link from "next/link";

import Name from "../components/animations/name/name";
import styles from "./notFound.module.scss";

const NotFound = () => {
  return (
    <div
      className={`${styles["page"]} relative flex w-screen h-screen text-white justify-center items-center text-center overflow-hidden`}
    >
      <Head>
        <title>Page not found</title>
      </Head>
      <div className={styles["bg"]} />
      <div className="relative px-6">
        <div className={`${styles["code"]} font-mono`}>404</div>
        <div className="mt-2 font-mono text-sm text-gray-300 h-6">
          <Name text="> This page drifted off into space" initSpeed={100} refSpeed={50} />
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/" className={styles["button"]}>
            <span>←</span> Back home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
