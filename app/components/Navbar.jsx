"use client";

import { useEffect, useState } from "react";

import {
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Navbar() {

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  const links = [
    "about",
    "skills",
    "experience",
    "projects",
    "certificates",
    "contact",
  ];

  return (

    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/40 backdrop-blur-md border-b border-cyan-500/20"
          : "bg-transparent"
      }`}
    >

      <div className="max-w-7xl mx-auto px-6 md:px-20 py-5 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-2xl font-bold neon-text">
          Khalid.
        </h1>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex gap-8">

          {links.map((link) => (

            <a
              key={link}
              href={`#${link}`}
              className="capitalize hover:text-cyan-400 duration-300"
            >
              {link}
            </a>

          ))}

        </div>

        {/* MOBILE ICON */}
        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="md:hidden text-2xl"
        >

          {menuOpen
            ? <FaTimes />
            : <FaBars />}

        </button>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (

        <div className="md:hidden glass mx-5 mb-5 rounded-3xl p-6">

          <div className="flex flex-col gap-6 text-center">

            {links.map((link) => (

              <a
                key={link}
                href={`#${link}`}
                onClick={() =>
                  setMenuOpen(false)
                }
                className="capitalize text-lg hover:text-cyan-400 duration-300"
              >
                {link}
              </a>

            ))}

          </div>

        </div>

      )}

    </nav>
  );
}