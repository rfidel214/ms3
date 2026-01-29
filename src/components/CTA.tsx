import React, { useState } from "react";

const CTA: React.FC = () => {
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

  return (
    <section className="relative bg-[#1E1E1E] rounded-[16px] overflow-hidden px-[16px] md:px-[48px] py-[48px] md:py-[64px]">
      {/* Gradient Glow Effect */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[120px] opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgb(67, 203, 255), rgb(151, 8, 204))",
        }}
      />

      <div className="relative z-10 max-w-[600px] mx-auto">
        {/* Title */}
        <h2 className="text-white text-[40px] md:text-[60px] font-semibold leading-tight mb-[16px]">
          let&apos;s talk
        </h2>

        {/* Subtitle */}
        <p className="text-white/50 text-[16px] md:text-[18px] leading-relaxed mb-[40px]">
          Whether you&apos;re planning a launch, reimagining your brand, or just
          want to explore possibilities &mdash; we&apos;d love to hear from you.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full h-[56px] px-[20px] bg-white/10 text-white placeholder:text-white/40 text-[16px] rounded-[12px] border-none outline-none focus:ring-1 focus:ring-white/20 transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full h-[56px] px-[20px] bg-white/10 text-white placeholder:text-white/40 text-[16px] rounded-[12px] border-none outline-none focus:ring-1 focus:ring-white/20 transition"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-[20px] py-[16px] bg-white/10 text-white placeholder:text-white/40 text-[16px] rounded-[12px] border-none outline-none resize-none focus:ring-1 focus:ring-white/20 transition"
          />
          <button
            type="submit"
            className="self-start h-[56px] px-[32px] bg-white text-[#1E1E1E] font-semibold text-[16px] rounded-bl-[24px] rounded-tr-[24px] hover:opacity-90 transition-opacity mt-[8px]"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default CTA;
