import React from "react";

interface BlogCardProps {
  image: string;
  date: string;
  title: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ image, date, title }) => {
  return (
    <div className="bg-white p-[8px] rounded-[16px] h-[181px] flex gap-[12px]">
      {/* Image */}
      <div className="flex-shrink-0 w-[168px] h-[165px] overflow-hidden rounded-[12px]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-center py-[8px] pr-[8px]">
        <span className="text-[#5A6371] text-[14px] leading-normal mb-[8px]">
          {date}
        </span>
        <h3 className="text-[#1E1E1E] text-[20px] font-semibold leading-snug line-clamp-3">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default BlogCard;
