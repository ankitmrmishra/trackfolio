"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Features", href: "#" },
    { label: "Chain", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Blogs", href: "#" },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1] as const,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] as const },
    },
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] as const },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 },
    },
  };

  const navItemVariants = {
    rest: { color: "#666666" },
    hover: {
      color: "#000000",
      transition: { duration: 0.2 },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.34, 1.56, 0.64, 1] as const,
        delay: 0.3,
      },
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 8px 24px rgba(64, 80, 255, 0.3)",
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.98 },
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.3 },
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      className="flex items-center justify-center mt-4  mx-auto  "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.nav
        className="w-full max-w-6xl mx-4 rounded-2xl backdrop-blur-3xl bg-white shadow-lg"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="px-8 py-3">
          {/* Desktop Navbar */}
          <div className="flex items-center justify-between">
            {/* Left Side - Logo */}
            <motion.div
              className="flex items-center gap-2"
              variants={logoVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
            >
              <div className="w-7 h-7  rounded-full flex items-center justify-center">
                <Image
                  src={"./logo.svg"}
                  alt="logo"
                  height={100}
                  width={100}
                  className="size-full"
                />
              </div>
              <span className="text-lg font-semibold text-black">
                TrackFolio
              </span>
            </motion.div>

            {/* Center - Navigation Items (Desktop) */}
            <motion.div
              className="hidden md:flex items-center gap-8"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  className="text-black focus:bg-secondary px-4 py-2 rounded-full hover:text-accent-foreground hover:bg-accent text-sm font-medium"
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>

            {/* Right Side - Icons and Button */}
            <motion.div
              className="flex items-center gap-6"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              {/* Settings Icon */}
              <motion.button
                className="text-gray-600 hover:text-black transition-colors"
                variants={itemVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              ></motion.button>

              {/* User Profile Icon */}
              <motion.button
                className="text-gray-600  transition-colors hover:bg-accent hover:text-accent-foreground p-2 rounded-full cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </motion.button>

              {/* Mobile Menu Toggle */}
              <motion.button
                className="md:hidden text-gray-600"
                onClick={() => setIsOpen(!isOpen)}
                variants={itemVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </motion.button>
            </motion.div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            className="md:hidden overflow-hidden"
            variants={mobileMenuVariants}
            initial="closed"
            animate={isOpen ? "open" : "closed"}
          >
            <div className="pt-4 mt-4 border-t border-gray-100 space-y-3">
              {navItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  className="block text-gray-600 text-sm font-medium py-2 hover:text-black transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={
                    isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                  }
                  transition={{ delay: index * 0.05 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.nav>
    </motion.div>
  );
}
