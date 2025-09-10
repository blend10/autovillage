import React from "react";

function Entdecken() {
  return (
    <div className="container mx-auto mt-5 sm:mt-20 md:mt-60 lg:mt-80 flex flex-col lg:flex-row items-center justify-between px-4 lg:px-0 lg:gap-5">
      {/* Image Section */}
      <div className="w-full lg:w-auto mb-8 lg:mb-0 flex justify-start">
        <img
          src="/rightPhoto.png"
          alt="Entdecken"
          className="max-w-full h-auto"
        />
      </div>

      {/* Text Content */}
      <div className="flex flex-col gap-1 w-full lg:w-1/2">
        <p className="text-[#BFA37C] text-sm sm:text-base">Einfach besonders</p>
        <h1 className="text-[28px] sm:text-[32px] text-[#0C1315] mt-3 lg:mt-3 xl:mt-3 leading-tight">
          Entdecken Sie Autovillage <br className="hidden sm:block" />
          Cars
        </h1>
        <p className="text-[#575757] text-[16px] sm:text-[18px] lg:mt-5 xl:mt-8 mt-3 leading-relaxed">
          Bei Autovillage Cars bieten wir Ihnen eine vielfältige Auswahl
          hochwertiger Fahrzeuge für jeden Lifestyle und jedes Budget. Mit über
          47 Fahrzeugen im Angebot finden Sie garantiert Ihren idealen Begleiter
          – sei es Luxus, Performance oder Alltagskomfort.
        </p>

        {/* Features List */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-4 xl:gap-8 mt-3 lg:mt-4 xl:mt-8 ">
          <div className="flex flex-row items-center justify-start gap-2">
            <img src="/goldenTik.svg" alt="Check" />
            <p className="text-[16px] sm:text-[18px]">Luxuriöser Komfort</p>
          </div>
          <div className="flex flex-row items-center justify-start gap-2">
            <img src="/goldenTik.svg" alt="Check" />
            <p className="text-[16px] sm:text-[18px]">Zuverlässiger Service</p>
          </div>
        </div>

        {/* Button */}
        <div className="mt-10 lg:mt-6 xl:mt-12">
          <a href="/ueber-uns">
            <button className="text-black bg-[#BFA37C]  hover:bg-[#A68B5B] transition-colors duration-200 px-10 sm:px-14 py-3 rounded-xl text-[18px] sm:text-[20px] w-full sm:w-auto">
              Mehr erfahren
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Entdecken;
