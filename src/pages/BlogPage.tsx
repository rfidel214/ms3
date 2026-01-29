import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import {
  blogFeaturedImg,
  blog1Img,
  blog2Img,
  blog3Img,
  blog4Img,
  blog5Img,
  blogCard6Img,
} from "@/assets/images";

/* -------------------------------------------------------------------------- */
/*  Data                                                                       */
/* -------------------------------------------------------------------------- */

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
  {
    image: blogCard6Img,
    date: "10 July, 2025",
    title: "Building products people love: the art of meaningful design",
  },
];

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

const BlogPage: React.FC = () => {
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
        <section className="px-[16px] md:px-[32px] pt-[48px] md:pt-[80px] pb-[32px] md:pb-[48px]">
          <div className="flex flex-col items-center text-center">
            <span className="text-text-secondary text-[14px] font-medium uppercase tracking-wider mb-[16px]">
              mindstream musings
            </span>
            <h1 className="text-h1 text-dark max-w-[800px]">
              Daily doses of news, tips and inspiration
            </h1>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  Featured Blog Post                                              */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] pb-[32px] md:pb-[48px]">
          <div className="bg-white rounded-[16px] p-[8px]">
            {/* Featured Image */}
            <div className="w-full overflow-hidden rounded-[12px]">
              <img
                src={blogFeaturedImg}
                alt="The psychology behind great product design: what actually hooks users?"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>

            {/* Featured Content */}
            <div className="px-[8px] md:px-[16px] py-[16px] md:py-[24px]">
              <span className="text-text-secondary text-[14px] leading-normal">
                10 July, 2025
              </span>
              <h2 className="text-dark text-[24px] md:text-[32px] font-semibold leading-snug mt-[8px]">
                The psychology behind great product design: what actually hooks users?
              </h2>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  Blog Posts Grid                                                 */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] pb-[40px] md:pb-[64px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
            {blogPosts.map((post) => (
              <BlogCard
                key={post.title}
                image={post.image}
                date={post.date}
                title={post.title}
              />
            ))}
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

export default BlogPage;
