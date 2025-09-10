import React, { useEffect } from "react";
import HeaderPhoto from "../components/HeaderPhoto";
import VehicleList from "../components/VehiceList";
import Luxusautos from "../components/Luxusautos";

function Fahrzeuge() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <HeaderPhoto src={"/FahrzeugePhoto.png"} text={"Fahrzeuge"} />
      <Luxusautos />
      <VehicleList />
    </div>
  );
}

export default Fahrzeuge;
