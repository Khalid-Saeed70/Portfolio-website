"use client";

import { useState } from "react";

import {
  FaReact,
  FaNodeJs,
  FaGithub,
  FaPython,
  FaHtml5,
} from "react-icons/fa";

import { DiJava } from "react-icons/di";

import {
  SiNextdotjs,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiPostman,
  SiExpo,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const skills = [
  {
    name: "HTML/CSS",
    icon: <FaHtml5 size={45} className="text-orange-500" />,
  },

  {
    name: "JavaScript",
    icon: <SiJavascript size={45} className="text-yellow-400" />,
  },

  {
    name: "React",
    icon: <FaReact size={45} className="text-cyan-400" />,
  },

  {
    name: "Next.js",
    icon: <SiNextdotjs size={45} />,
  },

  {
    name: "Node.js",
    icon: <FaNodeJs size={45} className="text-green-500" />,
  },

  {
    name: "Express.js",
    icon: <SiExpress size={45} />,
  },

  {
    name: "MongoDB",
    icon: <SiMongodb size={45} className="text-green-400" />,
  },

  {
    name: "Python",
    icon: <FaPython size={45} className="text-blue-400" />,
  },

  {
    name: "Java",
    icon: <DiJava size={45} className="text-orange-500" />,
  },

  {
    name: "Postman",
    icon: <SiPostman size={45} className="text-orange-400" />,
  },

  {
    name: "Expo",
    icon: <SiExpo size={45} />,
  },

  {
    name: "VS Code",
    icon: <VscVscode size={45} className="text-blue-500" />,
  },

  {
    name: "GitHub",
    icon: <FaGithub size={45} />,
  },
];

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section id="skills" className="py-24">
      <h2 className="text-4xl md:text-5xl font-bold neon-text text-center mb-16">
        Skills & Technologies
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {skills.map((skill, index) => (
          <div
            key={index}
            onClick={() => setSelectedSkill(skill)}
            className="glass rounded-3xl p-8 flex flex-col items-center justify-center gap-5 cursor-pointer hover:scale-105 duration-300 hover:border hover:border-cyan-400/50"
          >
            {skill.icon}

            <h3 className="text-xl font-semibold text-center">
              {skill.name}
            </h3>
          </div>
        ))}
      </div>

      {selectedSkill && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 px-5">
          <div className="glass p-10 rounded-3xl w-full max-w-md relative text-center">
            <button
              onClick={() => setSelectedSkill(null)}
              className="absolute top-4 right-5 text-2xl"
            >
              ✕
            </button>

            <div className="flex justify-center mb-6">
              {selectedSkill.icon}
            </div>

            <h2 className="text-3xl font-bold mb-6">
              {selectedSkill.name}
            </h2>

            <p className="text-gray-300">
              Experienced working with {selectedSkill.name} in projects,
              development workflows and practical implementations.
            </p>

            <button
              onClick={() => setSelectedSkill(null)}
              className="mt-8 glass px-6 py-3 rounded-2xl hover:scale-105 duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}