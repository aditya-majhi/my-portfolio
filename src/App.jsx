// App.jsx
import React, { useState, useEffect, Suspense } from "react";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import { Loader2 } from "lucide-react";

// Lazy loading components
const Header = React.lazy(() => import("./components/navbar"));
const Hero = React.lazy(() => import("./components/homepage"));
const About = React.lazy(() => import("./components/about"));
const Services = React.lazy(() => import("./components/services"));
const Projects = React.lazy(() => import("./components/projects"));
const Contact = React.lazy(() => import("./components/contact"));
const Footer = React.lazy(() => import("./components/footer"));

// Custom Cursor Component
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHoveringText, setIsHoveringText] = useState(false);
  const controls = useAnimation();

  // Update mouse position
  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const targetElement = e.target;
      console.log(targetElement.tagName);

      const isText =
        targetElement.tagName === "P" ||
        targetElement.tagName === "SPAN" ||
        targetElement.tagName === "H1" ||
        targetElement.tagName === "H2" ||
        targetElement.tagName === "H3" ||
        targetElement.tagName === "H4";
      setIsHoveringText(isText);
    };
    window.addEventListener("mousemove", updatePosition);
    return () => window.removeEventListener("mousemove", updatePosition);
  }, []);

  // Handle click pulse: add shadow only while clicking.
  useEffect(() => {
    const handleMouseDown = () => {
      // When clicking, add shadow.
      controls.start({
        boxShadow: "0 0 8px 2px rgba(59, 130, 246, 0.7)",
      });
    };

    const handleMouseUp = () => {
      // Remove shadow and restore scale based on hover state.
      controls.start({
        boxShadow: "0 0 0px 0px rgba(59, 130, 246, 0)",
      });
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [controls]);

  return (
    <motion.div
      className="custom-cursor"
      style={{
        position: "fixed",
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        backgroundColor: "#ffffff", // Modern, classy plain white
        pointerEvents: "none",
        zIndex: 9999,
        mixBlendMode: "difference",
      }}
      animate={{
        x: position.x - 10,
        y: position.y - 10,
        scale: isHoveringText ? 2 : 1,
      }}
      transition={{
        type: "spring",
        mass: 0.1,
        stiffness: 200,
        damping: 10,
      }}
    >
      {/* Inner element to animate scaling and shadow */}
      <motion.div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
        }}
        initial={{ scale: 1, opacity: 1 }}
        animate={controls}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </motion.div>
  );
};

const LoadingScreen = () => (
  <div className="h-screen w-full flex items-center justify-center bg-gray-900">
    <div className="text-center">
      <Loader2 className="h-12 w-12 text-blue-500 animate-spin mx-auto mb-4" />
      <h2 className="text-xl font-medium text-white">Loading experience...</h2>
    </div>
  </div>
);

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide scrollbar
    document.body.style.overflow = "auto";
    document.body.style.scrollbarWidth = "none";
    document.body.style.msOverflowStyle = "none";

    const style = document.createElement("style");
    style.textContent = `
      ::-webkit-scrollbar {
        display: none;
      }
    `;
    document.head.appendChild(style);

    // Simulate loading assets
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.head.removeChild(style);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <LoadingScreen />
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900 text-white min-h-screen"
        >
          <CustomCursor />
          <Suspense fallback={<LoadingScreen />}>
            <Header />
            <Hero />
            <About />
            <Services />
            <Projects />
            <Contact />
            <Footer />
          </Suspense>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default App;
