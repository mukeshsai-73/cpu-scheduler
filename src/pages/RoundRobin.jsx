import React, { useState } from 'react';

function RoundRobin() {
  const [processes, setProcesses] = useState([]);
  const [arrivalTime, setArrivalTime] = useState('');
  const [burstTime, setBurstTime] = useState('');
  const [quantum, setQuantum] = useState('');

  const addProcess = (e) => {
    e.preventDefault();
    if (arrivalTime === '' || burstTime === '') return;
    setProcesses([...processes, { id: processes.length + 1, at: parseInt(arrivalTime), bt: parseInt(burstTime) }]);
    setArrivalTime(''); setBurstTime('');
  };

  const calculateRR = () => {
    if (!quantum || quantum <= 0) {
      alert("Please enter a valid Time Quantum > 0");
      return;
    }
    
    let procs = processes.map(p => ({ ...p, remaining_bt: p.bt })).sort((a, b) => a.at - b.at);
    let tq = parseInt(quantum);
    let currentTime = 0; let completed = 0; let queue = [];
    let results = [];
    
    // Initial queue population
    let i = 0;
    while (i < procs.length && procs[i].at <= currentTime) {
      queue.push(procs[i]);
      i++;
    }

    if (queue.length === 0 && i < procs.length) {
      currentTime = procs[i].at;
      queue.push(procs[i]);
      i++;
    }

    while (completed !== procs.length) {
      if (queue.length === 0) {
        currentTime++;
        while (i < procs.length && procs[i].at <= currentTime) {
          queue.push(procs[i]); i++;
        }
        continue;
      }

      let currentProcess = queue.shift();
      
      let executionTime = Math.min(currentProcess.remaining_bt, tq);
      currentTime += executionTime;
      currentProcess.remaining_bt -= executionTime;

      // Check for newly arrived processes during this execution block
      while (i < procs.length && procs[i].at <= currentTime) {
        queue.push(procs[i]);
        i++;
      }

      if (currentProcess.remaining_bt > 0) {
        queue.push(currentProcess); // Re-add to queue if not finished
      } else {
        completed++;
        let tat = currentTime - currentProcess.at;
        results.push({ ...currentProcess, ct: currentTime, tat: tat, wt: tat - currentProcess.bt });
      }
    }
    
    setProcesses(results.sort((a, b) => a.id - b.id));
  };

  return (
    <div>
      <h2>Round Robin Scheduling</h2>
      <div style={{ marginBottom: '15px' }}>
        <label style={{ fontWeight: 'bold' }}>Time Quantum: </label>
        <input type="number" value={quantum} onChange={(e) => setQuantum(e.target.value)} placeholder="e.g. 2" style={{ padding: '5px' }} />
      </div>

      <form onSubmit={addProcess} style={{ marginBottom: '20px' }}>
        <input type="number" placeholder="Arrival Time" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)} required style={{ marginRight: '10px', padding: '5px' }} />
        <input type="number" placeholder="Burst Time" value={burstTime} onChange={(e) => setBurstTime(e.target.value)} required style={{ marginRight: '10px', padding: '5px' }} />
        <button type="submit" style={{ padding: '6px 15px' }}>Add Process</button>
      </form>

      <button onClick={calculateRR} style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', cursor: 'pointer', marginBottom: '20px' }}>Calculate Round Robin</button>
      <button onClick={() => setProcesses([])} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', marginBottom: '20px', marginLeft: '10px' }}>Clear</button>

      {processes.length > 0 && processes[0].ct !== undefined && (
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

export default RoundRobin;