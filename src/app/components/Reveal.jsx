"use client";
import { motion } from "framer-motion";

// Fades and lifts its children into view once, when scrolled to.
const Reveal = ({ children, delay = 0, y = 24, className = "", as = "div" }) => {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 90, damping: 20, delay }}
    >
      {children}
    </Component>
  );
};

export default Reveal;
