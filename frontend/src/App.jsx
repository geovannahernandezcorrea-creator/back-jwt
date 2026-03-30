import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Adm from "./pages/Adm";
import Contatos from "./pages/Contatos";
import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/adm" element={<Adm />} />
          <Route path="/contatos" element={<Contatos />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;