import React, { useState, useEffect } from "react";

function Models() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const cars = [
    { src: "/car1.svg", alt: "Luxusauto Model 1" },
    { src: "/car22.svg", alt: "Luxusauto Model 2" },
    { src: "/car3.svg", alt: "Luxusauto Model 3" },
    { src: "/car22.svg", alt: "Luxusauto Model 4" },
  ];

  // Desktop shows 2 cars, mobile shows 1
  const [slidesToShow, setSlidesToShow] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1); // Show 1 slide on mobile
      } else {
        setSlidesToShow(2); // Show 2 slides on desktop (unchanged)
      }
    };

    handleResize(); // Set initial value
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const slideWidthPercent = 100 / slidesToShow;
  const translateXPercent = currentSlide * slideWidthPercent;

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev >= cars.length - slidesToShow ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev <= 0 ? cars.length - slidesToShow : prev - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="mx-auto container mt-[60px] sm:mt-[100px] mb-20 ">
      <div className="mb-8">
        <h1 className="text-[#BFA37C] text-sm sm:text-base px-3 sm:px-3">
          Our Models
        </h1>
        <p className="text-[#0C1315] text-[24px] sm:text-[32px] mt-[16px] sm:mt-[24px] leading-tight px-3 sm:px-3">
          Entdecken Sie unsere Galerie exklusiver{" "}
          <br className="hidden sm:block" /> Luxusautos
        </p>
      </div>

      <div className="relative overflow-hidden">
        {/* Slider Container */}
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${translateXPercent}%)` }}
        >
          {cars.map((car, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-1 sm:px-2"
              style={{ width: `${slideWidthPercent}%` }}
            >
              <img
                src={car.src}
                alt={car.alt}
                className="w-[97%] h-auto object-contain mx-auto"
              />
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-2 sm:left-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 sm:p-3 rounded-full hover:bg-opacity-75 transition-all text-lg sm:text-xl"
        >
          &#8592;
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-2 sm:right-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 sm:p-3 rounded-full hover:bg-opacity-75 transition-all text-lg sm:text-xl"
        >
          &#8594;
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center items-center mt-8 sm:mt-10">
        <div className="flex flex-row items-center gap-3 sm:gap-5">
          {Array.from(
            { length: cars.length - slidesToShow + 1 },
            (_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full transition-all ${
                  currentSlide === index ? "bg-[#BFA37C]" : "bg-gray-400"
                }`}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default Models;
