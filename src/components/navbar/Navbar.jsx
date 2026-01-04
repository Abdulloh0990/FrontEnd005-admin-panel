import React from 'react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-gray-900/80 backdrop-blur-lg border-b border-pink-500/30 shadow-lg shadow-pink-500/10 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-pink-600 rounded-lg shadow-[0_0_15px_rgba(219,39,119,0.5)]"></div>
          <span className="text-xl font-bold text-white tracking-tighter">
            ADMIN<span className="text-pink-500">PRO</span>
          </span>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden md:block">
            <input 
              type="text" 
              placeholder="Qidiruv..." 
              className="bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-full px-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all w-64"
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-100 leading-none">Derek Doe</p>
              <p className="text-xs text-pink-500 font-mono">Administrator</p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-pink-500 p-0.5 shadow-[0_0_10px_rgba(219,39,119,0.3)]">
              <img 
                src="https://ui-avatars.com/api/?name=Derek+Doe&background=db2777&color=fff" 
                alt="Avatar" 
                className="rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;