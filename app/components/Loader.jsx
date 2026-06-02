"use client";

import { motion } from "framer-motion";

export default function Loader() {

  return (

    <div className="fixed inset-0 bg-[#050816] flex justify-center items-center z-[999]">

      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="text-4xl md:text-6xl font-bold neon-text text-center"
      >
        MOHD KHALID BIN SAEED
      </motion.h1>

    </div>

  );
}