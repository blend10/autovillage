import React, { useEffect } from "react";
import HeaderPhoto from "../components/HeaderPhoto";
import Demnachst from "../components/Demnachst";

function Dienstleistungen() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <HeaderPhoto src={"/FahrzeugePhoto.png"} text={"Dienstleistungen"} />
      <Demnachst />
    </div>
  );
}

export default Dienstleistungen;
