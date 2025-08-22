import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './routes/Login';
import Signup from './routes/Signup';

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;