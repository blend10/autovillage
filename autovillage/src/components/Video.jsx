import React from "react";

function Video() {
  return (
    <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] container mx-auto">
      {/* Video Element */}
      <video
        src="/video.mp4"
        autoPlay
        muted
        loop
        className="w-full h-full object-cover  sm:rounded-xl "
      ></video>

      {/* Black Overlay with Centered Text */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center sm:rounded-xl ">
        <p className="font-semibold text-white text-center text-xl sm:text-2xl lg:text-3xl px-4 leading-relaxed">
          Herzliche Ratschläge. Fahrzeuge <br /> mit Stil.
        </p>
      </div>
    </div>
  );
}

export default Video;
