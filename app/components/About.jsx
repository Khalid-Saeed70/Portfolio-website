"use client";

import {
  FaUserGraduate,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaLanguage,
  FaUniversity,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-24">

      {/* HEADING */}
      <h2 className="text-4xl md:text-5xl font-bold neon-text text-center mb-16">
        About Me
      </h2>

      {/* TOP SECTION */}
      <div className="grid lg:grid-cols-2 gap-10 mb-20">

        {/* LEFT SIDE */}
        <div className="glass rounded-3xl p-8">

          <h3 className="text-3xl font-bold text-cyan-400 mb-6">
            Professional Introduction
          </h3>

          <p className="text-gray-300 leading-8 mb-8">
            I am Mohd Khalid Bin Saeed, a Computer Science and
            Engineering student with a strong passion for Full
            Stack Web Development and Mobile Application
            Development. I enjoy transforming ideas into modern,
            scalable, and user-friendly digital solutions.
          </p>

          <h3 className="text-3xl font-bold text-cyan-400 mb-6">
            Career Objective
          </h3>

          <p className="text-gray-300 leading-8 mb-8">
            To secure a challenging role as a Full Stack Developer
            where I can apply my technical expertise, creativity,
            and problem-solving skills to build impactful digital
            products while continuously growing as a software
            engineer.
          </p>

          <h3 className="text-3xl font-bold text-cyan-400 mb-6">
            Current Focus
          </h3>

          <div className="flex flex-wrap gap-4">

            <span className="glass px-4 py-2 rounded-xl">
              🚀 Full Stack Development
            </span>

            <span className="glass px-4 py-2 rounded-xl">
              ⚛️ React & Next.js
            </span>

            <span className="glass px-4 py-2 rounded-xl">
              📱 Mobile App Development
            </span>

            <span className="glass px-4 py-2 rounded-xl">
              🗄️ Backend APIs
            </span>

            <span className="glass px-4 py-2 rounded-xl">
              💡 Problem Solving
            </span>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="glass rounded-3xl p-8">

          <h3 className="text-3xl font-bold text-cyan-400 mb-8">
            Personal Information
          </h3>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <FaUserGraduate className="text-cyan-400 text-xl" />
              <span>Mohd Khalid Bin Saeed</span>
            </div>

            <div className="flex items-center gap-4">
              <FaUniversity className="text-cyan-400 text-xl" />
              <span>B.Tech (CSE)</span>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-cyan-400 text-xl" />
              <span>Kanpur, Uttar Pradesh</span>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-cyan-400 text-xl" />
              <span>khalidsaaed1601@gmail.com</span>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-cyan-400 text-xl" />
              <span>+91 9695571601</span>
            </div>

            <div className="flex items-center gap-4">
              <FaLanguage className="text-cyan-400 text-xl" />
              <span>English, Hindi</span>
            </div>

            <div className="flex items-center gap-4">
              🎂 <span>21 December 2004</span>
            </div>

          </div>

        </div>

      </div>

      {/* EDUCATION */}
      <h3 className="text-4xl font-bold text-center text-cyan-400 mb-12">
        Educational Qualifications
      </h3>

      <div className="grid md:grid-cols-3 gap-8">

        {/* BTECH */}
        <div className="glass rounded-3xl p-8 hover:scale-105 duration-300">

          <h3 className="text-2xl font-bold text-cyan-400 mb-5">
            🎓 B.Tech
          </h3>

          <div className="space-y-3 text-gray-300">

            <p><strong>Course:</strong> B.Tech</p>

            <p><strong>Branch:</strong> CSE</p>

            <p><strong>College:</strong> Axis Institute of Technology</p>

            <p><strong>University:</strong> AKTU</p>

            <p><strong>Duration:</strong> 2022 - 2026</p>

            <p><strong>CGPA:</strong> 7.6</p>

            <p><strong>Equivalent:</strong> 7.8%</p>

          </div>

          <a
            href="/images/result1.jpg"
            target="_blank"
            className="mt-6 inline-flex items-center gap-2 glass px-4 py-3 rounded-xl"
          >
            Verify Marksheet
            <FaExternalLinkAlt />
          </a>

        </div>

        {/* 12TH */}
        <div className="glass rounded-3xl p-8 hover:scale-105 duration-300">

          <h3 className="text-2xl font-bold text-cyan-400 mb-5">
            📘 Class XII
          </h3>

          <div className="space-y-3 text-gray-300">

            <p><strong>School:</strong> HMES</p>

            <p><strong>Board:</strong> CBSE</p>

            <p><strong>Year:</strong> 2022</p>

            <p><strong>Percentage:</strong> 63%</p>

          </div>

          <a
            href="/images/12 result.jpg"
            target="_blank"
            className="mt-6 inline-flex items-center gap-2 glass px-4 py-3 rounded-xl"
          >
            Verify Marksheet
            <FaExternalLinkAlt />
          </a>

        </div>

        {/* 10TH */}
        <div className="glass rounded-3xl p-8 hover:scale-105 duration-300">

          <h3 className="text-2xl font-bold text-cyan-400 mb-5">
            📚 Class X
          </h3>

          <div className="space-y-3 text-gray-300">

            <p><strong>School:</strong> HMES</p>

            <p><strong>Board:</strong> CBSE</p>

            <p><strong>Year:</strong> 2020</p>

            <p><strong>Percentage:</strong> 61%</p>

          </div>

          <a
            href="/images/10 result.jpg"
            target="_blank"
            className="mt-6 inline-flex items-center gap-2 glass px-4 py-3 rounded-xl"
          >
            Verify Marksheet
            <FaExternalLinkAlt />
          </a>

        </div>

      </div>

    </section>
  );
}