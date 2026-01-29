import React from "react";

interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
  color: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  number,
  title,
  description,
  color,
}) => {
  return (
    <div className="w-[298px] md:w-[344px] bg-white p-[8px] rounded-[16px]">
      <div
        className="rounded-[12px] p-[24px] flex flex-col justify-between h-full"
        style={{
          background: "linear-gradient(180deg, #eff1f4 0%, #fcfcfc 100%)",
        }}
      >
        {/* Top Section */}
        <div>
          {/* Colored Dot + Number */}
          <div className="flex items-center gap-[10px] mb-[16px]">
            <span
              className="block w-[9px] h-[9px] rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-[#5A6371] text-[14px] font-medium">
              {number}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-[#1E1E1E] text-[24px] font-semibold leading-tight mb-[16px]">
            {title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-[#5A6371] text-[16px] leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;
