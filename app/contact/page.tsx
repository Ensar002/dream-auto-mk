
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message: subject
            ? `Subject: ${subject}\n\n${message}`
            : message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      setStatus("Message sent successfully! Thank you for contacting us.");
      form.reset();
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-[#090909] text-white">

      {/* Hero Section */}
      <section className="bg-[#101010] px-[8%] py-[80px] text-center">
        <h1 className="mb-4 text-5xl font-extrabold max-md:text-4xl">
          Contact <span className="text-[#d4ad50]">Us</span>
        </h1>

        <p className="text-[15px] text-[#a5a5a5]">
          Have questions? We are here to help you find your dream car.
        </p>
      </section>

      {/* Contact Content */}
      <section className="grid grid-cols-2 gap-[70px] px-[8%] py-[85px] max-md:grid-cols-1 max-md:gap-12 max-md:py-[60px]">

        {/* Contact Information */}
        <div>
          <h2 className="mb-5 text-3xl font-bold">
            Get In Touch
          </h2>

          <p className="mb-9 text-[15px] leading-[1.9] text-[#a5a5a5]">
            Visit our dealership or contact us.
            Our team is ready to help you find your perfect car.
          </p>

          <div className="space-y-6">

            {/* Location */}
            <div className="border-b border-[#292929] pb-5">
              <h3 className="mb-2 font-bold text-[#d4ad50]">
                Our Location
              </h3>

              <a
                href="https://www.google.com/maps/search/?api=1&query=41.80175422999348%2C20.90881842848559"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#a5a5a5] transition-colors hover:text-[#d4ad50]"
              >
                Gostivar, North Macedonia ↗
              </a>
            </div>

            {/* Phone */}
            <div className="border-b border-[#292929] pb-5">
              <h3 className="mb-2 font-bold text-[#d4ad50]">
                Phone Number
              </h3>
              <p className="text-sm text-[#a5a5a5]">
                +389 75 544 746
              </p>
            </div>

            {/* Email */}
            <div className="border-b border-[#292929] pb-5">
              <h3 className="mb-2 font-bold text-[#d4ad50]">
                Email Address
              </h3>
              <p className="text-sm text-[#a5a5a5]">
                dreamautomk1@gmail.com
              </p>
            </div>

            {/* Working Hours */}
            <div>
              <h3 className="mb-2 font-bold text-[#d4ad50]">
                Working Hours
              </h3>
              <p className="text-sm text-[#a5a5a5]">
                Monday - Saturday: 09:00 - 18:00
              </p>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="border border-[#292929] bg-[#101010] p-8 max-sm:p-5">
          <h2 className="mb-7 text-2xl font-bold">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <label className="text-sm font-semibold">Your Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              required
              className="w-full border border-[#333333] bg-[#171717] px-4 py-3 text-sm text-white outline-none placeholder:text-[#777777] focus:border-[#d4ad50]"
            />

            <label className="text-sm font-semibold">Your Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full border border-[#333333] bg-[#171717] px-4 py-3 text-sm text-white outline-none placeholder:text-[#777777] focus:border-[#d4ad50]"
            />

            <label className="text-sm font-semibold">Subject</label>
            <input
              name="subject"
              type="text"
              placeholder="Enter subject"
              className="w-full border border-[#333333] bg-[#171717] px-4 py-3 text-sm text-white outline-none placeholder:text-[#777777] focus:border-[#d4ad50]"
            />

            <label className="text-sm font-semibold">Your Message</label>
            <textarea
              name="message"
              rows={5}
              placeholder="Write your message..."
              required
              className="w-full resize-y border border-[#333333] bg-[#171717] px-4 py-3 text-sm text-white outline-none placeholder:text-[#777777] focus:border-[#d4ad50]"
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-2 bg-[#d4ad50] px-6 py-4 text-sm font-bold text-black transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p className="text-sm text-[#d4ad50]" role="status">
                {status}
              </p>
            )}

          </form>
        </div>

      </section>
    </main>
  );
}
