"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Experience() {
  const [showProjects, setShowProjects] = useState(false);

  const projects = [
    {
      title: "🏢 ERP Management System",
      description:
        "Worked on frontend development, API integration, testing, bug fixing and feature implementation. Contributed to improving overall system usability and performance.",
    },
    {
      title: "💄 Deep Glam",
      description:
        "Beauty and cosmetics platform where I worked on responsive UI development, frontend implementation, testing and performance optimization.",
    },
    {
      title: "🎁 SoulCraft",
      description:
        "Handmade gifts and home decoration marketplace. Developed modern interfaces, optimized user experience and assisted in testing activities.",
    },
    {
      title: "🌐 IT Services Company Website",
      description:
        "Corporate software solutions website where I worked on frontend implementation, deployment support and user experience improvements.",
    },
  ];

  return (
    <>
      <section id="experience" className="py-24">
        <h2 className="text-4xl md:text-5xl font-bold neon-text text-center mb-20">
          Experience
        </h2>

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12"
          >
            {/* Header */}

            <div className="mb-10">
              <h3 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-3">
                Frontend Developer Intern
              </h3>

              <p className="text-xl mb-4">
                BTC Tech Pvt. Ltd.
              </p>

              <span className="glass px-4 py-2 rounded-xl">
                April 2025 - July 2025
              </span>
            </div>

            {/* Highlights */}

            <div className="grid md:grid-cols-3 gap-5 mb-12">
              <div
                onClick={() => setShowProjects(true)}
                className="glass p-5 rounded-2xl text-center cursor-pointer hover:scale-105 transition-all duration-300"
              >
                <h4 className="text-3xl mb-2">🚀</h4>

                <p>4 Live Projects</p>

                <span className="text-xs text-cyan-400">
                  Click To View
                </span>
              </div>

              <div className="glass p-5 rounded-2xl text-center">
                <h4 className="text-3xl mb-2">⚡</h4>

                <p>Performance Optimization</p>
              </div>

              <div className="glass p-5 rounded-2xl text-center">
                <h4 className="text-3xl mb-2">👨‍💻</h4>

                <p>Team Leadership</p>
              </div>
            </div>

            {/* Responsibilities */}

            <h4 className="text-2xl font-bold text-cyan-400 mb-6">
              Responsibilities & Achievements
            </h4>

            <div className="space-y-5 text-gray-300 leading-8">
              <p>
                • Contributed to 4 live industry-level projects including ERP
                Systems, E-Commerce Platforms, Handmade Gifts & Decoration
                Marketplace, and an IT Services Company Website.
              </p>

              <p>
                • Developed responsive and modern user interfaces using
                React.js, Next.js and React Native.
              </p>

              <p>
                • Worked on frontend development and backend integration using
                Node.js and Express.js according to project requirements.
              </p>

              <p>
                • Solved image optimization and performance issues using
                Cloudinary, resulting in faster page load times and improved
                user experience.
              </p>

              <p>
                • Conducted API testing, functionality testing, bug verification
                and quality assurance using Postman.
              </p>

              <p>
                • Participated in deployment activities and successfully
                assisted in deploying applications across different
                environments.
              </p>

              <p>
                • Led a small development team by assigning tasks, tracking
                progress, reviewing implementations and helping teammates solve
                technical challenges.
              </p>

              <p>
                • Guided team members from basic-level development tasks to
                project-level implementation and workflow understanding.
              </p>

              <p>
                • Collaborated closely with developers and stakeholders to
                deliver scalable and maintainable software solutions.
              </p>
            </div>

            {/* Tech Stack */}

            <h4 className="text-2xl font-bold text-cyan-400 mt-12 mb-6">
              Technologies Used
            </h4>

            <div className="flex flex-wrap gap-4 mb-12">
              {[
                "React.js",
                "Next.js",
                "React Native",
                "Node.js",
                "Express.js",
                "JavaScript",
                "MongoDB",
                "Cloudinary",
                "Postman",
                "Expo",
                "GitHub",
              ].map((tech) => (
                <span
                  key={tech}
                  className="glass px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Certificate */}

            <div className="flex flex-wrap gap-4">
              <a
                href="/images/internship-certificate.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="glass px-5 py-3 rounded-xl hover:scale-105 transition-all duration-300"
              >
                📜 View Certificate
              </a>

              <a
                href="/images/internship-certificate.jpg"
                download
                className="glass px-5 py-3 rounded-xl hover:scale-105 transition-all duration-300"
              >
                ⬇ Download Certificate
              </a>
            </div>

            {/* Quote */}

            <div className="mt-12 glass p-6 rounded-2xl">
              <p className="italic text-center text-gray-300 leading-8">
                "Successfully contributed to multiple production-level
                applications by combining frontend development, backend
                integration, testing, deployment, performance optimization and
                team leadership to deliver reliable software solutions."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Modal */}

      {showProjects && (
        <div className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-5">
          <div className="glass max-w-5xl w-full rounded-3xl p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-cyan-400">
                Projects Worked During Internship
              </h2>

              <button
                onClick={() => setShowProjects(false)}
                className="glass px-4 py-2 rounded-xl"
              >
                ✕
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="glass p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300"
                >
                  <h3 className="text-xl font-bold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 mb-5">
                    {project.description}
                  </p>

                  <p className="text-sm text-gray-400 mb-4">
                    Repository access is restricted. Visit my GitHub profile.
                  </p>

                  <a
                    href="https://github.com/khalid-saeed70"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass px-4 py-2 rounded-xl inline-block"
                  >
                    Visit My GitHub
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}