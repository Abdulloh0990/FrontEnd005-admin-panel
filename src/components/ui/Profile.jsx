import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Profile = () => {
  // Foydalanuvchi ma'lumotlari uchun state
  const [userData, setUserData] = useState({
    username: "derek",
    email: "derek@example.com",
    role: "Administrator",
    bio: "Full Stack Developer & UI Designer",
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    toast.success("Ma'lumotlar saqlandi!", {
      style: {
        background: '#1f2937',
        color: '#f472b6',
        border: '1px solid #be185d'
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Sarlavha */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-pink-400 uppercase tracking-wider">Profil Sozlamalari</h2>
        <span className="px-3 py-1 bg-pink-600/20 text-pink-500 border border-pink-500/50 rounded-full text-xs font-mono">
          ID: #88294
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Chap tomon: Avatar va qisqacha ma'lumot */}
        <div className="bg-gray-800/60 border border-gray-700 p-6 rounded-2xl shadow-xl flex flex-col items-center text-center">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-pink-600 shadow-[0_0_20px_rgba(219,39,119,0.4)] overflow-hidden">
              <img 
                src={`https://ui-avatars.com/api/?name=${userData.username}&background=db2777&color=fff&size=128`} 
                alt="Profile" 
              />
            </div>
            <button className="absolute bottom-0 right-0 bg-pink-600 p-2 rounded-full hover:bg-pink-700 transition shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
          <h3 className="mt-4 text-xl font-bold text-white capitalize">{userData.username}</h3>
          <p className="text-pink-500 text-sm font-mono">{userData.role}</p>
          <div className="mt-6 w-full space-y-2 text-sm text-gray-400">
            <div className="flex justify-between border-b border-gray-700 pb-2">
              <span>Status:</span>
              <span className="text-green-400">Online</span>
            </div>
            <div className="flex justify-between border-b border-gray-700 pb-2">
              <span>Ro'yxatdan o'tgan:</span>
              <span>Dec 2024</span>
            </div>
          </div>
        </div>

        {/* O'ng tomon: Tahrirlash formasi */}
        <div className="md:col-span-2 bg-gray-800/60 border border-gray-700 p-8 rounded-2xl shadow-xl">
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Foydalanuvchi nomi</label>
                <input 
                  type="text" 
                  value={userData.username}
                  onChange={(e) => setUserData({...userData, username: e.target.value})}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Email manzili</label>
                <input 
                  type="email" 
                  value={userData.email}
                  onChange={(e) => setUserData({...userData, email: e.target.value})}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Bio</label>
              <textarea 
                rows="3"
                value={userData.bio}
                onChange={(e) => setUserData({...userData, bio: e.target.value})}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition"
              ></textarea>
            </div>

            <div className="pt-4 border-t border-gray-700">
              <h4 className="text-pink-500 font-semibold mb-4 text-sm uppercase tracking-wider">Xavfsizlikni yangilash</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="password" 
                  placeholder="Yangi parol"
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition"
                />
                <input 
                  type="password" 
                  placeholder="Parolni tasdiqlang"
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button 
                type="submit"
                className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-8 rounded-lg shadow-lg shadow-pink-600/30 transition duration-300 transform hover:scale-105"
              >
                O'zgarishlarni saqlash
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;