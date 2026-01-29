import React from "react";

interface MetricCardProps {
  value: string;
  description: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ value, description }) => {
  return (
    <div className="bg-white p-[8px] rounded-[16px]">
      <div className="bg-[#eff1f7] p-[24px] rounded-[12px]">
        {/* Value */}
        <p className="text-[#1E1E1E] text-[48px] font-semibold leading-tight mb-[8px]">
          {value}
        </p>

        {/* Description */}
        <p className="text-[#5A6371] text-[16px] leading-relaxed max-w-[200px]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default MetricCard;
