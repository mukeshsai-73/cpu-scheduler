import React, { useState } from 'react';

function FCFS() {
  const [processes, setProcesses] = useState([]);
  const [arrivalTime, setArrivalTime] = useState('');
  const [burstTime, setBurstTime] = useState('');

  const addProcess = (e) => {
    e.preventDefault();
    if (arrivalTime === '' || burstTime === '') return;
    
    const newProcess = {
      id: processes.length + 1,
      at: parseInt(arrivalTime),
      bt: parseInt(burstTime),
    };
    setProcesses([...processes, newProcess]);
    setArrivalTime('');
    setBurstTime('');
  };

  const calculateFCFS = () => {
    // Sort processes by Arrival Time
    let sorted = [...processes].sort((a, b) => a.at - b.at);
    let currentTime = 0;
    
    let results = sorted.map(p => {
      if (currentTime < p.at) currentTime = p.at; // CPU is idle
      let ct = currentTime + p.bt; // Completion Time
      let tat = ct - p.at;         // Turnaround Time
      let wt = tat - p.bt;         // Waiting Time
      
      currentTime = ct; 
      return { ...p, ct, tat, wt };
    });
    
    setProcesses(results);
  };

  return (
    <div>
      <h2>First Come First Serve (FCFS)</h2>
      
      <form onSubmit={addProcess} style={{ marginBottom: '20px' }}>
        <input type="number" placeholder="Arrival Time" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)} required style={{ marginRight: '10px', padding: '5px' }} />
        <input type="number" placeholder="Burst Time" value={burstTime} onChange={(e) => setBurstTime(e.target.value)} required style={{ marginRight: '10px', padding: '5px' }} />
        <button type="submit" style={{ padding: '6px 15px', cursor: 'pointer' }}>Add Process</button>
      </form>

      <button onClick={calculateFCFS} style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '20px' }}>
        Calculate FCFS
      </button>
      <button onClick={() => setProcesses([])} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '20px', marginLeft: '10px' }}>
        Clear
      </button>

      {processes.length > 0 && (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} border="1">
          <thead>
            <tr style={{ background: '#f4f4f4' }}>
              <th style={{ padding: '8px' }}>Process ID</th>
              <th style={{ padding: '8px' }}>Arrival Time</th>
              <th style={{ padding: '8px' }}>Burst Time</th>
              <th style={{ padding: '8px' }}>Completion Time</th>
              <th style={{ padding: '8px' }}>Turnaround Time</th>
              <th style={{ padding: '8px' }}>Waiting Time</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((p) => (
              <tr key={p.id}>
                <td style={{ padding: '8px' }}>P{p.id}</td>
                <td style={{ padding: '8px' }}>{p.at}</td>
                <td style={{ padding: '8px' }}>{p.bt}</td>
                <td style={{ padding: '8px' }}>{p.ct !== undefined ? p.ct : '-'}</td>
                <td style={{ padding: '8px' }}>{p.tat !== undefined ? p.tat : '-'}</td>
                <td style={{ padding: '8px' }}>{p.wt !== undefined ? p.wt : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default FCFS;