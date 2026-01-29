import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  blogFeaturedImg,
  blogArticleInlineImg,
  blogPaginationNextImg,
} from "@/assets/images";

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

const BlogPostPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-page">
      <div className="mx-auto max-w-content">
        {/* ---------------------------------------------------------------- */}
        {/*  Navbar                                                          */}
        {/* ---------------------------------------------------------------- */}
        <Navbar />

        {/* ---------------------------------------------------------------- */}
        {/*  Hero Image                                                      */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] pt-[32px] md:pt-[48px]">
          <div className="rounded-[16px] overflow-hidden">
            <img
              src={blogFeaturedImg}
              alt="The psychology behind great product design: what actually hooks users?"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  Article Header                                                  */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] pt-[32px] md:pt-[48px]">
          <div className="max-w-[800px] mx-auto">
            <span className="text-text-secondary text-[14px] leading-normal mb-[16px] block">
              10 July, 2025
            </span>
            <h1 className="text-dark text-[32px] md:text-[60px] font-semibold leading-tight">
              The psychology behind great product design: what actually hooks
              users?
            </h1>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  Article Body                                                    */}
        {/* ---------------------------------------------------------------- */}
        <section className="pt-[32px] md:pt-[48px] pb-[40px] md:pb-[64px]">
          <div className="max-w-[800px] mx-auto px-[16px] md:px-0">
            {/* Opening paragraph */}
            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px]">
              User experience isn&apos;t just about making things pretty &mdash;
              it&apos;s about making them feel right. In this piece, we break
              down the core psychological principles behind product design that
              keeps users coming back. From first impressions to long-term
              retention, every interaction is an opportunity to build trust,
              create delight, and drive meaningful engagement.
            </p>

            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px]">
              Great design doesn&apos;t happen by accident. It&apos;s the result
              of deeply understanding how people think, what motivates them, and
              how they navigate digital spaces. The best products feel
              effortless, but behind that ease is a carefully orchestrated
              system of cognitive triggers, emotional cues, and behavioral
              nudges.
            </p>

            {/* Section: The Hook Model */}
            <h2 className="text-dark text-[24px] md:text-[32px] font-semibold mb-[16px] mt-[16px]">
              The Hook Model
            </h2>

            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px]">
              Engagement loops are at the heart of every product that becomes
              part of a user&apos;s daily routine. The Hook Model, popularized
              by Nir Eyal, outlines a four-step cycle: trigger, action, variable
              reward, and investment. Each step is designed to pull users back
              into the product, creating habits that stick. The trigger can be
              external (a notification) or internal (a feeling of boredom). The
              action is the simplest behavior in anticipation of a reward. The
              variable reward satisfies the user&apos;s need while leaving them
              wanting more. And the investment &mdash; like adding data,
              followers, or content &mdash; increases the likelihood of
              returning.
            </p>

            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px]">
              Understanding this cycle is essential for designers who want to
              build products that don&apos;t just attract users but retain them.
              It&apos;s not about manipulation &mdash; it&apos;s about aligning
              your product&apos;s value with user behavior in a way that feels
              natural and rewarding.
            </p>

            {/* Section: Why Simplicity Beats Complexity */}
            <h2 className="text-dark text-[24px] md:text-[32px] font-semibold mb-[16px] mt-[16px]">
              Why Simplicity Beats Complexity
            </h2>

            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px]">
              Hick&apos;s Law tells us that the more choices a person has, the
              longer it takes them to make a decision. In product design, this
              translates directly to cognitive load. Every additional button,
              menu item, or feature competes for attention and increases the
              chance of decision fatigue. The most iconic interfaces &mdash;
              think Google&apos;s search page or Apple&apos;s iOS home screen
              &mdash; succeed because they ruthlessly prioritize. They
              understand that simplicity isn&apos;t about doing less; it&apos;s
              about doing the right things and removing everything else.
            </p>

            {/* Inline Image */}
            <div className="my-[32px]">
              <img
                src={blogArticleInlineImg}
                alt="Design process visualization showing user interaction patterns"
                className="w-full rounded-[12px] object-cover"
              />
              <p className="text-text-secondary text-[14px] mt-[12px]">
                A visual breakdown of how users interact with well-designed
                product interfaces and the psychology behind each touchpoint.
              </p>
            </div>

            {/* More body text */}
            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px]">
              Simplicity also builds trust. When a user lands on a product and
              immediately understands what it does and how to use it, they feel
              confident. That confidence translates to longer sessions, higher
              conversion rates, and stronger word-of-mouth. Complexity, on the
              other hand, creates friction &mdash; and friction is the enemy of
              engagement.
            </p>

            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px]">
              The challenge for product teams is finding the balance between
              power and simplicity. Advanced features are important, but they
              should be layered progressively &mdash; revealed only when the
              user is ready. This approach, known as progressive disclosure,
              ensures that the product grows with the user rather than
              overwhelming them from day one.
            </p>

            <h2 className="text-dark text-[24px] md:text-[32px] font-semibold mb-[16px] mt-[16px]">
              Emotional Design and Lasting Impressions
            </h2>

            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed mb-[32px]">
              Don Norman&apos;s concept of emotional design introduces three
              levels of processing: visceral, behavioral, and reflective. The
              visceral level is the immediate gut reaction &mdash; does the
              product look and feel appealing? The behavioral level is about
              usability &mdash; does it work well and feel satisfying to use?
              The reflective level is the story users tell themselves and others
              about the product &mdash; does it align with their identity and
              values?
            </p>

            <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed">
              The products that hook users operate on all three levels
              simultaneously. They&apos;re beautiful, functional, and
              meaningful. When you design with psychology in mind, you&apos;re
              not just building features &mdash; you&apos;re crafting
              experiences that resonate on a deeply human level. And that&apos;s
              what separates good products from great ones.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  Pagination / Previous-Next Navigation                           */}
        {/* ---------------------------------------------------------------- */}
        <section className="px-[16px] md:px-[32px] pb-[40px] md:pb-[64px]">
          <div className="max-w-[800px] mx-auto">
            <div className="flex flex-col md:flex-row gap-[12px]">
              {/* Previous Article */}
              <Link
                to="/blog/previous-slug"
                className="flex-1 bg-white rounded-[16px] p-[16px] flex items-center gap-[16px] group hover:shadow-sm transition-shadow"
              >
                <div className="w-[80px] h-[80px] flex-shrink-0 rounded-[8px] overflow-hidden">
                  <img
                    src={blogPaginationNextImg}
                    alt="Why simplicity wins: lessons from the most iconic interfaces"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <span className="text-text-secondary text-[14px]">
                    &larr; Previous
                  </span>
                  <span className="text-dark text-[18px] font-semibold leading-snug">
                    Why simplicity wins: lessons from the most iconic interfaces
                  </span>
                </div>
              </Link>

              {/* Next Article */}
              <Link
                to="/blog/next-slug"
                className="flex-1 bg-white rounded-[16px] p-[16px] flex items-center gap-[16px] group hover:shadow-sm transition-shadow"
              >
                <div className="w-[80px] h-[80px] flex-shrink-0 rounded-[8px] overflow-hidden">
                  <img
                    src={blogPaginationNextImg}
                    alt="Beyond aesthetics: how to think like a product designer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <span className="text-text-secondary text-[14px]">
                    Next &rarr;
                  </span>
                  <span className="text-dark text-[18px] font-semibold leading-snug">
                    Beyond aesthetics: how to think like a product designer
                  </span>
                </div>
              </Link>
            </div>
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

export default BlogPostPage;
