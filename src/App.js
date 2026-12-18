import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import PaginaInicial from './components/PaginaInicial';
import Sumadora from './components/Sumadora';
import TraductorNumeros from './components/TraductorNumeros';
import TablaMultiplicar from './components/TablaMultiplicar';
import ExperienciaPersonal from './components/ExperienciaPersonal';

function App() {
  return (
    <Router>
      <Menu />
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/sumadora" element={<Sumadora />} />
        <Route path="/traductor" element={<TraductorNumeros />} />
        <Route path="/tabla" element={<TablaMultiplicar />} />
        <Route path="/experiencia" element={<ExperienciaPersonal />} />
      </Routes>
    </Router>
  );
}

export default App;