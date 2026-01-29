import React from "react";
import {
  logoNotesks,
  logoYeti,
  logoNintendo,
  logoCrossfit,
  logoLucasfilm,
  logoReebok,
  logoLoqo,
} from "@/assets/images";

const logos = [
  { src: logoNotesks, alt: "Notesks", width: 133, height: 30 },
  { src: logoYeti, alt: "YETI", width: 81, height: 82 },
  { src: logoNintendo, alt: "Nintendo", width: 128, height: 31 },
  { src: logoCrossfit, alt: "CrossFit", width: 115, height: 32 },
  { src: logoLucasfilm, alt: "Lucasfilm", width: 117, height: 38 },
  { src: logoReebok, alt: "Reebok", width: 82, height: 82 },
  { src: logoLoqo, alt: "Loqo", width: 88, height: 30 },
];

const LogoBar: React.FC = () => {
  return (
    <section className="bg-white overflow-hidden">
      {/* Title */}
      <div className="pt-[24px]">
        <h2 className="text-center text-[#5A6371] text-[24px] md:text-[32px] font-semibold tracking-[-0.32px] leading-[36px]">
          trusted by teams behind
        </h2>
      </div>

      {/* Logos Row with Fade Edges */}
      <div className="relative py-[40px]">
        {/* Left Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-[120px] md:w-[243px] bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

        {/* Right Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-[120px] md:w-[243px] bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Logo Items */}
        <div className="flex items-center justify-center gap-[48px] md:gap-[96px] px-[40px]">
          {logos.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              style={{ width: logo.width, height: logo.height }}
              className="flex-shrink-0 object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoBar;
