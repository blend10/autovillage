import React from "react";

function UberUnsComp() {
  return (
    <div className="container mx-auto flex flex-col mb-12 lg:mb-[100px] ">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0 mb-12 lg:mb-0">
        <div className="w-full lg:w-[50%]">
          <img src="rs7.png" alt="" className="w-full" />
        </div>
        <div className="text-center lg:text-left px-4 lg:px-0">
          <h1 className="text-[#BFA37C] text-xl lg:text-base">Über Uns</h1>
          <p className="text-[#575757] mt-6 lg:mt-[30px] text-base lg:text-[18px] leading-relaxed">
            Bei AutoVillage bieten wir hochwertige Fahrzeuge und{" "}
            <br className="hidden lg:block" />
            erstklassigen Service, um Ihr Fahrerlebnis zu verbessern. Mit{" "}
            <br className="hidden lg:block" />
            persönlicher Betreuung und einem sorgfältig ausgewählten{" "}
            <br className="hidden lg:block" />
            Sortiment schaffen wir Vertrauen und machen jede Fahrt{" "}
            <br className="hidden lg:block" />
            unvergesslich.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-6 lg:gap-0">
        <div className="w-full lg:w-[50%]">
          <img src="audi.png" alt="" className="w-full" />
        </div>
        <div className="text-center lg:text-left px-4 lg:px-0">
          <h1 className="text-2xl lg:text-[32px]">Vision & Mission</h1>
          <p className="text-[#575757] mt-4 lg:mt-[24px] text-base lg:text-[18px] leading-relaxed">
            Bei AutoVillage ist es unsere Mission, aussergewöhnliche{" "}
            <br className="hidden lg:block" />
            Fahrzeuge und erstklassigen Service anzubieten, um das{" "}
            <br className="hidden lg:block" />
            Fahrerlebnis zu verbessern.
          </p>
          <div className="flex justify-center lg:justify-start">
            <img src="/test.svg" alt="" className="mt-6 lg:mt-[32px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UberUnsComp;
