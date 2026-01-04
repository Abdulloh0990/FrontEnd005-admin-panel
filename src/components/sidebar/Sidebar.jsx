import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard/dashboard-main' },
    { name: 'Products', path: '/dashboard/products' },
    { name: 'Users', path: '/dashboard/users' },
    { name: 'Cart', path: '/dashboard/cart'},
    { name: 'Profile', path: '/dashboard/profile' },
    { name: 'Settings', path: '/dashboard/settings' },
  ];

  return (
    <div className='w-64 h-screen bg-gray-800 border-r border-pink-900/30 flex flex-col shadow-2xl shadow-pink-500/10'>
      <div className='p-8'>
        <span className='text-2xl font-black text-white italic'>MY<span className='text-pink-600'>STORE</span></span>
      </div>

      <nav className='flex-1 px-4'>
        <ul className='space-y-2'>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink 
                to={item.path}
                className={({ isActive }) => `
                  flex items-center px-4 py-3 rounded-xl transition-all duration-300 group
                  ${isActive 
                    ? 'bg-pink-600/10 text-pink-400 border-l-4 border-pink-600 shadow-[0_0_15px_rgba(219,39,119,0.2)]' 
                    : 'text-gray-400 hover:bg-gray-700/50 hover:text-gray-100'}
                `}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className='p-6 text-xs text-gray-500 text-center border-t border-gray-700'>
        © 2025 Admin Panel
      </div>
    </div>
  )
}

export default Sidebar;