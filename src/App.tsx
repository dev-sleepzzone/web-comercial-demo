import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Conocenos from "./pages/Conocenos";
import SoyEmpresa from "./pages/SoyEmpresa";
import SoyEmpleado from "./pages/SoyEmpleado";
import Contactanos from "./pages/Contactanos";
import Login from "./pages/Login";
import MotionSystem from "./components/MotionSystem";
import { GlobalBackground } from "./components/GlobalBackground";
import { Navbar } from "./components/Navbar";
import { Chatbot } from "./components/Chatbot";
import { LanguageProvider } from "./i18n/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <GlobalBackground />
        <MotionSystem />
        <Navbar />
        <Chatbot />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/conocenos" element={<Conocenos />} />
          <Route path="/soy-empresa" element={<SoyEmpresa />} />
          <Route path="/soy-empleado" element={<SoyEmpleado />} />
          <Route path="/contactanos" element={<Contactanos />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
