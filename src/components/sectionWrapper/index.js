import { motion } from "framer-motion";

const SectionWrapper = ({ hoverAction, children }) => {
  return (
    <motion.section
      className="h-auto py-8 sm:py-12"
      onHoverStart={() => hoverAction()}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="w-full">{children}</div>
    </motion.section>
  );
};

export default SectionWrapper;
