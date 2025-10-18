import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Dashboard from "./admin/Dashboard";
import FoodList from "./admin/FoodList";
import FoodForm from "./admin/FoodForm";
import Report from "./admin/Report";
import ProtectedRoute from "./components/ProtectedRoute";

// 👉 thêm các trang auth
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp";
import Login from "./pages/Login";

function App() {
  return (
    <Layout>
      <Routes>
        {/* Trang người dùng */}
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />

        {/* Trang đăng ký / đăng nhập / OTP */}
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />

        {/* Trang admin (có bảo vệ) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roleRequired="admin">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/foods"
          element={
            <ProtectedRoute roleRequired="admin">
              <FoodList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/foods/add"
          element={
            <ProtectedRoute roleRequired="admin">
              <FoodForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/foods/edit/:id"
          element={
            <ProtectedRoute roleRequired="admin">
              <FoodForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute roleRequired="admin">
              <Report />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Layout>
  );
}

export default App;
