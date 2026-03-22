import React, { useState } from 'react';

function SJF() {
  const [processes, setProcesses] = useState([]);
  const [arrivalTime, setArrivalTime] = useState('');
  const [burstTime, setBurstTime] = useState('');

  const addProcess = (e) => {
    e.preventDefault();
    if (arrivalTime === '' || burstTime === '') return;
    setProcesses([...processes, { id: processes.length + 1, at: parseInt(arrivalTime), bt: parseInt(burstTime) }]);
    setArrivalTime('');
    setBurstTime('');
  };

  const calculateSJF = () => {
    let procs = processes.map(p => ({ ...p, isCompleted: false }));
    let currentTime = 0;
    let completed = 0;
    let results = [];

    while (completed !== procs.length) {
      // Find all processes that have arrived and are not completed
      let available = procs.filter(p => p.at <= currentTime && !p.isCompleted);

      if (available.length > 0) {
        // Sort available by Burst Time (Shortest Job First)
        available.sort((a, b) => a.bt - b.bt);
        let currentProcess = available[0];

        let ct = currentTime + currentProcess.bt;
        let tat = ct - currentProcess.at;
        let wt = tat - currentProcess.bt;

        results.push({ ...currentProcess, ct, tat, wt });
        
        // Mark as completed and update time
        procs.find(p => p.id === currentProcess.id).isCompleted = true;
        currentTime = ct;
        completed++;
      } else {
        // If no process has arrived yet, jump time forward
        currentTime++;
      }
    }
    
    // Restore original order for display
    results.sort((a, b) => a.id - b.id);
    setProcesses(results);
  };

  return (
    <div>
      <h2>Shortest Job First (SJF - Non-Preemptive)</h2>
      <form onSubmit={addProcess} style={{ marginBottom: '20px' }}>
        <input type="number" placeholder="Arrival Time" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)} required style={{ marginRight: '10px', padding: '5px' }} />
        <input type="number" placeholder="Burst Time" value={burstTime} onChange={(e) => setBurstTime(e.target.value)} required style={{ marginRight: '10px', padding: '5px' }} />
        <button type="submit" style={{ padding: '6px 15px' }}>Add Process</button>
      </form>

      <button onClick={calculateSJF} style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', cursor: 'pointer', marginBottom: '20px' }}>Calculate SJF</button>
      <button onClick={() => setProcesses([])} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', marginBottom: '20px', marginLeft: '10px' }}>Clear</button>

      {processes.length > 0 && (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} border="1">
          <thead><tr style={{ background: '#f4f4f4' }}><th>ID</th><th>AT</th><th>BT</th><th>CT</th><th>TAT</th><th>WT</th></tr></thead>
          <tbody>
            {processes.map((p) => (
              <tr key={p.id}><td>P{p.id}</td><td>{p.at}</td><td>{p.bt}</td><td>{p.ct || '-'}</td><td>{p.tat !== undefined ? p.tat : '-'}</td><td>{p.wt !== undefined ? p.wt : '-'}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default SJF;