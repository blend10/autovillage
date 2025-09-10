import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Startseite from "./pages/Startseite";
import Footer from "./components/Footer";
import Newsletter from "./components/Newsletter";
import UberUns from "./pages/UberUns";
import Fahrzeuge from "./pages/Fahrzeuge";
import Dienstleistungen from "./pages/Dienstleistungen";
import Kontakt from "./pages/Kontakt";
import Galerie from "./pages/Galerie";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Startseite />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/fahrzeuge" element={<Fahrzeuge />} />
        <Route path="/ueber-uns" element={<UberUns />} />
        <Route path="/dienstleistungen" element={<Dienstleistungen />} />
        <Route path="/galerie" element={<Galerie />} />
      </Routes>
      <Newsletter />
      <Footer />
    </Router>
  );
}
export default App;
