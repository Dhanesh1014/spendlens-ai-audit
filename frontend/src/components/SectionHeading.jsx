import React from "react";

const SectionHeading = ({
  badge,
  title,
  description,
  dark = false,
}) => {
  return (
    <div className="max-w-4xl mb-20">

      {/* Badge */}
      <div
        className={`
          inline-flex items-center gap-3 border rounded-full px-5 py-2 mb-8
          ${dark
            ? "border-gray-700 bg-[#1f2937]"
            : "border-gray-300 bg-white"}
        `}
      >
        <div className="w-2 h-2 rounded-full bg-blue-600"></div>

        <span className="tracking-[5px] uppercase text-sm">
          {badge}
        </span>
      </div>

      {/* Title */}
      <h2 className="text-5xl lg:text-7xl font-black leading-[0.95] tracking-tight">
        {title}
      </h2>

      {/* Description */}
      <p
        className={`
          mt-8 text-xl leading-relaxed max-w-3xl
          ${dark ? "text-gray-300" : "text-gray-700"}
        `}
      >
        {description}
      </p>
    </div>
  );
};

export default SectionHeading;