import React, { useEffect, useRef } from "react";
import Garantie from "../components/Garantie";
import Video from "../components/Video";
import Besuchen from "../components/Besuchen";
import Photos from "../components/Photos";
import Entdecken from "../components/Entdecken";
import Models from "../components/Models";
import UnserTeam from "../components/UnserTeam";
import UnsereFahrzeuge from "../components/UnsereFahrzeuge";

function Startseite() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div ref={(el) => (sectionsRef.current[0] = el)} className="section-fade">
        <Garantie />
      </div>

      <div ref={(el) => (sectionsRef.current[1] = el)} className="section-fade">
        <Video />
      </div>

      <div ref={(el) => (sectionsRef.current[2] = el)} className="section-fade">
        <Besuchen />
      </div>

      <div ref={(el) => (sectionsRef.current[3] = el)} className="section-fade">
        <Photos />
      </div>

      <div ref={(el) => (sectionsRef.current[4] = el)} className="section-fade">
        <Entdecken />
      </div>

      <div ref={(el) => (sectionsRef.current[5] = el)} className="section-fade">
        <Models />
      </div>

      <div ref={(el) => (sectionsRef.current[6] = el)} className="section-fade">
        <UnserTeam />
      </div>
      <UnsereFahrzeuge />
    </div>
  );
}

export default Startseite;
