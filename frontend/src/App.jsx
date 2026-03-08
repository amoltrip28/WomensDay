import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import LegendChat from './pages/LegendChat';
import LegendProfile from './pages/LegendProfile';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen">
        <div className="bg-particles" />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chat/:id" element={<LegendChat />} />
            <Route path="/profile/:id" element={<LegendProfile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
