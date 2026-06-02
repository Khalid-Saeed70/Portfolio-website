"use client";

import { useState } from "react";
import Image from "next/image";

const featuredCertificates = [
  {
    title: "Artificial Intelligence Training Program",
    org: "Infosys Foundation & ICT Academy",
    image: "/images/infoysis ccertifcate.jpeg",
    description:
      "Successfully completed an Artificial Intelligence Training Program involving AI Virtual Labs, machine learning concepts, intelligent systems, practical implementations, problem-solving exercises, teamwork activities, presentations, and professional skill development.",
  },

  {
    title: "Verbal & Professional Skills",
    org: "Crack-ED SkillBridge",
    image: "/images/skill.jpeg",
    description:
      "Completed professional communication and workplace readiness training including group discussions, presentations, video creation, confidence building, teamwork, leadership skills and professional etiquette.",
  },
];

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="certificates" className="py-24">

      <h2 className="text-4xl md:text-5xl font-bold neon-text text-center mb-16">
        Certifications & Achievements
      </h2>

      {/* Featured Certificates */}

      <div className="grid md:grid-cols-2 gap-10 mb-20">

        {featuredCertificates.map((cert, index) => (

          <div
            key={index}
            className="glass rounded-3xl overflow-hidden"
          >

            <Image
              src={cert.image}
              alt={cert.title}
              width={700}
              height={500}
              className="w-full h-[280px] object-cover cursor-pointer"
              onClick={() => setSelectedImage(cert.image)}
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                {cert.title}
              </h3>

              <p className="text-purple-400 mb-4">
                {cert.org}
              </p>

              <p className="text-gray-300 leading-7">
                {cert.description}
              </p>

              <div className="flex gap-4 mt-6 flex-wrap">

                <button
                  onClick={() => setSelectedImage(cert.image)}
                  className="glass px-5 py-2 rounded-xl"
                >
                  View Certificate
                </button>

                

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Additional Achievements */}

      <h3 className="text-3xl font-bold text-center text-cyan-400 mb-12">
        Additional Achievements
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">

        <div className="glass p-6 rounded-3xl">
          <h4 className="text-xl font-bold text-cyan-400 mb-2">
            Gandhi Giri Project Exhibition
          </h4>
          <p className="text-purple-400 mb-4">2022</p>
          <p className="text-gray-300 mb-5">
            Presented innovative project ideas and demonstrated technical solutions while enhancing communication and presentation skills.
          </p>
          <button
            onClick={() => setSelectedImage("/images/gandhigiri22.jpg")}
            className="glass px-5 py-3 rounded-xl w-full"
          >
            View Certificate
          </button>
        </div>

        <div className="glass p-6 rounded-3xl">
          <h4 className="text-xl font-bold text-cyan-400 mb-2">
            Gandhi Giri Project Exhibition
          </h4>
          <p className="text-purple-400 mb-4">2023</p>
          <p className="text-gray-300 mb-5">
            Worked on project development and presentation, showcasing creativity and teamwork.
          </p>
          <button
            onClick={() => setSelectedImage("/images/gandhigiri23.jpg")}
            className="glass px-5 py-3 rounded-xl w-full"
          >
            View Certificate
          </button>
        </div>

        <div className="glass p-6 rounded-3xl">
          <h4 className="text-xl font-bold text-cyan-400 mb-2">
            Gandhi Giri Project Exhibition
          </h4>
          <p className="text-purple-400 mb-4">2024</p>
          <p className="text-gray-300 mb-5">
            Presented innovative project concepts while improving leadership and technical communication skills.
          </p>
          <button
            onClick={() => setSelectedImage("/images/gandhigiri24.jpg")}
            className="glass px-5 py-3 rounded-xl w-full"
          >
            View Certificate
          </button>
        </div>

        <div className="glass p-6 rounded-3xl">
          <h4 className="text-xl font-bold text-cyan-400 mb-2">
            Debate Competition
          </h4>
          <p className="text-purple-400 mb-4">2024</p>
          <p className="text-gray-300 mb-5">
            Enhanced public speaking, analytical reasoning and confidence through debate participation.
          </p>
          <button
            onClick={() => setSelectedImage("/images/samvad24.jpg")}
            className="glass px-5 py-3 rounded-xl w-full"
          >
            View Certificate
          </button>
        </div>
<div className="glass p-6 rounded-3xl">
  <h4 className="text-xl font-bold text-cyan-400 mb-2">
    Startup Idea Presentation Competition
  </h4>

  <p className="text-purple-400 mb-4">
    2024
  </p>

  <p className="text-gray-300 mb-5">
    Presented an innovative startup idea before judges and participants, demonstrating entrepreneurial thinking, business planning, problem-solving abilities, innovation, presentation skills and teamwork.
  </p>

  <button
    onClick={() => setSelectedImage("/images/startup.jpg")}
    className="glass px-5 py-3 rounded-xl w-full"
  >
    View Certificate
  </button>
</div>
        <div className="glass p-6 rounded-3xl">
          <h4 className="text-xl font-bold text-cyan-400 mb-2">
            Rangoli Competition
          </h4>
          <p className="text-purple-400 mb-4">2024</p>
          <p className="text-gray-300 mb-5">
            Showcased creativity, teamwork and artistic abilities through participation in the competition.
          </p>
          <button
            onClick={() => setSelectedImage("/images/rangoli.jpg")}
            className="glass px-5 py-3 rounded-xl w-full"
          >
            View Certificate
          </button>
        </div>

      </div>

      {/* CTA */}

      <div className="glass p-8 rounded-3xl text-center mt-16">

        <h3 className="text-2xl font-bold text-cyan-400 mb-4">
          Continuous Learning & Growth
        </h3>

        <p className="text-gray-300 max-w-3xl mx-auto leading-8">
          I actively participate in technical trainings, workshops,
          competitions, project exhibitions and professional skill
          development programs to continuously improve both my
          technical expertise and professional capabilities.
        </p>

      </div>

      {/* Modal */}

      {selectedImage && (

        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-5">

          <div className="max-w-6xl w-full">

            <Image
              src={selectedImage}
              alt="Certificate"
              width={1200}
              height={900}
              className="w-full rounded-2xl max-h-[80vh] object-contain"
            />

            <div className="flex justify-center mt-5">

              <button
                onClick={() => setSelectedImage(null)}
                className="glass px-8 py-3 rounded-2xl border border-red-500 text-red-400"
              >
                ✕ Close Certificate
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}