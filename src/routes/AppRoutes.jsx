import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "../pages/common/LandingPage";
import Login from "../pages/common/Login";
import Register from "../pages/common/Register";
import NotFound from "../pages/common/NotFound";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
