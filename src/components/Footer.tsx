import React from "react";
import { footerGradientBg, mindstreamLogo } from "@/assets/images";

const menuLinks = [
  { label: "works", href: "#works" },
  { label: "about", href: "#about" },
  { label: "Musings", href: "#musings" },
  { label: "contact", href: "#contact" },
];

const socials = [
  { label: "IG", href: "#" },
  { label: "BE", href: "#" },
  { label: "DR", href: "#" },
  { label: "X", href: "#" },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative w-full h-[600px] md:h-[717px] overflow-hidden">
      {/* Gradient Background Image */}
      <img
        src={footerGradientBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
        {/* Top: Logo */}
        <div className="flex flex-col gap-[12px] mix-blend-overlay py-[48px]">
          <img
            src={mindstreamLogo}
            alt="mindstream"
            className="h-[39px] w-[303px]"
          />
          <p className="text-[#eff1f7] text-[16px] leading-[22px] w-[280px]">
            digital delivery of beautiful ideas
          </p>
        </div>

        {/* Middle: Navigation Links */}
        <nav className="flex flex-col gap-[16px] md:flex-row md:gap-[40px]">
          {menuLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white text-[18px] font-medium hover:opacity-80 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Bottom */}
        <div className="flex flex-col gap-[24px] md:flex-row md:items-end md:justify-between">
          {/* Left: Socials + Copyright */}
          <div className="flex flex-col gap-[16px]">
            <div className="flex gap-[24px]">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-white text-[14px] font-medium hover:opacity-80 transition-opacity"
                >
                  {social.label}
                </a>
              ))}
            </div>
            <p className="text-white/60 text-[14px]">
              &copy; {new Date().getFullYear()} Mindstream. All rights reserved.
            </p>
          </div>

          {/* Right: Email Button */}
          <a
            href="mailto:hello@mindstream.com"
            className="inline-flex items-center justify-center h-[56px] px-[24px] bg-white text-[#1E1E1E] font-medium text-[16px] rounded-tl-[24px] rounded-br-[24px] hover:opacity-90 transition-opacity"
          >
            hello@mindstream.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
