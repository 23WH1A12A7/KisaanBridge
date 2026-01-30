import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "../pages/common/LandingPage";
import Login from "../pages/common/Login";
import Register from "../pages/common/Register";
import ForgotPassword from "../pages/common/ForgotPassword";
import OtpVerification from "../pages/common/OtpVerification";
import ResetPassword from "../pages/common/ResetPassword";
import NotFound from "../pages/common/NotFound";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp-verification" element={<OtpVerification />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
