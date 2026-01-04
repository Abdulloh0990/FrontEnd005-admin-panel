import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import Navbar from "./components/navbar/Navbar";
import Copyboard from "./components/ui/Copyboard";
import Products from "./components/ui/Products";
import Users from "./components/ui/Users";
import Profile from "./components/ui/Profile";
import Settings from "./components/ui/Settings";
import Cart from "./components/ui/Cart";

const App = () => {
  const token = localStorage.getItem("token");

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={token ? <Navigate to="/dashboard/dashboard-main" /> : <Navigate to="/login" />} />
        
        <Route path="/login" element={!token ? <LoginPage /> : <Navigate to="/dashboard/dashboard-main" />} />
        <Route path="/dashboard" element={token ? <DashboardPage /> : <Navigate to="/login" />}>
          <Route index element={<Navigate to="/dashboard/dashboard-main" />} />
          <Route path="dashboard-main" element={<Copyboard />} />
          <Route path="products" element={<Products />} />
          <Route path="users" element={<Users />} />
          <Route path="cart" element={<Cart/>} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </div>
  );
};

export default App;