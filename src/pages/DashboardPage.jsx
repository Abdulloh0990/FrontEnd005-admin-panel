import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";
import toast from "react-hot-toast";

const DashboardPage = () => {
  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("token");
    toast.success('Xavfsiz chiqildi!', { position: "top-center" });
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-pink-900/30 bg-gray-800/50 flex items-center justify-between px-8 backdrop-blur-md">
          <h1 className="text-xl font-bold text-pink-400 tracking-widest uppercase">Panel</h1>
          <button 
            onClick={handleLogOut}
            className="px-5 py-1.5 border border-pink-600 text-pink-500 rounded-lg hover:bg-pink-600 hover:text-white transition-all duration-300 shadow-lg shadow-pink-500/20"
          >
            Chiqish
          </button>
        </header>

        <main className="p-8 overflow-y-auto">
          <div className="bg-gray-800/40 border border-gray-700 p-6 rounded-2xl shadow-xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;