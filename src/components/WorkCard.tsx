import React from "react";

interface WorkCardProps {
  image: string;
  title: string;
  href: string;
}

const WorkCard: React.FC<WorkCardProps> = ({ image, title, href }) => {
  return (
    <a
      href={href}
      className="block bg-white p-[8px] rounded-[16px] group"
    >
      <div className="relative aspect-[562/548] overflow-hidden rounded-[12px]">
        {/* Card Image */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Frosted Glass Button */}
        <div className="absolute bottom-[12px] left-1/2 -translate-x-1/2">
          <div className="backdrop-blur-[25px] bg-white/50 rounded-tl-[24px] rounded-br-[24px] px-[24px] py-[12px] whitespace-nowrap">
            <span className="text-[#1E1E1E] font-medium text-[14px]">
              {title}
            </span>
          </div>
        </div>
      </div>
    </a>
  );
};

export default WorkCard;
