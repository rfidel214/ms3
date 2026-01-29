import React from "react";

interface ButtonProps {
  label: string;
  variant?: "white" | "transparent";
  showArrow?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  label,
  variant = "white",
  showArrow = false,
  fullWidth = false,
  onClick,
}) => {
  const baseClasses =
    "h-[64px] px-[20px] flex items-center gap-[40px] font-medium text-[16px] transition-opacity hover:opacity-90";

  const variantClasses =
    variant === "white"
      ? "bg-white text-[#1E1E1E] rounded-tl-[24px] rounded-br-[24px]"
      : "bg-transparent text-white border border-white/30 rounded-tl-[24px] rounded-br-[24px]";

  const widthClass = fullWidth ? "w-full justify-center" : "";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${widthClass}`}
    >
      <span>{label}</span>
      {showArrow && (
        <span className="text-[20px] leading-none" aria-hidden="true">
          &rarr;
        </span>
      )}
    </button>
  );
};

export default Button;
