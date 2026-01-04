import axios from 'axios';
import React, { useState } from 'react'; 
import toast from 'react-hot-toast';

const LoginPage = () => {
    const [username, setUsername] = useState("derek");
    const [password, setPassword] = useState("jklg*_56");

    const API = `https://fakestoreapi.com/auth/login`;

    const handleUsername = (e) => {
        setUsername(e.target.value);
    };

    const handlePassword = (e) => {
        setPassword(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const user = {
            username: username,
            password: password,
        };

        axios.post(API, user)
            .then((response) => { 
                const token = response.data.token;
                console.log("Auth Token:", token);
                
                toast.success('Successful login validation!', {
                    position: "top-center",
                });
                
                localStorage.setItem("token", token);
                
                // Qayta yo'naltirishdan oldin kechikish (toast ko'rinishi uchun)
                setTimeout(() => {
                    window.location.href = "/dashboard"; 
                }, 500); 
            })
            .catch((error) => {
                console.error("Login Error:", error);

                if (error.response && error.response.status === 401) {
                    toast.error("Invalid username or password.", {
                        position: "bottom-center" 
                    });
                } else {
                    toast.error('Login failed. Please try again later.', {
                        position: "bottom-center",
                    });
                }
            });
    };

    return (
        // 1. Asosiy Fon: To'q kulrang
        <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
            
            <form 
                onSubmit={handleSubmit} 
                // 2. Karta Stili: To'q fon, katta pushti soya va oq border
                className="bg-gray-800 p-8 rounded-xl shadow-2xl shadow-pink-500/50 w-full max-w-md space-y-6 border border-pink-700"
            >
                <h2 className="text-3xl font-extrabold text-center text-pink-400">
                    Kirish
                </h2>

                <div>
                    <label 
                        htmlFor="username" 
                        // 3. Label Matni Rangi: Yengil kulrang
                        className="block text-sm font-medium text-gray-300 mb-1"
                    >
                        Foydalanuvchi nomi
                    </label>
                    <input
                        id="username"
                        onChange={handleUsername}
                        type="text"
                        name="username"
                        placeholder='derek'
                        value={username} 
                        required
                        // 4. Input Stili: To'q fon, yengil matn, pushti fokus
                        className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-150 ease-in-out"
                    />
                </div>
                
                <div>
                    <label 
                        htmlFor="password" 
                        className="block text-sm font-medium text-gray-300 mb-1"
                    >
                        Parol
                    </label>
                    <input
                        id="password"
                        onChange={handlePassword}
                        type="password"
                        name="password" 
                        placeholder='parolingiz'
                        value={password} 
                        required
                        className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-150 ease-in-out"
                    />
                </div>

                {/* 5. Tugma Rangi: To'q Pushti */}
                <button 
                    type='submit' 
                    className='w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition duration-150 ease-in-out'
                >
                    Kirish
                </button>
            </form>
        </div>
    );
};

export default LoginPage;