import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Register from './pages/register';
import Dashboard from './pages/dashboard';
import Login from './pages/login';
import Praktik2 from './pages/praktik2';
import Navbar from './components/navbar';
import Rewards from './pages/rewards';
import Kuiz from './pages/kuiz';
import Cektumbuhkembang from './pages/cektumbuhkembang';
import Aktivitas from './pages/aktivitas';
import Imunisasi from './pages/imunisasi';
import Profile from './pages/profile';
import Kuizform from './pages/kuizform';
import Detailaktivitas from './pages/detailaktivitas';

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/praktik2" element={<Praktik2 />} />
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/kuiz" element={<Kuiz />} />
          <Route path="/cektumbuhkembang" element={<Cektumbuhkembang />} />
          <Route path="/aktivitas" element={<Aktivitas />} />
          <Route path="/imunisasi" element={<Imunisasi />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/kuizform" element={<Kuizform />} />
          <Route path="/detailaktivitas/:id" element={<Detailaktivitas />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;