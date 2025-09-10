import React, { useState } from "react";
import HeaderPhoto from "./HeaderPhoto";
import KontaktCards from "./KontaktCards";

function KontaktForm() {
  const [formData, setFormData] = useState({
    vorname: "",
    nachname: "",
    email: "",
    telefon: "",
    nachricht: "",
    mailingList: false,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission logic here
  };

  return (
    <div className="h-[2100px] sm:h-[1700px] md:h-[1400px] ">
      <div className="absolute w-full h-full">
        <HeaderPhoto src={"/FahrzeugePhoto.png"} />
      </div>
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-2xl border-2 border-[#BFA37C] shadow-sm  relative top-40 ">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl  text-[#0C1315] leading-tight">
            Zeit Für Einen Neuen
          </h1>
          <h2 className="text-3xl md:text-4xl  text-[#0C1315] leading-tight">
            Autoschlüssel - Jetzt Melden
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Name Fields Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vorname */}
            <div>
              <label className="block text-black font-medium mb-2">
                Vorname
              </label>
              <input
                type="text"
                name="vorname"
                placeholder="Ihr Name"
                value={formData.vorname}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-[#CACACA] rounded-lg focus:ring-2 focus:ring-[#BFA37C] focus:border-transparent outline-none transition-all duration-200 text-black placeholder-gray-700"
              />
            </div>

            {/* Nachname */}
            <div>
              <label className="block text-black font-medium mb-2">
                Nachname
              </label>
              <input
                type="text"
                name="nachname"
                placeholder="Ihr Nachname"
                value={formData.nachname}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-[#CACACA] rounded-lg focus:ring-2 focus:ring-[#BFA37C] focus:border-transparent outline-none transition-all duration-200 text-black placeholder-gray-700"
              />
            </div>
          </div>

          {/* Contact Fields Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* E-Mail */}
            <div>
              <label className="block text-black font-medium mb-2">
                E-Mail
              </label>
              <input
                type="email"
                name="email"
                placeholder="Ihre E-Mail"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-[#CACACA] rounded-lg focus:ring-2 focus:ring-[#BFA37C] focus:border-transparent outline-none transition-all duration-200 text-black placeholder-gray-700"
              />
            </div>

            {/* Telefon */}
            <div>
              <label className="block text-black font-medium mb-2">
                Telefon
              </label>
              <input
                type="tel"
                name="telefon"
                placeholder="Ihr Telefon"
                value={formData.telefon}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-[#CACACA] rounded-lg focus:ring-2 focus:ring-[#BFA37C] focus:border-transparent outline-none transition-all duration-200 text-black placeholder-gray-700"
              />
            </div>
          </div>

          {/* Message Field */}
          <div>
            <label className="block text-black font-medium mb-2">
              Nachricht
            </label>
            <textarea
              name="nachricht"
              placeholder="Ihre Nachricht"
              rows="4"
              value={formData.nachricht}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white border border-[#CACACA] rounded-lg focus:ring-2 focus:ring-[#BFA37C] focus:border-transparent outline-none transition-all duration-200 text-black placeholder-gray-700 resize-vertical"
            />
          </div>

          {/* Mailing List Consent */}
          <div className="space-y-4">
            <p className="text-[#575757] leading-relaxed">
              Treten Sie der AUTOVILLAGE AG Mailingliste bei und erhalten Sie
              Updates zu Beständen, Events und exklusiven Einblicken. Abmeldung
              jederzeit möglich. Datenschutzerklärung hier einsehen.
            </p>

            <div className="flex items-center space-x-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="mailingList"
                  checked={formData.mailingList}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-amber-600 bg-white border-gray-300 rounded focus:ring-[#BFA37C] focus:ring-2"
                />
                <span className="ml-2 text-black font-medium">Ja</span>
              </label>

              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="mailingList"
                  checked={!formData.mailingList}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      mailingList: !e.target.checked,
                    }))
                  }
                  className="w-5 h-5 text-amber-600 bg-white border-gray-300 rounded focus:ring-[#BFA37C] focus:ring-2"
                />
                <span className="ml-2 text-black font-medium">Nein</span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-start pt-4">
            <button
              type="submit"
              className="px-18 py-3 bg-[#BFA37C] hover:bg-[#A68B5B] text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg focus:ring-4 focus:outline-none"
            >
              Absenden
            </button>
          </div>

          {/* Privacy Notice */}
          <div className="text-start pt-4">
            <p className="text-[#575757] ">
              Diese Seite ist durch reCAPTCHA geschützt und die Google
              Datenschutzrichtlinie und die Nutzungsbedingungen gelten.
            </p>
          </div>
        </form>
      </div>
      <div className="mt-60">
        <KontaktCards />
      </div>
    </div>
  );
}

export default KontaktForm;
