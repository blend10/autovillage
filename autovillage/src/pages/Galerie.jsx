import React, { useEffect } from "react";

function Galerie() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const galleryImages = [
    "/car1.png",
    "/car2.png",
    "/car3.png",
    "/car4.png",
    "/car5.png",
    "/car6.png",
    "/car7.png",
    "/car8.png",
    "/car9.png",
    "/car10.png",
    "/car11.png",
    "/car12.png",
  ];

  return (
    <div className="bg-black">
      <div className="container mx-auto">
        <h1 className="text-white text-xl sm:text-2xl lg:text-[32px] mx-auto text-center py-6 sm:py-8 lg:py-10 w-full">
          Entdecken Sie unsere Flotte
        </h1>
        <div className="w-full px-4 py-4 sm:py-6 lg:py-8">
          <div className="max-w-7xl mx-auto">
            {/* Mobile Grid - Simple 1 column */}
            <div className="grid grid-cols-1 gap-3 sm:hidden">
              {galleryImages.map((img, index) => (
                <div
                  key={index}
                  className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-auto"
                >
                  <img
                    src={img}
                    alt={`Vehicle ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {/* Tablet Grid - 2 columns */}
            <div className="hidden sm:grid lg:hidden grid-cols-2 gap-3 sm:gap-4">
              {galleryImages.map((img, index) => (
                <div
                  key={index}
                  className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-40 sm:h-48"
                >
                  <img
                    src={img}
                    alt={`Vehicle ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {/* Desktop Grid - Your original layout */}
            <div className="hidden lg:grid grid-cols-4 grid-rows-6 gap-3 sm:gap-4 h-full">
              {/* Row 1 */}
              <div className="col-span-1 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[0]}
                  alt="Vehicle 1"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="col-span-2 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[1]}
                  alt="Vehicle 2"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="col-span-1 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[2]}
                  alt="Vehicle 3"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Row 2 */}
              <div className="col-span-2 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[3]}
                  alt="Vehicle 4"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="col-span-1 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[4]}
                  alt="Vehicle 5"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="col-span-1 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[5]}
                  alt="Vehicle 6"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Row 3 */}
              <div className="col-span-1 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[6]}
                  alt="Vehicle 7"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="col-span-1 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[7]}
                  alt="Vehicle 8"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="col-span-2 row-span-2 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[8]}
                  alt="Vehicle 9"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Row 4 */}
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[9]}
                  alt="Vehicle 10"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="col-span-2 row-span-1 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[10]}
                  alt="Vehicle 11"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={galleryImages[11]}
                  alt="Vehicle 12"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Galerie;
