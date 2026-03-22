import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: '#f4f4f4', padding: '15px', display: 'flex', gap: '20px', alignItems: 'center', borderBottom: '2px solid #ccc' }}>
      <h2 style={{ margin: '0 20px 0 0' }}>CPU Scheduler</h2>
      <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Dashboard</Link>
      <Link to="/fcfs" style={{ textDecoration: 'none', color: '#333' }}>FCFS</Link>
      <Link to="/sjf" style={{ textDecoration: 'none', color: '#333' }}>SJF</Link>
      <Link to="/priority" style={{ textDecoration: 'none', color: '#333' }}>Priority</Link>
      <Link to="/roundrobin" style={{ textDecoration: 'none', color: '#333' }}>Round Robin</Link>
    </nav>
  );
}

export default Navbar;