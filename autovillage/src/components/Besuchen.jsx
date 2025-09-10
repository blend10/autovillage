import React, { useState, useEffect } from "react";

function Besuchen() {
  const [jumping, setJumping] = useState(false);

  useEffect(() => {
    // Trigger jump every 3 seconds
    const interval = setInterval(() => {
      setJumping(true);
      setTimeout(() => setJumping(false), 600); // jump duration
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mx-auto p-3 sm:p-0">
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between py-[60px] lg:py-[100px] gap-8">
        <div className="flex flex-col items-center md:items-start w-full lg:w-2/3 gap-6">
          <h1 className="text-[#0C1315] text-[28px] sm:text-[32px] leading-tight text-center md:text-start">
            Besuchen Sie uns, <br />
            erleben Sie Luxus live
          </h1>
          <p className="text-[16px] sm:text-[18px] lg:text-[20px] text-[#575757] leading-relaxed text-center md:text-start">
            Entdecken Sie die exklusivsten Supersportwagen der Welt in unserem
            Showroom. Mit erstklassiger Beratung und Service wird die Suche nach
            Ihrem Traumauto zu einem unvergesslichen Erlebnis.
          </p>
        </div>
        <div className="w-full lg:w-auto flex justify-center lg:justify-end">
          <a href="/galerie" className="inline-block">
            <img
              src="/mehr.svg"
              alt="Mehr erfahren"
              className={`max-w-full h-auto transform transition-all duration-500 ease-out hover:scale-110 ${
                jumping ? "animate-bounce -translate-y-2" : "translate-y-0"
              }`}
            />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Besuchen;
