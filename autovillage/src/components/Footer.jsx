import React from "react";

function Footer() {
  return (
    <div className="bg-black w-full">
      <div className="container mx-auto flex flex-col lg:flex-row items-start justify-between pt-[50px] lg:pt-[71px] pb-[50px] lg:pb-[102px] px-4 lg:px-0 gap-10 lg:gap-0">
        {/* Logo & Social Section */}
        <div className="flex flex-col sm:mx-0 mx-auto">
          <a href="/">
            <img src="/logo2.svg" alt="Logo" className="max-w-[180px]" />
          </a>
          <p className="text-[#F2F2F2] mt-8 lg:mt-[32px] text-center sm:text-start">
            Garantie, Finanzierung, <br />
            exklusive Auswahl
          </p>
          <div className="flex flex-row gap-6 lg:gap-[24px] items-center justify-center sm:justify-start mt-6 lg:mt-[25px]">
            <a
              href="https://www.instagram.com/autovillage.ch/"
              className="group relative p-0.5 rounded-xl border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src="/insta.svg"
                alt="Instagram"
                className="transition-all duration-300 group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            <a
              href="https://www.facebook.com/autovillage.ch"
              className="group relative p-0.5 rounded-xl  border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src="/facebook.svg"
                alt="Facebook"
                className="transition-all duration-300 group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 rounded-xl bg-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-white w-full lg:w-auto">
          <h1 className="text-[#F2F2F2] font-bold mb-8 lg:mb-[35px] text-center sm:text-start">
            Besuchen Sie Uns
          </h1>
          <div className="flex flex-col sm:items-start items-center justify-between gap-5">
            <div className="flex flex-row sm:items-start items-center justify-start gap-5">
              <img src="/point.svg" alt="Location" />
              <a href="https://www.google.com/maps/place/AUTOVILLAGE+AG/@47.3268884,8.7991801,695m/data=!3m1!1e3!4m15!1m8!3m7!1s0x479abbc1fc958073:0x1ecb00f1613a5db7!2sEttenhauserstrasse+12,+8620+Wetzikon,+Switzerland!3b1!8m2!3d47.3268848!4d8.8017604!16s%2Fg%2F11swzwmfzc!3m5!1s0x479abbb8babfcf51:0xc3ddc9206ef4284c!8m2!3d47.3269027!4d8.8030257!16s%2Fg%2F11jmyztyty?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D">
                <h1 className="text-base hover:text-[#BFA37C]">
                  Ettenhauserstrasse 12, 8620 <br /> Wetzikon
                </h1>
              </a>
            </div>
            <div className="flex flex-row items-center justify-start gap-5">
              <img src="/phone.svg" alt="Phone" />
              <a href="tel:+41 55 654 16 10">
                <h1 className="text-base hover:text-[#BFA37C]">
                  +41 55 654 16 10
                </h1>
              </a>
            </div>
            <div className="flex flex-row items-center justify-start gap-5">
              <img src="/mail.svg" alt="Email" />
              <a
                href="mailto:info@autovilage.ch"
                className="text-base hover:text-[#BFA37C] "
              >
                info@autovilage.ch
              </a>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <div className="w-full lg:w-auto">
          <h1 className="text-[#F2F2F2] font-bold mb-6 text-center sm:text-start lg:mb-0">
            Menü
          </h1>
          <div className="text-[14px] text-[#F2F2F2] mt-6 lg:mt-[32px]">
            <a href="/ueber-uns">
              <p className="mb-4 lg:mb-[16px] hover:text-[#BFA37C] text-center sm:text-start">
                Über uns
              </p>
            </a>
            <a href="/galerie">
              <p className="hover:text-[#BFA37C] text-center sm:text-start">
                Galerie
              </p>
            </a>
          </div>
        </div>

        {/* Information Section */}
        <div className="w-full lg:w-auto">
          <h1 className="text-[#F2F2F2] font-bold mb-6 lg:mb-0 text-center sm:text-start">
            Informationen
          </h1>
          <div className="text-[14px] text-[#F2F2F2] mt-6 lg:mt-[32px]">
            <p className="mb-4 lg:mb-[16px] text-center sm:text-start">
              Hilfezentrum
            </p>
            <p className="mb-4 lg:mb-[16px] text-center sm:text-start">
              Zahlungsmethoden
            </p>
            <p className="mb-4 lg:mb-[16px] text-center sm:text-start">
              Rückgabe & Erstattung
            </p>
            <p className="text-center sm:text-start">Datenschutzrichtlinie</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-[#BFA37C] h-[1px] w-full"></div>

      {/* Copyright Section */}
      <div className="container mx-auto px-4 lg:px-0">
        <h1 className="text-[#F2F2F2] py-[45px] text-center lg:text-left text-sm lg:text-base">
          Copyright © 2024 AUTOVILLAGE. Alle Rechte vorbehalten. von: Syntech
          Solutions AG
        </h1>
      </div>
    </div>
  );
}

export default Footer;
