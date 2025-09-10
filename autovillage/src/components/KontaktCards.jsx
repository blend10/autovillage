import React from "react";

function KontaktCards() {
  return (
    <div className="container mx-auto flex flex-col lg:flex-row justify-between items-stretch gap-6 px-3 sm:px-0">
      <div className="flex flex-row items-center justify-start gap-10 p-8 border border-[#97979740] flex-1 min-h-[80px]">
        <div className="bg-[#BFA37C] p-3 rounded-sm">
          <img src="/phone.svg" alt="" className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h1 className="text-[18px] whitespace-nowrap">044 930 11 66</h1>
        </div>
      </div>

      <div className="flex flex-row items-center justify-start gap-10 p-8 border border-[#97979740] flex-1 min-h-[80px]">
        <div className="bg-[#BFA37C] p-3 rounded-sm">
          <img src="/mail.svg" alt="" className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h1 className="text-[18px] whitespace-nowrap">info@autovillage.ch</h1>
        </div>
      </div>

      <div className="flex flex-row items-center justify-start gap-10 p-8 border border-[#97979740] flex-1 min-h-[80px]">
        <div className="bg-[#BFA37C] p-3 rounded-sm">
          <img src="/point.svg" alt="" className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h1 className="text-[18px] leading-tight">
            Ettenhauserstrasse 12, <br /> 8620 Wetzikon
          </h1>
        </div>
      </div>
    </div>
  );
}

export default KontaktCards;
