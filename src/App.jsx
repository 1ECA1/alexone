
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import MouseFollow from "./components/MouseFollow";

function PublicHome() {
  return (
    <div className="min-h-screen bg-background text-text">
      <Navbar />

      <main>
        <Home />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <>
      {/* Global mouse-follow animation */}
      <MouseFollow />

      <Routes>
        <Route path="/" element={<PublicHome />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
