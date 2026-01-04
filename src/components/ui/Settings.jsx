import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: true,
    publicProfile: false,
    language: 'O\'zbekcha',
    emailAlerts: 'Haftalik'
  });

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const saveSettings = () => {
    toast.success("Sozlamalar yangilandi!", {
      icon: '⚙️',
      style: {
        borderRadius: '10px',
        background: '#1f2937',
        color: '#ec4899',
        border: '1px solid #db2777'
      },
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Sarlavha */}
      <div className="flex items-center space-x-4 border-b border-pink-900/30 pb-4">
        <div className="p-2 bg-pink-600/20 rounded-lg text-pink-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight uppercase">Tizim Sozlamalari</h2>
      </div>

      <div className="grid grid-cols-1 gap-6">
        
        {/* Umumiy sozlamalar kartasi */}
        <div className="bg-gray-800/60 border border-gray-700 p-6 rounded-2xl shadow-xl backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-pink-400 mb-6 flex items-center">
            <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
            Interfeys va Bildirishnomalar
          </h3>

          <div className="space-y-6">
            {/* Toggle switch 1 */}
            <div className="flex items-center justify-between p-4 bg-gray-900/40 rounded-xl border border-gray-700/50">
              <div>
                <p className="text-gray-100 font-medium">Push-bildirishnomalar</p>
                <p className="text-sm text-gray-400">Yangi buyurtmalar haqida xabar berish</p>
              </div>
              <button 
                onClick={() => handleToggle('notifications')}
                className={`w-12 h-6 rounded-full transition-colors duration-300 relative ${settings.notifications ? 'bg-pink-600' : 'bg-gray-600'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${settings.notifications ? 'translate-x-7' : 'translate-x-1'}`}></div>
              </button>
            </div>

            {/* Toggle switch 2 */}
            <div className="flex items-center justify-between p-4 bg-gray-900/40 rounded-xl border border-gray-700/50">
              <div>
                <p className="text-gray-100 font-medium">Dark Mode (Tungi rejim)</p>
                <p className="text-sm text-gray-400">Ko'zlar uchun qulay interfeys</p>
              </div>
              <button 
                onClick={() => handleToggle('darkMode')}
                className={`w-12 h-6 rounded-full transition-colors duration-300 relative ${settings.darkMode ? 'bg-pink-600' : 'bg-gray-600'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${settings.darkMode ? 'translate-x-7' : 'translate-x-1'}`}></div>
              </button>
            </div>

            {/* Select option */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Tizim tili</label>
                <select className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-pink-500/50 outline-none">
                  <option>O'zbekcha</option>
                  <option>English</option>
                  <option>Русский</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email hisobotlar</label>
                <select className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-pink-500/50 outline-none">
                  <option>Har kuni</option>
                  <option>Haftalik</option>
                  <option>Hech qachon</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Xavfsizlik bo'limi */}
        <div className="bg-gray-800/60 border border-gray-700 p-6 rounded-2xl shadow-xl backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-pink-400 mb-6 flex items-center">
            <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
            Xavfsizlik va Ma'lumotlar
          </h3>
          <div className="space-y-4">
            <button className="w-full text-left px-4 py-3 bg-gray-900/40 hover:bg-pink-900/10 border border-gray-700/50 rounded-xl text-gray-200 transition">
              <p className="font-medium">Ikki faktorli autentifikatsiya (2FA)</p>
              <p className="text-xs text-gray-500">Hisobingizni yanada xavfsizroq qiling</p>
            </button>
            <button className="w-full text-left px-4 py-3 bg-red-900/10 hover:bg-red-900/20 border border-red-900/30 rounded-xl text-red-400 transition">
              <p className="font-medium text-red-500">Barcha seanslardan chiqish</p>
              <p className="text-xs text-red-900/60">Boshqa qurilmalardagi loginlarni tozalash</p>
            </button>
          </div>
        </div>

        {/* Saqlash tugmasi */}
        <div className="flex justify-end pt-4">
          <button 
            onClick={saveSettings}
            className="bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-500 hover:to-pink-600 text-white font-bold py-3 px-10 rounded-xl shadow-[0_0_20px_rgba(219,39,119,0.3)] transition-all transform hover:-translate-y-1 active:scale-95"
          >
            Sozlamalarni saqlash
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;