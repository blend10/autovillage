import React, { useEffect } from "react";
import HeaderPhoto from "../components/HeaderPhoto";
import KontaktForm from "../components/KontaktForm";
import KontaktCards from "../components/KontaktCards";

function Kontakt() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <KontaktForm />
    </div>
  );
}

export default Kontakt;
