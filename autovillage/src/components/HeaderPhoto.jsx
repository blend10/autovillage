import React from "react";

function HeaderPhoto({ src, text }) {
  return (
    <div className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[600px] relative">
      {/* Background image */}
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover filter grayscale brightness-70"
      />

      {/* Overlay content */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-3 sm:gap-5 text-white font-semibold uppercase text-center px-4">
        <h1 className="text-[22px] sm:text-[28px] md:text-[30px] lg:text-[32px] leading-tight">
          {text}
        </h1>
      </div>
    </div>
  );
}

export default HeaderPhoto;
