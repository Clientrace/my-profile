import React from "react";
import { useRouter } from "next/router";

import styles from "./styles.module.scss";

const Navigator = ({ index }) => {

  const router = useRouter();
  const routes = [
    { name: "Home", route: "/" },
    { name: "Projects", route: "/projects" },
  ]

  return <div className="flex justify-center text-center mb-8">
    <nav className={styles["nav"]}>
      {
        routes.map((route) => {
          const active = index === route.route;
          return <button
            key={route.route}
            type="button"
            aria-current={active ? "page" : undefined}
            className={`${styles["item"]} ${active ? styles["active"] : ""}`}
            onClick={() => router.push(route.route)}>
            {route.name}
          </button>
        })
      }
    </nav>
  </div>
}


export default Navigator;
