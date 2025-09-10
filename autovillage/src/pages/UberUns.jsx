import React, { useEffect, useRef } from "react";
import UberUnsComp from "../components/UberUnsComp";
import DasTeam from "../components/DasTeam";

function UberUns() {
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
        <UberUnsComp />
      </div>

      <div ref={(el) => (sectionsRef.current[1] = el)} className="section-fade">
        <DasTeam />
      </div>
    </div>
  );
}

export default UberUns;
