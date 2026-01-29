import React from "react";

// Components
import Navbar from "@/components/Navbar";
import MetricCard from "@/components/MetricCard";
import Button from "@/components/Button";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

// Images
import { aboutHeroImg, aboutSectionImg } from "@/assets/images";

/* -------------------------------------------------------------------------- */
/*  Data                                                                       */
/* -------------------------------------------------------------------------- */

const metrics = [
  { value: "3m+", description: "Capital raised by the brands we've helped build" },
  { value: "289", description: "Brands launched across industries" },
  { value: "56", description: "Awards and recognitions for creative work" },
  { value: "97%", description: "Client satisfaction rate year over year" },
];

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-page">
      <div className="mx-auto max-w-content">
        {/* ---------------------------------------------------------------- */}
        {/*  1. Navbar                                                       */}
        {/* ---------------------------------------------------------------- */}
        <Navbar />

        {/* ---------------------------------------------------------------- */}
        {/*  2. Hero Section                                                 */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] pt-[64px] md:pt-[80px] pb-[40px] md:pb-[64px]">
          <div className="flex flex-col items-center text-center">
            {/* Tag */}
            <span className="text-text-secondary text-[14px] font-medium uppercase tracking-wider mb-[16px]">
              about us
            </span>

            {/* Main Title */}
            <h1 className="text-h1 text-dark max-w-[800px] mb-[16px]">
              a creative studio for brands in motion
            </h1>

            {/* Subtitle */}
            <p className="text-text-secondary text-[18px] leading-relaxed max-w-[520px]">
              We combine strategy, story, and craft to help brands move people.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  3. About Hero Image                                             */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px]">
          <div className="rounded-[16px] overflow-hidden">
            <img
              src={aboutHeroImg}
              alt="Mindstream creative studio team at work"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  4. Metrics Row                                                  */}
        {/* ---------------------------------------------------------------- */}
        <section className="p-[16px] md:p-[32px]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[12px]">
            {metrics.map((metric) => (
              <MetricCard
                key={metric.value}
                value={metric.value}
                description={metric.description}
              />
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  5. Creative Excellence Section                                  */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
          <div className="flex flex-col md:flex-row gap-[24px] md:gap-[32px]">
            {/* Left: Text Content */}
            <div className="flex-1 flex flex-col justify-center order-2 md:order-1">
              {/* Tag */}
              <span className="text-text-secondary text-[14px] font-medium uppercase tracking-wider mb-[16px]">
                creative excellence
              </span>

              {/* Title */}
              <h2 className="text-[32px] md:text-[48px] font-semibold text-dark leading-tight mb-[16px]">
                Built to make you stand out
              </h2>

              {/* Body */}
              <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px] max-w-[480px]">
                We&apos;re not just another agency. We&apos;re a team of
                strategists, designers, filmmakers, and developers who care
                deeply about craft. Every project we take on is a chance to push
                further &mdash; to tell a story that moves people, to build
                something that lasts.
              </p>

              {/* Button */}
              <div>
                <Button label="let's talk" showArrow />
              </div>
            </div>

            {/* Right: Image */}
            <div className="flex-1 order-1 md:order-2">
              <div className="rounded-[16px] overflow-hidden">
                <img
                  src={aboutSectionImg}
                  alt="Creative excellence — our team collaborating on a project"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  6. CTA Section                                                  */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] py-[40px] md:py-[64px]">
          <CTA />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  7. Footer                                                       */}
        {/* ---------------------------------------------------------------- */}
        <Footer />
      </div>
    </div>
  );
};

export default AboutPage;
