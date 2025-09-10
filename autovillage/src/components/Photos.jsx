import React from "react";

function Photos() {
  return (
    <div className="relative container mx-auto px-4 min-h-[240px] sm:min-h-[400px] ">
      {/* Left Image */}
      <div className="absolute top-8 sm:top-26 md:top-40 lg:top-20 left-0 ">
        <img
          src="/leftImage.png"
          alt="Left decoration"
          className="hidden sm:block sm:w-[250px] md:w-[300px] lg:w-[400px] xl:w-auto"
        />
      </div>

      {/* Right Image */}
      <div className="absolute sm:top-5 lg:top-0 right-15 sm:right-0 p-3 sm:p-0 ">
        <img
          src="/rightImage.png"
          alt="Right decoration"
          className="hidden sm:block w-[400px] rounded-[30px] sm:rounded-none sm:w-[500px] md:w-[600px] lg:w-[700px] xl:w-auto xl:w"
        />
      </div>
      <div className="block sm:hidden">
        <img src="/rightImage.png" alt="" />
      </div>
    </div>
  );
}

export default Photos;
