import React from "react";

function UnserTeam() {
  return (
    <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between mb-12 lg:mb-[100px] px-4">
      <div className="flex flex-col items-start justify-between gap-6 lg:gap-[32px] mb-8 lg:mb-0">
        <h1 className="text-2xl lg:text-[32px] text-center mx-auto sm:mx-0 lg:text-left">
          Unser Team freut <br className="hidden lg:block" /> sich auf Sie!
        </h1>
        <p className="text-[#575757] text-center sm:text-base lg:text-[18px] sm:text-left">
          Das team auf sie wartet etz. und das sie{" "}
          <br className="hidden lg:block" /> sich selber überzeugen sollen um
          sich <br className="hidden lg:block" />
          unseren exklusiven Kundenstamm <br className="hidden lg:block" />
          beizutreten.{" "}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-between gap-4 lg:gap-[20px] w-full lg:w-auto">
        <div className="relative w-full max-w-sm lg:max-w-none">
          <img src="/valmir.png" alt="" className="w-full h-auto" />
          <div className="bg-[#BFA37C] absolute w-full rounded-b-2xl bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-[70px] p-4 lg:p-[24px]">
            <div className="text-white flex flex-col items-center sm:items-start justify-between gap-2 lg:gap-[10px]">
              <h1 className="text-lg lg:text-[19px]">Valmir Emini</h1>
              <h1 className="text-sm lg:text-base">EIGENTÜMER</h1>
            </div>
            <div className="text-white flex flex-col items-center sm:items-start justify-between gap-2 lg:gap-[10px] text-sm lg:text-[14px] font-light">
              <h1 className="hover:text-black">
                <a href="mailto:info@autovillage.ch">info@autovillage.ch</a>
              </h1>
              <h1 className="hover:text-black">
                <a href="tel:+41449301166">+41 44 930 11 66</a>
              </h1>
            </div>
          </div>
        </div>

        <div className="relative w-full max-w-sm lg:max-w-none">
          <img src="/heer.png" alt="" className="w-full h-auto" />
          <div className="bg-[#BFA37C] absolute w-full rounded-b-2xl bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-[70px] p-4 lg:p-[24px]">
            <div className="text-white flex flex-col items-center sm:items-start justify-between gap-2 lg:gap-[10px]">
              <h1 className="text-lg lg:text-[19px]">Sevag Heer</h1>
              <h1 className="text-sm lg:text-base">VERKAUF</h1>
            </div>
            <div className="text-white flex flex-col items-center sm:items-start justify-between gap-2 lg:gap-[10px] text-sm lg:text-[14px] font-light">
              <h1 className="hover:text-black">
                <a href="mailto:info@autovillage.ch">info@autovillage.ch</a>
              </h1>
              <h1 className="hover:text-black">
                <a href="tel:+41449301166">+41 44 930 11 66</a>
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UnserTeam;
