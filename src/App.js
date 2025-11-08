import React from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="App">
      <Sidebar />
      <Navbar />
      <Dashboard />
    </div>
  );
}

export default App;

