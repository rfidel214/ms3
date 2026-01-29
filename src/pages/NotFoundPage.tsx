import React from "react";
import { Link } from "react-router-dom";

// Components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Images
import { notFoundImg } from "@/assets/images";

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-page">
      <div className="mx-auto max-w-content">
        {/* ---------------------------------------------------------------- */}
        {/*  1. Navbar                                                       */}
        {/* ---------------------------------------------------------------- */}
        <Navbar />

        {/* ---------------------------------------------------------------- */}
        {/*  2. 404 Content Section                                          */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] py-[40px] md:py-[80px]">
          <div className="flex flex-col md:flex-row items-center gap-[32px] md:gap-[64px]">
            {/* Left: Text Content */}
            <div className="flex-shrink-0 md:w-[40%]">
              {/* Tag */}
              <span className="text-text-secondary text-[14px] font-medium uppercase tracking-wider mb-[16px] block">
                404
              </span>

              {/* Main Title */}
              <h1 className="text-h1 text-dark font-semibold leading-tight mb-[16px]">
                Nothing here.
              </h1>

              {/* Subtitle */}
              <p className="text-text-secondary text-[16px] md:text-[18px] max-w-[400px] mb-[32px]">
                The page you&apos;re looking for doesn&apos;t exist or has been
                moved.
              </p>

              {/* Button */}
              <Link
                to="/"
                className="inline-flex items-center gap-[12px] h-[56px] px-[24px] bg-dark text-white font-medium text-[16px] rounded-tl-[24px] rounded-br-[24px] hover:opacity-90 transition-opacity"
              >
                <span>Go back home</span>
                <span className="text-[20px] leading-none" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </div>

            {/* Right: Image */}
            <div className="flex-1 w-full">
              <div className="rounded-[16px] overflow-hidden">
                <img
                  src={notFoundImg}
                  alt="Page not found"
                  className="object-cover w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  3. Footer                                                       */}
        {/* ---------------------------------------------------------------- */}
        <Footer />
      </div>
    </div>
  );
};

export default NotFoundPage;
