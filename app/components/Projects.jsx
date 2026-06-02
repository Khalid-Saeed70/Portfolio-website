"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "Crowdfunding Platform",

    image: "/images/project1.png",

    description:
      "A full-stack crowdfunding platform where creators can launch fundraising campaigns and investors can securely support approved projects. Includes authentication, admin approval workflow, donation tracking, PDF receipts, project management and a responsive modern UI.",

    tech: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],

    github:
      "https://github.com/khalid-saeed70",

    live:
      "https://silly-longma-4c9456.netlify.app/",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState(null);

  return (
    <section
      id="projects"
      className="py-24"
    >
      {/* Heading */}

      <h2 className="text-4xl md:text-5xl font-bold neon-text text-center mb-16">
        My Projects
      </h2>

      {/* Project Grid */}

      <div className="max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            onClick={() =>
              setSelectedProject(project)
            }
            className="glass rounded-3xl overflow-hidden cursor-pointer hover:scale-[1.02] duration-500 group"
          >
            {/* Image */}

            <div className="overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                width={1200}
                height={700}
                className="w-full h-[350px] object-cover group-hover:scale-105 duration-500"
              />
            </div>

            {/* Content */}

            <div className="p-8">
              <h3 className="text-3xl font-bold mb-4 text-cyan-400">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7">
                {project.description}
              </p>

              <div className="mt-5 text-cyan-400">
                Click to view details →
              </div>
            </div>
          </div>
        ))}
      </div>
{/* Modal */}

{selectedProject && (
  <div
    className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 px-5"
    onClick={() => setSelectedProject(null)}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="glass rounded-3xl overflow-hidden max-w-3xl w-full relative max-h-[90vh] overflow-y-auto"
    >
      {/* Close Button */}

      <button
        onClick={() => setSelectedProject(null)}
        className="absolute top-5 right-5 z-20 w-12 h-12 rounded-full bg-red-500/20 border border-red-500 text-red-400 text-2xl font-bold flex items-center justify-center hover:scale-110 hover:bg-red-500/30 transition-all duration-300"
      >
        ✕
      </button>

      {/* Image */}

      <Image
        src={selectedProject.image}
        alt={selectedProject.title}
        width={1200}
        height={700}
        className="w-full h-[320px] object-cover"
      />

      {/* Content */}

      <div className="p-8">
        <h2 className="text-4xl font-bold text-cyan-400 mb-5">
          {selectedProject.title}
        </h2>

        <p className="text-gray-300 leading-8 mb-6">
          {selectedProject.description}
        </p>

        {/* Highlight */}

        <div className="glass p-5 rounded-2xl mb-6">
          <p className="text-gray-300 leading-7">
            🚀 This project demonstrates full-stack development skills
            including authentication, campaign management, secure donations,
            admin approval workflow, PDF receipt generation, project tracking
            and responsive UI design.
          </p>
        </div>

        {/* Tech Stack */}

        <div className="flex flex-wrap gap-3 mb-8">
          {selectedProject.tech.map((tech, index) => (
            <span
              key={index}
              className="glass px-4 py-2 rounded-xl text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}

        <div className="flex gap-5 flex-wrap justify-center">
          <a
            href={selectedProject.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass px-6 py-3 rounded-2xl flex items-center gap-3 hover:scale-105 duration-300"
          >
            <FaGithub />
            GitHub Profile
          </a>

          <a
            href={selectedProject.live}
            target="_blank"
            rel="noopener noreferrer"
            className="glass px-6 py-3 rounded-2xl flex items-center gap-3 hover:scale-105 duration-300"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        </div>

        {/* Bottom Close Button */}

        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setSelectedProject(null)}
            className="px-8 py-3 rounded-2xl bg-red-500/20 border border-red-500 text-red-400 font-semibold hover:bg-red-500/30 hover:scale-105 transition-all duration-300"
          >
            Close Project Details
          </button>
        </div>
      </div>
    </div>
  </div>
)}

    

    </section>
  );
}