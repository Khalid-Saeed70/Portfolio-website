"use client";

import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-between gap-16">

      {/* LEFT SIDE */}
      <div className="md:w-1/2">

        <p className="text-cyan-400 mb-4 text-lg">
          Hello, I'm
        </p>

        <h1 className="text-5xl md:text-7xl font-bold neon-text leading-tight">
          MOHD KHALID <br />
          BIN SAEED
        </h1>

        {/* ANIMATED ROLE */}
        <div className="text-2xl md:text-3xl font-semibold text-cyan-400 mt-6">

          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "Frontend Developer",
              2000,
              "App Developer",
              2000,
              "React Developer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />

        </div>

        {/* PARAGRAPH */}
        <p className="text-gray-300 leading-8 mt-6 text-lg">

          Highly motivated and passionate developer with
          strong expertise in building modern, scalable,
          and user-friendly web and mobile applications.
          Skilled in React, Next.js, React Native and
          backend technologies with a focus on clean UI,
          performance, and innovative digital solutions.

        </p>

        {/* BUTTONS */}
        <div className="flex gap-5 mt-8 flex-wrap">

          <a
            href="/resume.pdf"
            download
            className="glass px-7 py-3 rounded-2xl hover:scale-105 duration-300"
          >
            Download Resume
          </a>

          <a
            href="#contact"
            className="glass px-7 py-3 rounded-2xl hover:scale-105 duration-300"
          >
            Contact Me
          </a>

        </div>

        {/* SOCIAL ICONS */}
        <div className="flex gap-5 mt-10 text-3xl">

          <a
            href="https://github.com/khalid-saeed70"
            target="_blank"
          >
            <FaGithub className="hover:text-cyan-400 duration-300" />
          </a>

          <a
            href="https://instagram.com/khalid_saeed_8707"
            target="_blank"
          >
            <FaInstagram className="hover:text-pink-500 duration-300" />
          </a>

          <a
            href="https://linkedin.com/in/mohd-khalid-bin-saeed-44511a29a"
            target="_blank"
          >
            <FaLinkedin className="hover:text-blue-500 duration-300" />
          </a>

        </div>

      </div>
{/* RIGHT SIDE */}
<div className="relative flex justify-center items-center">

  {/* Glow Background */}
  <div className="absolute w-[450px] h-[450px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

  {/* Animated Card */}
  <div className="profile-card">

    <Image
      src="/images/profile picture.png"
      alt="Mohd Khalid Bin Saeed"
      width={450}
      height={550}
      loading="eager"
      priority
      className="w-full h-full object-cover"
    />

  </div>

</div>


    </section>
  );
}