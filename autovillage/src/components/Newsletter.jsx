import React from "react";

function Newsletter() {
  return (
    <div className="bg-[#1E1E1E] w-full py-16 px-5 sm:px-0">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0">
        <div className="flex flex-col items-start justify-between gap-[20px] text-white lg:w-1/2">
          <h1 className="text-2xl lg:text-[32px]">Newsletter Abonnieren</h1>
          <p className="text-base lg:text-[18px] text-gray-300 leading-relaxed">
            Exklusive Einblicke – nur für Sie <br className="hidden lg:block" />
            Als Abonnent erhalten Sie zuerst Zugriff auf neue{" "}
            <br className="hidden lg:block" />
            Luxusfahrzeuge, Einladungen zu Events und besondere{" "}
            <br className="hidden lg:block" />
            Angebote. Kostenlos und unverbindlich.
          </p>
        </div>

        <div className="w-full lg:w-auto">
          <form className="flex flex-col lg:flex-row gap-2 bg-white p-2 rounded-sm">
            <input
              type="email"
              placeholder="Ihre E-Mail-Adresse"
              className="flex-1 px-4 lg:px-8 py-3 rounded-lg bg-white text-[#BFA37C] placeholder-[#575757] focus:outline-none focus:border-[#BFA37C] focus:ring-1 focus:ring-[#BFA37C] transition-colors"
              required
            />

            <button
              type="submit"
              className="bg-[#BFA37C] hover:bg-[#A68B5B] gap-4 lg:gap-10 text-white py-3 px-6 lg:py-4 lg:px-20 rounded-sm transition-colors duration-200 flex items-center justify-center"
            >
              <img src="/mail.svg" alt="" className="h-4" />
              <h1>ABONNIEREN</h1>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Newsletter;
