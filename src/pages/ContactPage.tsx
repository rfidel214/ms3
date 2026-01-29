import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { contactFormImg } from "@/assets/images";

/* -------------------------------------------------------------------------- */
/*  Data                                                                       */
/* -------------------------------------------------------------------------- */

const faqs = [
  {
    question: "What's included in the monthly package?",
    answer:
      "Our monthly package includes strategy sessions, unlimited design requests, development support, and ongoing brand consultation. Everything you need to keep your brand moving forward.",
  },
  {
    question: "How long does a project usually take?",
    answer:
      "Most projects take between 4 to 8 weeks depending on scope and complexity. We'll give you a clear timeline during our discovery call so there are no surprises.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Absolutely. We offer post-launch support packages that include maintenance, updates, and performance monitoring to make sure everything runs smoothly after go-live.",
  },
  {
    question: "Can I hire you for just a logo or one-off design?",
    answer:
      "Yes, we take on select one-off projects like logos, brand identities, or landing pages. Reach out and we'll let you know if it's a good fit.",
  },
  {
    question: "What platforms do you build websites on?",
    answer:
      "We primarily build on modern frameworks like React and Next.js, but we also work with Webflow, Shopify, and WordPress depending on your needs and goals.",
  },
  {
    question: "How do payments work?",
    answer:
      "We typically require a 50% deposit upfront with the remaining balance due upon project completion. For monthly packages, billing is handled at the start of each cycle.",
  },
  {
    question: "What if I'm not happy with the first concept?",
    answer:
      "We include revision rounds in every project. If the first concept doesn't feel right, we'll refine and iterate until we land on something you love.",
  },
  {
    question: "Do you work with clients from any country?",
    answer:
      "Yes, we work with clients globally. Most of our communication happens over video calls and shared project boards, so location is never a barrier.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

const ContactPage: React.FC = () => {
  /* Form state */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  /* FAQ accordion state */
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-page">
      <div className="mx-auto max-w-content">
        {/* ---------------------------------------------------------------- */}
        {/*  Navbar                                                          */}
        {/* ---------------------------------------------------------------- */}
        <Navbar />

        {/* ---------------------------------------------------------------- */}
        {/*  Header Section                                                  */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] pt-[48px] md:pt-[64px] pb-[32px] md:pb-[48px]">
          <div className="flex flex-col gap-[16px] md:flex-row md:justify-between md:items-end">
            <h1 className="text-h1 text-dark">let&apos;s chat</h1>
            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed max-w-[500px]">
              Whether you&apos;re planning a launch, reimagining your brand, or
              just want to explore possibilities &mdash; we&apos;d love to hear
              from you.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  Contact Form + Image Section                                    */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] pb-[40px] md:pb-[64px]">
          <div className="flex flex-col md:flex-row gap-[12px]">
            {/* Left: Image */}
            <div className="w-full md:w-1/2 rounded-[16px] overflow-hidden min-h-[300px] md:min-h-0">
              <img
                src={contactFormImg}
                alt="Contact"
                className="object-cover w-full h-full"
              />
            </div>

            {/* Right: Form */}
            <div className="w-full md:w-1/2 bg-white rounded-[16px] p-[32px] md:p-[48px]">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-[20px] h-full justify-center"
              >
                {/* Name */}
                <div className="flex flex-col">
                  <label
                    htmlFor="contact-name"
                    className="text-dark text-[14px] font-medium mb-[8px]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full h-[56px] bg-page rounded-[12px] px-[20px] text-[16px] text-dark border border-border outline-none focus:ring-1 focus:ring-dark/20 transition"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label
                    htmlFor="contact-email"
                    className="text-dark text-[14px] font-medium mb-[8px]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full h-[56px] bg-page rounded-[12px] px-[20px] text-[16px] text-dark border border-border outline-none focus:ring-1 focus:ring-dark/20 transition"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label
                    htmlFor="contact-message"
                    className="text-dark text-[14px] font-medium mb-[8px]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full min-h-[160px] bg-page rounded-[12px] px-[20px] py-[16px] text-[16px] text-dark border border-border outline-none resize-none focus:ring-1 focus:ring-dark/20 transition"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full h-[56px] bg-dark text-white font-semibold text-[16px] rounded-tl-[24px] rounded-br-[24px] hover:opacity-90 transition-opacity mt-[8px]"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  FAQ Section                                                     */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
          <h2 className="text-h3 md:text-h2 text-dark mb-[32px] md:mb-[48px]">
            Frequently asked questions
          </h2>

          <div className="flex flex-col gap-[8px]">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <div
                  key={index}
                  className="bg-white rounded-[16px] p-[20px] md:p-[24px]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between gap-[16px] text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-dark text-[16px] md:text-[18px] font-medium">
                      {faq.question}
                    </span>
                    <span
                      className="text-dark text-[24px] leading-none flex-shrink-0 select-none"
                      aria-hidden="true"
                    >
                      {isOpen ? "\u2212" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="text-text-secondary text-[16px] leading-relaxed mt-[12px]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  Footer                                                          */}
        {/* ---------------------------------------------------------------- */}
        <Footer />
      </div>
    </div>
  );
};

export default ContactPage;
