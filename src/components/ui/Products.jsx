import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ProductModal = ({ isOpen, onClose, onSubmit, editingProduct, productData, setProductData }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-gray-800 border border-pink-500 w-full max-w-md rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6">
          {editingProduct ? "Tahrirlash" : "Yangi mahsulot"}
        </h3>
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            required type="text" placeholder="Nomi"
            className="w-full bg-gray-900 border border-gray-700 p-2 rounded-lg text-white outline-none focus:border-pink-500"
            value={productData.title}
            onChange={(e) => setProductData({ ...productData, title: e.target.value })}
          />
          <input
            required type="number" placeholder="Narxi"
            className="w-full bg-gray-900 border border-gray-700 p-2 rounded-lg text-white outline-none focus:border-pink-500"
            value={productData.price}
            onChange={(e) => setProductData({ ...productData, price: e.target.value })}
          />
          <div className="flex space-x-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 bg-gray-700 text-white py-2 rounded-xl">Bekor qilish</button>
            <button type="submit" className="flex-1 bg-pink-600 text-white py-2 rounded-xl shadow-lg">
              {editingProduct ? "Saqlash" : "Qo'shish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newProduct, setNewProduct] = useState({
    title: '', price: '', category: 'electronics', image: 'https://i.pravatar.cc/300'
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products').then(res => {
      setProducts(res.data);
      setLoading(false);
    });
  }, []);

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    toast.success("O'chirildi!");
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingId(product.id);
      setNewProduct(product);
    } else {
      setEditingId(null);
      setNewProduct({ title: '', price: '', category: 'electronics', image: 'https://i.pravatar.cc/300' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? { ...newProduct } : p));
      toast.success("Tahrirlandi!");
    } else {
      setProducts([{ ...newProduct, id: Date.now() }, ...products]);
      toast.success("Qo'shildi!");
    }
    setIsModalOpen(false);
  };

  const currentItems = products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  if (loading) return <div className="text-pink-500 p-10 text-center">Yuklanmoqda...</div>;

  return (
    <div className="relative p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-pink-400 uppercase">Mahsulotlar</h2>
        <button onClick={() => openModal()} className="bg-pink-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-pink-600/30">+ ADD PRODUCT</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {currentItems.map(item => (
          <div key={item.id} className="bg-gray-800 border border-gray-700 rounded-2xl p-4 flex flex-col hover:border-pink-500 transition-all">
            <div className="h-40 bg-white rounded-xl mb-4 p-2 overflow-hidden">
              <img src={item.image} className="w-full h-full object-contain" alt="" />
            </div>
            <h3 className="text-white font-semibold truncate text-sm">{item.title}</h3>
            <p className="text-pink-500 font-bold mt-2">${item.price}</p>
            <div className="flex space-x-2 mt-4">
              <button onClick={() => openModal(item)} className="flex-1 bg-blue-600/20 text-blue-500 py-1.5 rounded-lg text-xs hover:bg-blue-600 hover:text-white transition-all">Edit</button>
              <button onClick={() => deleteProduct(item.id)} className="flex-1 bg-red-600/10 text-red-500 py-1.5 rounded-lg text-xs hover:bg-red-600 hover:text-white transition-all">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8 space-x-2 text-white">
        <button onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1} className="px-4 py-2 bg-gray-800 rounded-lg disabled:opacity-20">Prev</button>
        <span className="px-4 py-2 text-pink-500">{currentPage} / {totalPages}</span>
        <button onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages} className="px-4 py-2 bg-gray-800 rounded-lg disabled:opacity-20">Next</button>
      </div>

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleSubmit}
        editingProduct={editingId}
        productData={newProduct}
        setProductData={setNewProduct}
      />
    </div>
  );
};

export default Products;