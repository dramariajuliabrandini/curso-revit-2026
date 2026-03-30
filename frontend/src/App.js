import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Introducao from "./pages/Introducao";
import SelecaoFamilia from "./pages/SelecaoFamilia";
import Configuracoes from "./pages/Configuracoes";
import Camadas from "./pages/Camadas";
import Tipos from "./pages/Tipos";
import Posicionamento from "./pages/Posicionamento";
import Visualizacoes from "./pages/Visualizacoes";
import Especificacoes from "./pages/Especificacoes";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/introducao" element={<Layout><Introducao /></Layout>} />
          <Route path="/selecao-familia" element={<Layout><SelecaoFamilia /></Layout>} />
          <Route path="/configuracoes" element={<Layout><Configuracoes /></Layout>} />
          <Route path="/camadas" element={<Layout><Camadas /></Layout>} />
          <Route path="/tipos" element={<Layout><Tipos /></Layout>} />
          <Route path="/posicionamento" element={<Layout><Posicionamento /></Layout>} />
          <Route path="/visualizacoes" element={<Layout><Visualizacoes /></Layout>} />
          <Route path="/especificacoes" element={<Layout><Especificacoes /></Layout>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
