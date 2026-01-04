import React from 'react';

const StatCard = ({ title, value, icon, trend }) => (
  <div className="bg-gray-800 border border-gray-700 p-6 rounded-2xl hover:border-pink-500 transition-all group">
    <div className="flex justify-between items-start mb-4">
      <div className="bg-gray-900 p-3 rounded-xl text-2xl group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className={`text-xs font-bold px-2 py-1 rounded-lg ${trend.includes('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
        {trend}
      </span>
    </div>
    <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
    <p className="text-white text-2xl font-black mt-1 tracking-tight">{value}</p>
  </div>
);

const Copyboard = () => {
  const stats = [
    { title: "Jami Foydalanuvchilar", value: "1,250", icon: "👥", trend: "+12%" },
    { title: "Oylik Daromad", value: "$45,200", icon: "💰", trend: "+8.5%" },
    { title: "Sotilgan Mahsulotlar", value: "3,840", icon: "📦", trend: "+24%" },
    { title: "Tashrif buyuruvchilar", value: "12,402", icon: "⚡", trend: "-3%" },
  ];

  return (
    <div className="min-h-screen bg-gray-900 p-6 md:p-10 text-white font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter">
              DASHBOARD <span className="text-pink-500">.</span>
            </h1>
            <p className="text-gray-400 mt-1">Xush kelibsiz, bugungi hisobotlar bilan tanishing</p>
          </div>
          <button className="bg-pink-600 hover:bg-pink-500 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-pink-600/30 transition-all active:scale-95">
            HISOBOT YUKLASH
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-3xl p-8 relative overflow-hidden">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold italic">Sotuvlar Grafigi</h3>
              <select className="bg-gray-900 border border-gray-700 text-sm rounded-lg px-3 py-1 outline-none focus:border-pink-500">
                <option>Oxirgi 7 kun</option>
                <option>Oxirgi 30 kun</option>
              </select>
            </div>
            <div className="h-64 w-full bg-gradient-to-t from-pink-600/10 to-transparent border-b-2 border-pink-500/50 rounded-b-xl flex items-end justify-around px-4">
               {[40, 70, 45, 90, 65, 80, 95].map((h, i) => (
                 <div key={i} style={{ height: `${h}%` }} className="w-8 bg-pink-600 rounded-t-lg opacity-80 hover:opacity-100 transition-all cursor-pointer shadow-[0_0_15px_rgba(219,39,119,0.5)]"></div>
               ))}
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-3xl p-6">
            <h3 className="text-xl font-bold mb-6 border-b border-gray-700 pb-4">Oxirgi harakatlar</h3>
            <div className="space-y-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(219,39,119,1)]"></div>
                  <div>
                    <p className="text-sm font-medium">Yangi buyurtma #542{item}</p>
                    <p className="text-xs text-gray-500">2 daqiqa oldin</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 border border-pink-500/30 text-pink-500 rounded-xl hover:bg-pink-600 hover:text-white transition-all font-bold text-sm">
              BARCHASINI KO'RISH
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Copyboard;