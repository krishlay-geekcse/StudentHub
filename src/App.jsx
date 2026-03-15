import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import ServiceListPage from './pages/ServiceListPage';
import ServiceDetailsPage from './pages/ServiceDetailsPage';
import AddServicePage from './pages/AddServicePage';
import ProfilePage from './pages/ProfilePage';
import StudentHubAIPage from './pages/StudentHubAIPage';
import CommunityPage from './pages/CommunityPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminRegister from './pages/AdminRegister';
import AdminLogin from './pages/AdminLogin';
import AdminListingsPage from './pages/AdminListingsPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/* Public Routes - Login shows first */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin/register" element={<AdminRegister />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Routes */}
      <Route path="/home" element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      } />
      <Route path="/services" element={
        <ProtectedRoute>
          <ServiceListPage />
        </ProtectedRoute>
      } />
      <Route path="/service/:serviceId" element={
        <ProtectedRoute>
          <ServiceDetailsPage />
        </ProtectedRoute>
      } />
      <Route path="/add-service" element={
        <ProtectedRoute requiredRole="admin">
          <AddServicePage />
        </ProtectedRoute>
      } />
      <Route path="/my-services" element={
        <ProtectedRoute requiredRole="admin">
          <AdminListingsPage />
        </ProtectedRoute>
      } />
      <Route path="/admin/listings" element={
        <ProtectedRoute requiredRole="admin">
          <AdminListingsPage />
        </ProtectedRoute>
      } />
      <Route path="/assistant" element={
        <ProtectedRoute>
          <StudentHubAIPage />
        </ProtectedRoute>
      } />
      <Route path="/community" element={
        <ProtectedRoute>
          <CommunityPage />
        </ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      } />

      {/* Default route - Always redirect to login first */}
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
