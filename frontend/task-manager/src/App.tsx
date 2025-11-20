import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateEditTask from './pages/CreateEditTask';

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/task/new" element={
          <ProtectedRoute>
            <CreateEditTask />
          </ProtectedRoute>
        } />

        <Route path="/task/:id" element={
          <ProtectedRoute>
            <CreateEditTask />
          </ProtectedRoute>
        } />
      </Routes>
    </AuthProvider>
  );
}

export default App;