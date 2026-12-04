import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./s.module.scss";

const Surprise = () => {

  const [isOpened, setIsOpened] = useState(false);
  const [state, setState] = useState(0);

  const Test = () => {
    if (state === 0) {
      return <motion.div
        className={styles["card"]}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >

        <div className="w-full flex justify-center">
          <div className={styles["dot"]}>H</div>
          <div className={styles["dot"]}>A</div>
          <div className={styles["dot"]}>P</div>
          <div className={styles["dot"]}>P</div>
          <div className={styles["dot"]}>Y</div>
        </div>
        <div className="mt-6">
          <div className="flex items-baseline gap-x-2">
            <b className="text-lg font-semibold">Happy</b>
            <i className="text-sm text-gray-600">Adjective</i>
            <span className="font-mono text-xs text-gray-500">[hap-ee]</span>
          </div>
          <div className="text-sm mt-2 leading-relaxed">
            delighted, pleased, or glad, as over a particular thing:
            <p className="mt-2 pl-3 border-l-2 border-gray-300 text-gray-600 italic">
              "I'm so happy to see you!"
            </p>
          </div>
        </div>
        <div className="flex justify-center mt-6">
          <button onClick={() => setState(1)} className={styles["secondaryButton"]}>
            Another example
          </button>
        </div>
      </motion.div>
    }
    if (state === 1) {
      return <motion.div className="text-center px-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
        <div className={`${styles["dot2"]} font-bold`}>
          H A P P Y
        </div>
        <motion.div
          className="w-full flex text-center items-center justify-center text-lg mt-3"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          Anniversary, Babe Ley
        </motion.div>

        <motion.div className="w-full mt-6 justify-center text-center flex font-mono text-sm tracking-widest text-gray-600" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
          I L O V E Y O U
        </motion.div>

      </motion.div>
    }
  }

  return <div className="flex w-screen h-screen justify-center items-center bg-white px-6">
    {!isOpened ?

      <motion.div
        className={`${styles["card"]} text-center`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="mb-6 leading-relaxed">
          Hi there! I have a surprise for you. Click 'LEARN' to learn something new.
        </div>
        <div className="flex items-center justify-center">
          <button onClick={() => setIsOpened(true)} className={styles["button"]}>
            LEARN
          </button>
        </div>
      </motion.div>

      : <Test />}
  </div>
}


export default Surprise;
