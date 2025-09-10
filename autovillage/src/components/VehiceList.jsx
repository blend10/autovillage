import React, { useState, useEffect } from "react";

const VehicleList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const apiBase = "https://restaurant-hardegg.ch/nicepage/Cars.php?page=";
  const ITEMS_PER_PAGE = 12; // Fixed number of items per page

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

    const fetchVehicles = async (page) => {
      setLoading(true);
      try {
        const response = await fetch(apiBase + page);
        const data = await response.json();

        if (!data.Vehicles || data.Vehicles.length === 0) {
          // No vehicles found
          if (page === 1) {
            // If it's the first page and no data, show empty state
            setVehicles([]);
            setHasMore(false);
          } else {
            // If it's not the first page, we've reached the end
            setHasMore(false);
            // Keep the current vehicles, don't clear them
            return;
          }
        } else {
          // We have vehicles - limit to exactly 12 per page
          const limitedVehicles = data.Vehicles.slice(0, ITEMS_PER_PAGE);
          setVehicles(limitedVehicles);

          // Determine if there are more pages
          // If the API returned more than 12 items, or exactly 12 items,
          // there might be more pages
          setHasMore(data.Vehicles.length >= ITEMS_PER_PAGE);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setVehicles([]);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles(currentPage);
  }, [currentPage]);

  const changePage = (direction) => {
    const newPage = currentPage + direction;

    // Prevent going to page 0 or negative pages
    if (newPage < 1) return;

    // For going forward, check if we have more pages
    if (direction > 0 && !hasMore) return;

    setCurrentPage(newPage);
  };

  const openModal = (vehicle) => {
    setSelectedVehicle(vehicle);
    setCurrentImageIndex(0);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedVehicle(null);
    setCurrentImageIndex(0);
    document.body.style.overflow = "unset";
  };

  const nextImage = () => {
    if (selectedVehicle && selectedVehicle.Images.M) {
      setCurrentImageIndex((prev) =>
        prev === selectedVehicle.Images.M.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedVehicle && selectedVehicle.Images.M) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedVehicle.Images.M.length - 1 : prev - 1
      );
    }
  };

  const selectImage = (index) => {
    setCurrentImageIndex(index);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!selectedVehicle) return;

      if (e.key === "ArrowLeft") {
        prevImage();
      } else if (e.key === "ArrowRight") {
        nextImage();
      } else if (e.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [selectedVehicle]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vehicle Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {loading && (
            <div className="col-span-full flex justify-center items-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
              <span className="ml-3 text-lg text-gray-600">
                Loading vehicles...
              </span>
            </div>
          )}

          {!loading && vehicles.length === 0 && (
            <div className="col-span-full text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">🚗</div>
              <p className="text-xl text-gray-600">No vehicles found.</p>
            </div>
          )}

          {!loading &&
            vehicles.map((vehicle, idx) => (
              <div
                key={`${currentPage}-${idx}`}
                onClick={() => openModal(vehicle)}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={vehicle.Images.L[0]}
                    alt="Car"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Galerie anzeigen
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#BFA37C] transition-colors">
                    {vehicle.TypeNameFull}
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <span className="font-medium">Jahr:</span>
                      <span className="ml-1">{vehicle.FirstRegYear}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium">Kilometer:</span>
                      <span className="ml-1">
                        {vehicle.Km?.toLocaleString()} km
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Pagination */}
        {!loading && vehicles.length > 0 && (
          <div className="flex justify-center items-center space-x-4">
            <button
              disabled={currentPage === 1 || loading}
              onClick={() => changePage(-1)}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed hover:bg-[#BFA37C] hover:text-white transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <div className="flex items-center justify-center w-16 h-12 bg-white rounded-lg shadow-lg">
              <span className="text-lg font-semibold text-gray-700">
                {currentPage}
              </span>
            </div>

            <button
              disabled={!hasMore || loading}
              onClick={() => changePage(1)}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed hover:bg-[#BFA37C] hover:text-white transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        )}

        {/* Page Info */}
        {!loading && vehicles.length > 0 && (
          <div className="text-center mt-4 text-sm text-gray-500"></div>
        )}
      </div>

      {/* Modal - Rest of the modal code remains the same */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0 bg-opacity-75 backdrop-blur-sm"
            onClick={closeModal}
          >
            <div className="fixed inset-0 transition-opacity"></div>

            <div
              className="inline-block w-full max-w-6xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-2xl rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6  bg-black  ">
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {selectedVehicle.TypeNameFull}
                  </h2>
                  <p className="text-sm text-white mt-1">
                    {currentImageIndex + 1} of {selectedVehicle.Images.M.length}{" "}
                    Fotos
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-full hover:bg-white hover:shadow-md transition-all duration-200"
                >
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="p-6">
                {/* Main Image Container */}
                <div className="relative mb-6 bg-gray-100 rounded-xl overflow-hidden">
                  <img
                    src={selectedVehicle.Images.L[currentImageIndex]}
                    alt={`${selectedVehicle.TypeNameFull} - Image ${
                      currentImageIndex + 1
                    }`}
                    className="w-full h-96 object-contain"
                  />

                  {/* Navigation Buttons */}
                  <button
                    onClick={prevImage}
                    className="absolute left-0 sm:left-4 top-1/2 transform -translate-y-1/2  w-9 sm:w-12 h-9 sm:h-12 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full flex items-center justify-center transition-all duration-200"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>

                  <button
                    onClick={nextImage}
                    className="absolute right-0 sm:right-4 top-1/2 transform -translate-y-1/2 w-9 sm:w-12 h-9 sm:h-12 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full flex items-center justify-center transition-all duration-200"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {selectedVehicle.Images.L.length}
                  </div>
                </div>

                {/* Thumbnail Gallery */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Alle Fotos
                  </h3>
                  <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300">
                    {selectedVehicle.Images.M.map((image, index) => (
                      <img
                        key={index}
                        src={selectedVehicle.Images.S[index]}
                        alt={`Thumbnail ${index + 1}`}
                        onClick={() => selectImage(index)}
                        className={`flex-shrink-0 w-20 h-16 object-cover rounded-lg cursor-pointer transition-all duration-200 ${
                          index === currentImageIndex
                            ? "ring-4 ring-[#BFA37C] ring-opacity-75 shadow-lg"
                            : "hover:ring-2 hover:ring-[#BFA37C] hover:shadow-md"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Vehicle Details */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Vehicle Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      {
                        label: "Jahr",
                        value: selectedVehicle.FirstRegYear,
                        // icon: "📅",
                      },
                      {
                        label: "Kilometer",
                        value: `${selectedVehicle.Km?.toLocaleString()} km`,
                        // icon: "🛣️",
                      },
                      {
                        label: "Kraftstoffart",
                        value: selectedVehicle.FuelTypeText,
                        // icon: "⛽",
                      },
                      {
                        label: "Körpertyp",
                        value: selectedVehicle.BodyTypeText,
                        // icon: "🚗",
                      },
                      {
                        label: "Farbe",
                        value: selectedVehicle.BodyColorText,
                        // icon: "🎨",
                      },
                      {
                        label: "Pferdestärke",
                        value: `${selectedVehicle.Hp} PS`,
                        // icon: "⚡",
                      },
                    ].map((detail, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-3 p-3 bg-white rounded-lg"
                      >
                        <span className="text-2xl">{detail.icon}</span>
                        <div>
                          <p className="text-sm text-gray-600 font-medium">
                            {detail.label}
                          </p>
                          <p className="text-lg text-gray-900">
                            {detail.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleList;
