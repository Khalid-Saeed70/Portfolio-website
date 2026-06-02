"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "10+",
    title: "Technologies",
  },

  {
    number: "5+",
    title: "Projects",
  },

  {
    number: "1+",
    title: "Internship",
  },

  {
    number: "100%",
    title: "Dedication",
  },
];

export default function Stats() {

  return (

    <section className="py-24">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

        {stats.map((item, index) => (

          <motion.div
            key={index}

            whileHover={{
              scale: 1.08,
            }}

            className="glass rounded-3xl p-8 text-center"
          >

            <h2 className="text-5xl font-bold text-cyan-400 mb-4">
              {item.number}
            </h2>

            <p className="text-gray-300">
              {item.title}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}