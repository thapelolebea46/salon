import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const PageWrapper = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const pageVariants = {
    initial: {
      opacity: 0,
      rotateY: isMobile ? 0 : -90,
      scale: isMobile ? 0.98 : 1,
      filter: "drop-shadow(0 0 0px rgba(194, 24, 91, 0))"
    },
    animate: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
      filter: "drop-shadow(0 0 18px rgba(194, 24, 91, 0.45))"
    },
    exit: {
      opacity: 0,
      rotateY: isMobile ? 0 : 90,
      scale: isMobile ? 0.98 : 1,
      filter: "drop-shadow(0 0 0px rgba(194, 24, 91, 0))"
    }
  };

  const pageTransition = {
    duration: isMobile ? 0.35 : 0.6,
    ease: "easeInOut"
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      style={{
        perspective: isMobile ? "none" : "1200px",
        transformStyle: "preserve-3d"
      }}
    >
      {children}
    </motion.div>
  );
};

export default PageWrapper;
