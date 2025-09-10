import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to determine className based on active state
  const linkClass = ({ isActive }) =>
    isActive
      ? "font-bold text-[#BFA37C] transition-colors duration-300"
      : "hover:text-[#BFA37C] transition-colors duration-300";

  return (
    <div className="py-4 text-[18px] shadow-lg w-full sticky top-0 z-50 bg-white">
      <div className="container mx-auto px-4">
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-between">
          <div className="flex space-x-8 flex-1">
            <NavLink to="/" className={linkClass} end>
              Startseite
            </NavLink>
            <NavLink to="/fahrzeuge" className={linkClass}>
              Fahrzeuge
            </NavLink>
            <NavLink to="/ueber-uns" className={linkClass}>
              Über Uns
            </NavLink>
          </div>

          <div className="flex-shrink-0 mx-8">
            <NavLink to="/">
              <img src="/logo.svg" alt="Logo" className="h-12" />
            </NavLink>
          </div>

          <div className="flex space-x-8 flex-1 justify-end">
            <NavLink to="/kontakt" className={linkClass}>
              Kontakt
            </NavLink>
            <NavLink to="/dienstleistungen" className={linkClass}>
              Dienstleistungen
            </NavLink>
            <NavLink to="/galerie" className={linkClass}>
              Galerie
            </NavLink>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex items-center justify-between">
          <NavLink to="/">
            <img src="/logo.svg" alt="Logo" className="h-10" />
          </NavLink>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors duration-200"
          >
            <div className="w-6 h-6 flex flex-col justify-around">
              <span
                className={`w-full h-0.5 bg-black transition-all duration-300 ease-in-out transform-gpu ${
                  isMenuOpen ? "rotate-45 translate-y-2.5" : ""
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-black transition-all duration-300 ease-in-out ${
                  isMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-black transition-all duration-300 ease-in-out transform-gpu ${
                  isMenuOpen ? "-rotate-45 -translate-y-2.5" : ""
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu with Smooth Animation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-gray-200 mt-4">
            <div
              className={`flex flex-col space-y-1 pt-4 pb-4 transform transition-all duration-500 ease-out ${
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-4 opacity-0"
              }`}
            >
              {[
                { to: "/", label: "Startseite", end: true },
                { to: "/fahrzeuge", label: "Fahrzeuge" },
                { to: "/ueber-uns", label: "Über Uns" },
                { to: "/kontakt", label: "Kontakt" },
                { to: "/dienstleistungen", label: "Dienstleistungen" },
                { to: "/galerie", label: "Galerie" },
              ].map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `py-3 px-4 rounded-lg transition-all duration-300 ease-out transform hover:bg-gray-50 hover:translate-x-2 ${
                      isActive
                        ? "font-bold text-[#BFA37C] bg-[#BFA37C]/10"
                        : "hover:text-[#BFA37C]"
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms",
                  }}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
