import React from 'react';

function Dashboard() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <h1>Welcome to the CPU Scheduler</h1>
      <p style={{ fontSize: '18px', lineHeight: '1.6' }}>
        This application visualizes different CPU scheduling algorithms used in operating systems. 
        Select an algorithm from the navigation bar above to start adding processes and calculating execution times!
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', width: '200px' }}>
          <h3>FCFS</h3>
          <p>First Come First Serve</p>
        </div>
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', width: '200px' }}>
          <h3>SJF</h3>
          <p>Shortest Job First</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;