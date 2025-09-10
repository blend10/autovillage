import React from "react";

function Garantie() {
  return (
    <div className="container mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between pb-[59px] pt-[80px] px-4 lg:px-0">
      <div className="w-full lg:w-1/2 mb-8 lg:mb-0">
        <h1 className="text-[28px] sm:text-[36px] lg:text-[48px] font-regular text-center lg:text-left leading-tight">
          Garantie, Finanzierung, exklusive Auswahl
        </h1>
      </div>
      <div className="w-full lg:w-1/2 lg:pl-24">
        <p className="text-[#575757] text-[16px] lg:text-[18px] leading-relaxed text-center lg:text-left">
          Wir sind ein unabhängiger Luxusautohändler, der eine kuratierte
          Auswahl exklusiver Fahrzeuge anbietet, die sorgfältig vorbereitet und
          nach höchsten Standards präsentiert werden.
        </p>
      </div>
    </div>
  );
}

export default Garantie;
