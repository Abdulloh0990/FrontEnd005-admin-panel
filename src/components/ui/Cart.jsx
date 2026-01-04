import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCartDetails = async () => {
      try {
        const res = await axios.get('https://fakestoreapi.com/carts/1');
        const productsInCart = res.data.products;

        const detailedItems = await Promise.all(
          productsInCart.map(async (item) => {
            const productRes = await axios.get(`https://fakestoreapi.com/products/${item.productId}`);
            return { ...productRes.data, quantity: item.quantity };
          })
        );

        setCartItems(detailedItems);
        setLoading(false);
      } catch (err) {
        toast.error("Xatolik yuz berdi!");
        setLoading(false);
      }
    };

    fetchCartDetails();
  }, []);

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
    toast.error("O'chirildi!");
  };

  if (loading) return <div className="text-pink-500 p-10 text-center font-bold">Yuklanmoqda...</div>;

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="relative p-6 bg-gray-900 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-pink-400 uppercase tracking-wider">Savatcha</h2>
        <div className="bg-pink-600/20 text-pink-400 px-4 py-2 rounded-xl border border-pink-500/30 font-bold">
          Jami: ${totalPrice.toFixed(2)}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-gray-800 border border-gray-700 rounded-2xl p-4 flex items-center hover:border-pink-500 transition-all group"
            >
              <div className="w-24 h-24 bg-white rounded-xl p-2 overflow-hidden flex-shrink-0">
                <img src={item.image} className="w-full h-full object-contain" alt={item.title} />
              </div>

              <div className="ml-6 flex-1">
                <h3 className="text-white font-semibold text-lg line-clamp-1 group-hover:text-pink-400 transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center space-x-4 mt-2">
                  <p className="text-pink-500 font-bold text-xl">${item.price}</p>
                  <span className="text-gray-500">x</span>
                  <p className="text-gray-300 bg-gray-700 px-3 py-1 rounded-lg">Soni: {item.quantity}</p>
                </div>
              </div>

              <div className="ml-4">
                <button 
                  onClick={() => removeItem(item.id)}
                  className="bg-red-600/10 text-red-500 p-3 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-lg"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-gray-800 rounded-3xl border border-dashed border-gray-700">
            <p className="text-gray-500 text-xl font-medium">Savatcha hozircha bo'sh</p>
          </div>
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="mt-8 flex justify-end">
          <button className="bg-pink-600 text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-pink-600/30 hover:scale-105 active:scale-95 transition-all uppercase">
            Sotib olish
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;