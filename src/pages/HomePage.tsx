import React, { useRef } from "react";

// Components
import LogoBar from "@/components/LogoBar";
import WorkCard from "@/components/WorkCard";
import ServiceCard from "@/components/ServiceCard";
import TestimonialSection from "@/components/TestimonialSection";
import MetricCard from "@/components/MetricCard";
import BlogCard from "@/components/BlogCard";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

// Images
import {
  mindstreamLogo,
  heroGradientBg,
  georgetownCupcakeImg,
  anotherNineImg,
  retoolImg,
  crossfitImg,
  testimonialPersonImg,
  blog1Img,
  blog2Img,
  blog3Img,
  blog4Img,
  blog5Img,
} from "@/assets/images";

/* -------------------------------------------------------------------------- */
/*  Data                                                                       */
/* -------------------------------------------------------------------------- */

const heroMenuLinks = [
  { label: "work", href: "#work" },
  { label: "about", href: "#about" },
  { label: "musings", href: "#musings" },
  { label: "contact", href: "#contact" },
];

const heroSocials = [
  { label: "IG", href: "#" },
  { label: "BE", href: "#" },
  { label: "DR", href: "#" },
  { label: "X", href: "#" },
];

const workCards = [
  { image: georgetownCupcakeImg, title: "georgetown cupcake", href: "/projects/georgetown-cupcake" },
  { image: anotherNineImg, title: "another nine", href: "/projects/another-nine" },
  { image: retoolImg, title: "retool", href: "/projects/retool" },
  { image: crossfitImg, title: "crossfit", href: "/projects/crossfit" },
];

const services = [
  {
    number: "01",
    title: "meaning + messaging",
    description:
      "We define the core of your brand \u2014 from purpose and positioning to voice and messaging \u2014 so every word and touchpoint tells a clear, compelling story.",
    color: "#4bcbff",
  },
  {
    number: "02",
    title: "marketing",
    description:
      "We plan and execute marketing strategies that connect brand story to business growth \u2014 across channels, campaigns, and audience segments.",
    color: "#fd5c5c",
  },
  {
    number: "03",
    title: "motion",
    description:
      "We create motion content that brings brands to life \u2014 from brand films and social content to animated explainers and event visuals.",
    color: "#4bd760",
  },
  {
    number: "04",
    title: "media",
    description:
      "We produce photography, video, and visual content that captures attention and communicates with clarity across every platform.",
    color: "#e1a0ff",
  },
  {
    number: "05",
    title: "3D design and animation",
    description:
      "We craft immersive 3D visuals and animations that add depth and dimension to your brand experience \u2014 from product renders to full environments.",
    color: "#e28f2f",
  },
];

const blogPosts = [
  {
    image: blog1Img,
    date: "10 July, 2025",
    title: "The psychology behind great product design: what actually hooks users?",
  },
  {
    image: blog2Img,
    date: "10 July, 2025",
    title: "Why simplicity wins: lessons from the most iconic interfaces",
  },
  {
    image: blog3Img,
    date: "10 July, 2025",
    title: "Beyond aesthetics: how to think like a product designer",
  },
  {
    image: blog4Img,
    date: "10 July, 2025",
    title: "AI in product design: threat, tool, or teammate?",
  },
  {
    image: blog5Img,
    date: "10 July, 2025",
    title: "Designing for trust: how microinteractions shape confidence",
  },
];

const metrics = [
  { value: "30M+", description: "Capital raised by brands we\u2019ve worked with" },
  { value: "99%", description: "Client satisfaction rate" },
  { value: "12+", description: "Years delivering work at scale" },
];

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

const HomePage: React.FC = () => {
  const servicesScrollRef = useRef<HTMLDivElement>(null);

  const scrollServicesRight = () => {
    servicesScrollRef.current?.scrollBy({ left: 360, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-page">
      <div className="mx-auto max-w-content">
        {/* ---------------------------------------------------------------- */}
        {/*  1. Hero Header Section                                          */}
        {/* ---------------------------------------------------------------- */}
        <section className="relative w-full overflow-hidden rounded-b-[24px]">
          {/* Gradient Background Image */}
          <img
            src={heroGradientBg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col justify-between min-h-[600px] md:min-h-[1023px] p-[16px] md:p-[32px]">
            {/* Top Row: Logo + Hamburger */}
            <div className="flex items-start justify-between">
              {/* Logo */}
              <div className="flex flex-col gap-[12px] py-[48px]">
                <img
                  src={mindstreamLogo}
                  alt="mindstream"
                  className="h-[28px] md:h-[39px] w-auto"
                />
                <p className="text-[#eff1f7] text-[12px] md:text-[16px] leading-[22px] max-w-[280px]">
                  digital delivery of beautiful ideas
                </p>
              </div>

              {/* Hamburger */}
              <button
                className="flex flex-col items-end gap-[6px] p-2"
                aria-label="Open menu"
              >
                <span className="block w-[60px] h-[3px] bg-white rounded-full" />
                <span className="block w-[31px] h-[3px] bg-white rounded-full" />
              </button>
            </div>

            {/* Middle: Right-aligned tagline */}
            <div className="flex justify-end">
              <p className="text-white/70 text-[18px] md:text-[24px] font-semibold leading-snug max-w-[414px] text-right">
                Premium branding, motion, media, and digital marketing for
                brands that want work that lasts.
              </p>
            </div>

            {/* Bottom Row */}
            <div className="flex flex-col gap-[32px] md:flex-row md:items-end md:justify-between">
              {/* Bottom Left: Menu + Info */}
              <div className="flex flex-col gap-[24px]">
                {/* Menu Links */}
                <nav className="flex flex-wrap gap-[16px] md:gap-[32px]">
                  {heroMenuLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-white text-[16px] md:text-[18px] font-medium hover:opacity-80 transition-opacity"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                {/* Social Links */}
                <div className="flex gap-[20px]">
                  {heroSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="text-white/70 text-[14px] font-medium hover:text-white transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>

                {/* Info */}
                <div className="flex flex-col gap-[4px]">
                  <a
                    href="mailto:hello@mindstream.com"
                    className="text-white/70 text-[14px] hover:text-white transition-colors"
                  >
                    hello@mindstream.com
                  </a>
                  <span className="text-white/70 text-[14px]">
                    &copy; 2026 mindstream
                  </span>
                </div>
              </div>

              {/* Bottom Right: Let's Talk Button */}
              <div>
                <button className="h-[64px] px-[20px] flex items-center gap-[40px] font-medium text-[16px] bg-white/80 text-[#1E1E1E] rounded-tl-[24px] rounded-br-[24px] hover:bg-white transition-colors">
                  <span>let&apos;s talk</span>
                  <span className="text-[20px] leading-none" aria-hidden="true">
                    &rarr;
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  2. Logo Bar                                                      */}
        {/* ---------------------------------------------------------------- */}
        <LogoBar />

        {/* ---------------------------------------------------------------- */}
        {/*  3. Selected Work Section                                         */}
        {/* ---------------------------------------------------------------- */}
        <section id="work" className="px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-[32px] md:mb-[48px]">
            <h2 className="text-h1 text-dark mb-[16px]">selected work</h2>
            <p className="text-[16px] md:text-[18px] text-text-secondary max-w-[340px] leading-relaxed">
              A snapshot of recent projects across brand, motion, media, and
              digital.
            </p>
          </div>

          {/* Work Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
            {workCards.map((card) => (
              <WorkCard
                key={card.title}
                image={card.image}
                title={card.title}
                href={card.href}
              />
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  4. Services Section                                              */}
        {/* ---------------------------------------------------------------- */}
        <section className="py-[40px] md:py-[64px]">
          {/* Header Row */}
          <div className="flex flex-col gap-[16px] md:flex-row md:items-end md:justify-between px-[16px] md:px-[32px] mb-[32px] md:mb-[48px]">
            <h2 className="text-h1 text-dark">what we do</h2>
            <Button label="let's talk" showArrow />
          </div>

          {/* Horizontal Scroll Container */}
          <div className="relative">
            <div
              ref={servicesScrollRef}
              className="flex gap-[12px] overflow-x-auto scrollbar-hide pl-[16px] md:pl-[32px] pr-[64px] pb-[8px]"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {services.map((service) => (
                <div key={service.number} className="flex-shrink-0">
                  <ServiceCard
                    number={service.number}
                    title={service.title}
                    description={service.description}
                    color={service.color}
                  />
                </div>
              ))}
            </div>

            {/* Right Fade Gradient */}
            <div className="absolute right-0 top-0 bottom-0 w-[80px] bg-gradient-to-l from-page to-transparent pointer-events-none" />

            {/* Navigation Arrow */}
            <button
              onClick={scrollServicesRight}
              className="absolute right-[16px] md:right-[32px] top-1/2 -translate-y-1/2 w-[48px] h-[48px] bg-dark text-white rounded-full flex items-center justify-center hover:opacity-80 transition-opacity z-10"
              aria-label="Scroll services right"
            >
              <span className="text-[20px] leading-none">&rarr;</span>
            </button>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  5. Video Section                                                 */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
          <div className="relative bg-dark rounded-[16px] overflow-hidden aspect-[16/10] md:aspect-[1136/700]">
            {/* Dark placeholder for video */}
            <div className="absolute inset-0 bg-dark" />

            {/* Gradient overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-[16px] md:flex-row md:items-end md:justify-between p-[16px] md:p-[32px]">
              <p className="text-white text-[20px] md:text-[24px] font-semibold leading-snug max-w-[480px]">
                Telling your story that makes hearts skip a beat and minds
                remember.
              </p>
              <button className="h-[56px] px-[24px] flex items-center gap-[16px] font-medium text-[16px] bg-transparent text-white border border-white/30 rounded-tl-[24px] rounded-br-[24px] hover:bg-white/10 transition-colors whitespace-nowrap">
                <span>about us</span>
                <span className="text-[20px] leading-none" aria-hidden="true">
                  &rarr;
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  6. Testimonials Section                                          */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
          <TestimonialSection
            quote="Working with Mindstream was a game-changer for our brand. They brought clarity, precision, and care to every detail."
            name="Carl Sagan"
            role="Founder, Clonify"
            image={testimonialPersonImg}
          />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  7. Metrics / Impact Section                                      */}
        {/* ---------------------------------------------------------------- */}
        <section className="p-[16px] md:p-[32px]">
          <div className="flex flex-col md:flex-row gap-[12px]">
            {/* Left: Dark Impact Card */}
            <div className="flex-1 bg-dark rounded-[16px] p-[24px] md:p-[40px] flex flex-col justify-between min-h-[300px] md:min-h-[400px]">
              <h2 className="text-white text-h1">impact</h2>
              <p className="text-white/50 text-[16px] md:text-[18px] leading-relaxed max-w-[360px]">
                We&apos;re a creative agency built for brands that want more
                than just good design.
              </p>
            </div>

            {/* Right: Metric Cards */}
            <div className="flex-1 flex flex-col gap-[12px]">
              {metrics.map((metric) => (
                <MetricCard
                  key={metric.value}
                  value={metric.value}
                  description={metric.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  8. Blog / Creative Dispatch Section                              */}
        {/* ---------------------------------------------------------------- */}
        <section id="musings" className="px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
          <div className="flex flex-col lg:flex-row gap-[32px] lg:gap-[48px]">
            {/* Left Column: Title + CTA */}
            <div className="flex flex-col justify-between lg:w-[360px] flex-shrink-0">
              <div>
                <h2 className="text-h1 text-dark mb-[16px]">
                  creative dispatch
                </h2>
                <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed max-w-[300px] mb-[32px]">
                  Ideas, essays, and behind-the-scenes thinking from our team.
                </p>
              </div>
              <Button label="Visit Musings" showArrow />
            </div>

            {/* Right Column: Blog Cards */}
            <div className="flex-1 flex flex-col gap-[8px]">
              {blogPosts.map((post) => (
                <BlogCard
                  key={post.title}
                  image={post.image}
                  date={post.date}
                  title={post.title}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  9. CTA Section                                                   */}
        {/* ---------------------------------------------------------------- */}
        <section id="contact" className="px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
          <CTA />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  10. Footer                                                       */}
        {/* ---------------------------------------------------------------- */}
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;
