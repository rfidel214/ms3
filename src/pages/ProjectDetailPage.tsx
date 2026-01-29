import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import {
  georgetownCupcakeImg,
  projectDetail1Img,
  pollarImg,
  crossfitImg,
} from "@/assets/images";

interface InfoItem {
  label: string;
  value: string;
}

const projectInfo: InfoItem[] = [
  { label: "Industry", value: "AI, SAAS, Fintech" },
  { label: "Scope", value: "Branding, UI.UX" },
  { label: "Timeline", value: "9 Weeks" },
  { label: "Live site", value: "Preview" },
];

const ProjectDetailPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-page">
      {/* Navbar */}
      <Navbar />

      {/* Project Header */}
      <section className="pt-[80px] px-[16px] md:px-[32px]">
        <div className="flex flex-col md:flex-row md:justify-between gap-[40px]">
          {/* Left: Title + Description */}
          <div>
            <h1 className="text-h1 text-dark">Georgetown Cupcake</h1>
            <p className="mt-[20px] text-[16px] leading-relaxed text-text-secondary max-w-[410px]">
              Bliss approached us with a clear goal: grow their market share by
              20% in just six months. They weren&apos;t after trends or throwaway
              ideas &mdash; they wanted a brand presence that felt fresh and built
              to last.
            </p>
          </div>

          {/* Right: Info Bar */}
          <div className="flex flex-wrap md:flex-nowrap items-start gap-[24px]">
            {projectInfo.map((item, index) => (
              <React.Fragment key={item.label}>
                {index > 0 && (
                  <div className="hidden md:block w-[1px] h-[48px] bg-border" />
                )}
                <div className="flex flex-col gap-[4px]">
                  <span className="text-[12px] font-medium text-text-secondary uppercase tracking-wide">
                    {item.label}
                  </span>
                  {item.label === "Live site" ? (
                    <a
                      href="#"
                      className="text-[14px] font-medium text-dark underline hover:opacity-80 transition-opacity"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-[14px] font-medium text-dark">
                      {item.value}
                    </span>
                  )}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="px-[16px] md:px-[32px] mt-[48px]">
        <div className="bg-white p-[8px] rounded-[16px]">
          <img
            src={georgetownCupcakeImg}
            alt="Georgetown Cupcake project hero"
            className="w-full rounded-[12px] object-cover"
          />
        </div>
      </section>

      {/* Text Content */}
      <section className="px-[16px] md:px-[32px] mt-[64px] max-w-[720px]">
        <h2 className="text-h4 text-dark">Global Brand Transformation</h2>
        <p className="mt-[20px] text-[16px] leading-relaxed text-text-secondary">
          We created a complete brand identity that captures the essence of modern
          artisanal craft while staying rooted in timeless design principles.
          Every detail &mdash; from the wordmark to the packaging system &mdash;
          was meticulously crafted to communicate quality, warmth, and a distinct
          point of view. The result is a visual language that stands apart in a
          crowded market and gives the brand room to grow into new categories and
          channels without losing what makes it special.
        </p>
      </section>

      {/* Image Gallery */}
      <section className="px-[16px] md:px-[32px] mt-[48px] flex flex-col gap-[12px]">
        <div className="bg-white p-[8px] rounded-[16px]">
          <img
            src={projectDetail1Img}
            alt="Georgetown Cupcake project detail 1"
            className="w-full rounded-[12px] object-cover"
          />
        </div>
        <div className="bg-white p-[8px] rounded-[16px]">
          <img
            src={georgetownCupcakeImg}
            alt="Georgetown Cupcake project detail 2"
            className="w-full rounded-[12px] object-cover"
          />
        </div>
        <div className="bg-white p-[8px] rounded-[16px]">
          <img
            src={projectDetail1Img}
            alt="Georgetown Cupcake project detail 3"
            className="w-full rounded-[12px] object-cover"
          />
        </div>
      </section>

      {/* More Projects */}
      <section className="px-[16px] md:px-[32px] mt-[80px]">
        <h2 className="text-h2 text-dark mb-[32px]">More projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
          {/* Previous Project */}
          <Link
            to="/projects/pollar"
            className="block bg-white p-[8px] rounded-[16px] group"
          >
            <div className="relative overflow-hidden rounded-[12px]">
              <img
                src={pollarImg}
                alt="Pollar project"
                className="w-full aspect-[562/548] object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-[12px] py-[16px]">
              <span className="text-text-secondary text-[14px] font-medium">
                &larr; Previous
              </span>
              <span className="text-dark text-[18px] font-semibold">
                Pollar&reg;
              </span>
            </div>
          </Link>

          {/* Next Project */}
          <Link
            to="/projects/crossfit"
            className="block bg-white p-[8px] rounded-[16px] group"
          >
            <div className="relative overflow-hidden rounded-[12px]">
              <img
                src={crossfitImg}
                alt="Lunar project"
                className="w-full aspect-[562/548] object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-[12px] py-[16px]">
              <span className="text-dark text-[18px] font-semibold">
                Lunar
              </span>
              <span className="text-text-secondary text-[14px] font-medium">
                Next &rarr;
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-[16px] md:px-[32px] mt-[80px]">
        <CTA />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProjectDetailPage;
