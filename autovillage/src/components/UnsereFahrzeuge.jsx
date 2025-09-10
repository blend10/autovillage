import React from "react";
import VehicleList2 from "./VehiceList2";

function UnsereFahrzeuge() {
  return (
    <div className="w-full">
      <div className="container mx-auto px-4 sm:px-0">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl mx-auto mb-2 sm:mx-0 sm:mb-0 ">
            Unsere Fahrzeuge
          </h1>
          <div className="w-full sm:w-auto">
            <a href="/Fahrzeuge">
              <button className="text-white bg-[#BFA37C] hover:bg-[#A68B5B] focus:ring-4 focus:ring-[#BFA37C] focus:ring-opacity-50 transition-all duration-200 px-6 sm:px-8 lg:px-10 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-base sm:text-lg lg:text-xl font-medium w-full sm:w-auto shadow-sm hover:shadow-md">
                Alle Autos
              </button>
            </a>
          </div>
        </div>
      </div>
      <VehicleList2 />
    </div>
  );
}

export default UnsereFahrzeuge;
