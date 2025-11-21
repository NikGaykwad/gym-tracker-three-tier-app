import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [stats, setStats] = useState([]);
  const [formData, setFormData] = useState({
    calories: '',
    weight: '',
    steps: '',
    water: ''
  });

  // Fetch data on load
  useEffect(() => {
    fetch('http://localhost:5000/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Error:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:5000/api/stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(newEntry => {
      setStats([newEntry, ...stats]); // Add new entry to top of list
      setFormData({ calories: '', weight: '', steps: '', water: '' });
    });
  };

  return (
    <div className="container">
      <h1>🏋️ Gym & Health Tracker</h1>
      
      <div className="card">
        <h3>Add Today's Stats</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="number" name="calories" placeholder="Calories" value={formData.calories} onChange={handleChange} required />
            <input type="number" name="weight" placeholder="Weight (kg)" value={formData.weight} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <input type="number" name="steps" placeholder="Steps" value={formData.steps} onChange={handleChange} required />
            <input type="number" name="water" placeholder="Water (L)" value={formData.water} onChange={handleChange} required />
          </div>
          <button type="submit">Save Entry</button>
        </form>
      </div>

      <div className="card">
        <h3>Recent History</h3>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Cal</th>
              <th>Kg</th>
              <th>Steps</th>
              <th>H2O</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.date}</td>
                <td>{entry.calories}</td>
                <td>{entry.weight}</td>
                <td>{entry.steps}</td>
                <td>{entry.water} L</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;