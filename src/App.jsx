import { BrowserRouter, Routes, Route } from "react-router-dom";
import Principal from "./Principal";
import Home from "./pages/Home";
import Carrusel from "./pages/Carrusel";
import Galeria from "./pages/Galeria";
import Interactivo from "./pages/Interactivo";
import Extra from "./pages/Extra";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Principal />}>
          <Route index element={<Home />} />
          <Route path="carrusel" element={<Carrusel />} />
          <Route path="galeria" element={<Galeria />} />
          <Route path="interactivo" element={<Interactivo />} />
          <Route path="extra" element={<Extra />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}