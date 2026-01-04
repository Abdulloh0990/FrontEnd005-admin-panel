import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserCard = ({ user }) => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 flex flex-col hover:border-pink-500 transition-all group shadow-xl">
      <div className="h-32 bg-gray-900 rounded-xl mb-4 flex items-center justify-center overflow-hidden border border-gray-700 group-hover:border-pink-500/50 transition-colors">
        <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-pink-600/20">
          {user.name.firstname[0].toUpperCase()}
        </div>
      </div>

      <h3 className="text-white font-bold truncate text-lg capitalize">
        {user.name.firstname} {user.name.lastname}
      </h3>
      <p className="text-pink-500 font-mono text-xs mb-4">@{user.username}</p>

      <div className="space-y-2 mb-6">
        <div className="flex items-center text-gray-400 text-sm">
          <span className="mr-2 italic text-pink-500">Email:</span>
          <span className="truncate">{user.email}</span>
        </div>
        <div className="flex items-center text-gray-400 text-sm">
          <span className="mr-2 italic text-pink-500">City:</span>
          <span className="capitalize">{user.address.city}</span>
        </div>
      </div>

      <div className="flex space-x-2 mt-auto">
        <button className="flex-1 bg-blue-600/20 text-blue-500 py-2 rounded-lg text-xs font-bold hover:bg-blue-600 hover:text-white transition-all">
          EDIT
        </button>
        <button className="flex-1 bg-red-600/10 text-red-500 py-2 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition-all">
          DELETE
        </button>
      </div>
    </div>
  );
};

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/users')
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Xatolik:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-pink-500 text-xl font-bold animate-pulse tracking-widest">
          YUKLANMOQDA...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black text-pink-400 uppercase tracking-tight">
            Foydalanuvchilar <span className="text-white text-sm font-normal normal-case opacity-50 ml-2">({users.length} ta)</span>
          </h2>
          <button className="bg-pink-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-pink-600/30 hover:bg-pink-500 transition-all active:scale-95">
            + ADD USER
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {users.map(item => (
            <UserCard key={item.id} user={item} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Users;