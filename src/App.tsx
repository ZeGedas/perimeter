import { BrowserRouter, Routes, Route } from "react-router-dom";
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/change-password" element={<ChangePassword />} />
        <Route path="/perimeter-map" element={<PerimeterMapPage />} />
        <Route path="/events/:eventId/map" element={<EventMapPage />} />
        <Route path="/email-management/recipients" element={<EmailRecipients />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;