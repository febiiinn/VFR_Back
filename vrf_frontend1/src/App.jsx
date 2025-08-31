import { Routes, Route } from "react-router-dom";

// Public / user pages
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import OTPVerificationPage from "./components/OTPVerificationPage";
import DashboardPage from "./components/DashboardPage";
import ServicesPage from "./components/ServicesPage";
import FeedbackPage from "./components/FeedbackPage";
import ReviewsPage from "./components/ReviewsPage";
import AboutUs from "./components/AboutUs";
import HelpPage from "./components/HelpPage";
import ProfilePage from "./components/ProfilePage";

// Admin pages + layout
import AdminLoginPage from "./components/AdminLoginPage";
import AdminLayout from "./components/AdminLayout";
import AdminDashboardPage from "./components/AdminDashboardPage";
import AdminFeedbackPage from "./components/AdminFeedbackPage";
import AdminServicesPage from "./components/AdminServicesPage";
import AdminUsersPage from "./components/AdminUsersPage";
import AdminSettingsPage from "./components/AdminSettingsPage";


import TestConnection from "./components/TestConnection";

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/otp-verification" element={<OTPVerificationPage />} />

      {/* User */}
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/feedback/:serviceName" element={<FeedbackPage />} />
      <Route path="/reviews" element={<ReviewsPage />} />
      <Route path="/aboutus" element={<AboutUs />} />
      <Route path="/help" element={<HelpPage />} />
      <Route path="/profile" element={<ProfilePage />} />

      {/* Admin login */}
      <Route path="/admin" element={<AdminLoginPage />} />

      {/* Admin (protected via AdminLayout) */}
      <Route
        path="/admin-dashboard"
        element={<AdminLayout><AdminDashboardPage /></AdminLayout>}
      />
      <Route
        path="/admin-feedback"
        element={<AdminLayout><AdminFeedbackPage /></AdminLayout>}
      />
      <Route
        path="/admin-services"
        element={<AdminLayout><AdminServicesPage /></AdminLayout>}
      />
      <Route
        path="/admin-users"
        element={<AdminLayout><AdminUsersPage /></AdminLayout>}
      />
      <Route
        path="/admin-settings"
        element={<AdminLayout><AdminSettingsPage /></AdminLayout>}
      />
    
      {/* ✅ Test route */}
      <Route path="/test" element={<TestConnection />} />
    </Routes>
  );
}

export default App;
