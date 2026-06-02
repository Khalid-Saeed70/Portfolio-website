"use client";

import { useRef } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

export default function Contact() {
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_gil6vbt",
        "template_bh3s6jj",
        form.current,
        "CURxGp7vxqVXj8mdQ"
      )
      .then(
        () => {
          toast.success("Message Sent Successfully 🚀");
          form.current.reset();
        },
        (error) => {
          console.error(error);
          toast.error("Failed To Send Message ❌");
        }
      );
  };

  return (
    <section id="contact" className="py-24">
      <h2 className="text-4xl md:text-5xl font-bold neon-text text-center mb-16">
        Contact Me
      </h2>

      <form
        ref={form}
        onSubmit={handleSubmit}
        className="glass max-w-3xl mx-auto p-10 rounded-3xl space-y-6"
      >
        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          required
          className="w-full p-4 rounded-2xl bg-transparent border border-gray-600 outline-none focus:border-cyan-400"
        />

        <input
          type="email"
          name="from_email"
          placeholder="Your Email"
          required
          className="w-full p-4 rounded-2xl bg-transparent border border-gray-600 outline-none focus:border-cyan-400"
        />

        <textarea
          rows="6"
          name="message"
          placeholder="Your Message"
          required
          className="w-full p-4 rounded-2xl bg-transparent border border-gray-600 outline-none focus:border-cyan-400"
        />

        <div className="text-center">
          <button
            type="submit"
            className="glass px-8 py-4 rounded-2xl hover:scale-105 duration-300 border border-cyan-400/30"
          >
            Send Message 🚀
          </button>
        </div>
      </form>
    </section>
  );
}