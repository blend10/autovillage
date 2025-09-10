import React from "react";
//kodi ma palidhje qe e kom shkru
function DasTeam() {
  return (
    <div className="w-full bg-[#F7F5F2]   py-10 md:py-10 ">
      <div className="mx-auto container">
        <div>
          <h1 className="text-[32px] w-full text-center mb-[50px] pt-5">
            Das Team
          </h1>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-center gap-4 lg:gap-[20px] w-full lg:w-auto  mb-[92px]">
          <div className="relative w-full max-w-sm">
            <img src="/valmir.png" alt="" className="w-fit h-auto" />
            <div className="bg-[#BFA37C] absolute w-full rounded-b-2xl bottom-[-70px] left-1/2 transform -translate-x-1/2 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-[70px] p-4 lg:p-[24px]">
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

          <div className="relative w-full max-w-sm mt-40 sm:mt-0">
            <img src="/heer.png" alt="" className="w-fit h-auto" />
            <div className="bg-[#BFA37C] absolute w-full rounded-b-2xl bottom-[-70px] left-1/2 transform -translate-x-1/2 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-[70px] p-4 lg:p-[24px]">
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
    </div>
  );
}

export default DasTeam;
