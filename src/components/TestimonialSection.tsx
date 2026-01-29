import React from "react";
import { testimonialPersonImg } from "@/assets/images";

interface TestimonialSectionProps {
  quote: string;
  name: string;
  role: string;
  image: string;
}

const TestimonialSection: React.FC<TestimonialSectionProps> = ({
  quote,
  name,
  role,
  image,
}) => {
  return (
    <div className="bg-white p-[8px] rounded-[16px]">
      <div className="flex flex-col md:flex-row gap-[16px] md:gap-[32px]">
        {/* Image Side */}
        <div className="relative flex-shrink-0 w-full md:w-[400px] aspect-[4/5] md:aspect-auto md:h-auto rounded-[12px] overflow-hidden">
          <img
            src={image || testimonialPersonImg}
            alt={name}
            className="w-full h-full object-cover"
          />

          {/* Name/Role Pill */}
          <div className="absolute bottom-[16px] left-[16px] bg-white/80 backdrop-blur-[10px] rounded-full px-[16px] py-[8px]">
            <span className="text-[#1E1E1E] text-[14px] font-medium">
              {name}
            </span>
            <span className="text-[#5A6371] text-[14px] ml-[8px]">{role}</span>
          </div>
        </div>

        {/* Quote Side */}
        <div className="flex flex-col justify-center py-[16px] md:py-[32px] pr-[16px] md:pr-[32px]">
          {/* Hanging Quote Mark */}
          <span
            className="text-[#D0D8E5] text-[80px] leading-none font-serif -mb-[24px] select-none"
            aria-hidden="true"
          >
            &ldquo;
          </span>

          {/* Quote Text */}
          <blockquote className="text-[#1E1E1E] text-[24px] md:text-[32px] font-semibold leading-snug">
            {quote}
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;
