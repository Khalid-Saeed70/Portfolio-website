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
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.success("Message Sent Successfully 🚀");
        form.current.reset();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed To Send Message ❌");
      });
  };

  return (
    <section id="contact" className="py-24">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
        Contact Me
      </h2>

      <form
        ref={form}
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto p-10 space-y-6"
      >
        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          required
          className="w-full p-4 border rounded-xl"
        />

        <input
          type="email"
          name="from_email"
          placeholder="Your Email"
          required
          className="w-full p-4 border rounded-xl"
        />

        <textarea
          rows="6"
          name="message"
          placeholder="Your Message"
          required
          className="w-full p-4 border rounded-xl"
        />

        <div className="text-center">
          <button
            type="submit"
            className="px-8 py-4 border rounded-xl hover:scale-105 transition"
          >
            Send Message 🚀
          </button>
        </div>
      </form>
    </section>
  );
}