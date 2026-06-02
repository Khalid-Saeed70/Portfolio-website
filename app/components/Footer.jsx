import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

export default function Footer() {

  return (

    <footer className="py-16 text-center">

      <h2 className="text-3xl font-bold neon-text mb-6">
        Mohd Khalid Bin Saeed
      </h2>

      <p className="text-gray-400 mb-8">
        Full Stack Developer | App Developer
      </p>

      {/* SOCIALS */}
      <div className="flex justify-center gap-6 text-3xl mb-8">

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
          href="https://linkedin.com"
          target="_blank"
        >
          <FaLinkedin className="hover:text-blue-500 duration-300" />
        </a>

      </div>

      <p className="text-gray-500 text-sm">
        © 2026 All Rights Reserved
      </p>

    </footer>
  );
}