import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Settings from "./pages/Settings";
import ChangePassword from "./pages/ChangePassword";
import PerimeterMapPage from "./pages/PerimeterMapPage";
import EventMapPage from "./pages/EventMapPage";
import EmailRecipients from "./pages/EmailRecipients";
import DroneMode from "./pages/DroneMode";
import SidebarLayout from "./pages/SidebarLayout";
import ProtectedRoute from "./pages/ProtectedRoute";
import CreatePerimeterPage from "./pages/CreatePerimeterPage";
import Events from "./pages/Events";
import Users from "./pages/Users";

function AppContent() {
  const location = useLocation();

  const authRoutes = [
    "/", 
    "/register", 
    "/forgot-password", 
    "/reset-password"
  ];

  const isAuthPage = authRoutes.includes(location.pathname.toLowerCase());

  const allRoutes = (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/settings/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
      <Route path="/perimeter-map" element={<ProtectedRoute><PerimeterMapPage /></ProtectedRoute>} />
      <Route path="/events/:eventId/map" element={<ProtectedRoute><EventMapPage /></ProtectedRoute>} />
      <Route path="/email-management/recipients" element={<ProtectedRoute><EmailRecipients /></ProtectedRoute>} />
      <Route path="/drone-mode" element={<ProtectedRoute><DroneMode /></ProtectedRoute>} />
      <Route path="/create-perimeter" element={<ProtectedRoute><CreatePerimeterPage /></ProtectedRoute>} />
      <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
    </Routes>
  );

  if (isAuthPage) {
    return allRoutes;
  }

  return <SidebarLayout>{allRoutes}</SidebarLayout>;
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;