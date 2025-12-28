import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loginadmin from "./pages/loginadmin"; 
import Dashboardadmin from "./pages/dashboardadmin";  
import Sidebar from './components/sidebar';
import Daftarpengguna from "./pages/daftarpengguna";
import Daftaradmin from "./pages/daftaradmin";
import Artikel from "./pages/artikel";
import Uploadartikel from "./pages/uploadartikel";
import PraktikApi from "./pages/praktikAPI";
import Hasilkuis from "./pages/hasilkuis";
import Hasilcek from "./pages/hasilcek";
import Aktivitas from "./pages/aktivitas";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/loginadmin" element={<Loginadmin />} />
          <Route path="/dashboardadmin" element={<Dashboardadmin />} />
          <Route path="/sidebar" element={<Sidebar />} />
          <Route path="/daftarpengguna" element={<Daftarpengguna/>} />
          <Route path="/daftaradmin" element={<Daftaradmin/>} />
          <Route path="/artikel" element={<Artikel/>} />
          <Route path="/praktikAPI" element={<PraktikApi/>} />
          <Route path="/uploadartikel" element={<Uploadartikel/>} />
          <Route path="/hasilkuis" element={<Hasilkuis/>} />
          <Route path="/hasilcek" element={<Hasilcek/>} />
          <Route path="/aktivitas" element={<Aktivitas/>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
