import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import FCFS from "./pages/FCFS";
import SJF from "./pages/SJF";
import Priority from "./pages/Priority";
import RoundRobin from "./pages/RoundRobin";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar stays outside Routes so it is always visible on every page */}
      <Navbar />
      
      {/* Main content area where the pages change */}
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/fcfs" element={<FCFS />} />
          <Route path="/sjf" element={<SJF />} />
          <Route path="/priority" element={<Priority />} />
          <Route path="/roundrobin" element={<RoundRobin />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;