import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import WorkCard from "@/components/WorkCard";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import {
  georgetownCupcakeImg,
  anotherNineImg,
  retoolImg,
  crossfitImg,
  clonifyImg,
  yalloImg,
} from "@/assets/images";

interface ProjectEntry {
  title: string;
  image: string;
  slug: string;
}

const projects: ProjectEntry[] = [
  { title: "georgetown cupcake", image: georgetownCupcakeImg, slug: "georgetown-cupcake" },
  { title: "another nine", image: anotherNineImg, slug: "another-nine" },
  { title: "retool", image: retoolImg, slug: "retool" },
  { title: "crossfit", image: crossfitImg, slug: "crossfit" },
  { title: "Clonify\u00AE", image: clonifyImg, slug: "clonify" },
  { title: "Yallo!", image: yalloImg, slug: "yallo" },
];

const ProjectsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-page">
      {/* Navbar */}
      <Navbar />

      {/* Header Section */}
      <section className="pt-[64px] px-[16px] md:px-[32px]">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-[32px]">
          {/* Left: Title + Subtitle */}
          <div>
            <h1 className="text-h1 text-dark">selected work</h1>
            <p className="mt-[16px] text-[18px] leading-relaxed text-text-secondary max-w-[340px]">
              Every color, word, and pixel comes from a clear strategy built to
              help you grow.
            </p>
          </div>

          {/* Right: Get in touch button (desktop) */}
          <div className="hidden md:flex items-start pt-[8px]">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center h-[56px] px-[24px] bg-white text-dark font-medium text-[16px] rounded-tl-[24px] rounded-br-[24px] hover:opacity-90 transition-opacity"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* Work Cards Grid */}
      <section className="px-[16px] md:px-[32px] mt-[48px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
          {projects.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="block">
              <WorkCard
                image={project.image}
                title={project.title}
                href={`/projects/${project.slug}`}
              />
            </Link>
          ))}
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

export default ProjectsPage;
