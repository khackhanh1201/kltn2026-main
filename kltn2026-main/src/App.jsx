import { Routes, Route, Navigate } from 'react-router-dom';
// 2 dòng import này chính là thứ đang bị thiếu khiến web bị trắng:
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;