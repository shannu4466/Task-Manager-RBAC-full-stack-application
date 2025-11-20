import React, { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Login = () => {
    const { login } = useContext(AuthContext);
    const [formData, setFormData] = useState({ username: '', password: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        login(formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 to-purple-100">
            <div className="max-w-md w-full space-y-8 bg-white p-12 rounded-3xl shadow-3xl transform hover:scale-[1.01] transition duration-500 ease-in-out border-t-4 border-indigo-500">
                <div>
                    <h2 className="mt-2 text-center text-4xl font-extrabold text-gray-800 tracking-tight">
                        Welcome Back!
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-500">
                        Sign in to your account and continue your journey.
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="relative">
                            <input
                                id="username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                required
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-md transition duration-300 ease-in-out hover:shadow-md"
                                placeholder="Username"
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-md transition duration-300 ease-in-out hover:shadow-md"
                                placeholder="Password"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-lg font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-3 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                        >
                            Log In Securely
                        </button>
                    </div>

                    <div className="text-center text-sm pt-4">
                        <Link 
                            to="/register" 
                            className="font-medium text-purple-600 hover:text-indigo-500 transition duration-150 ease-in-out hover:underline"
                        >
                            Don't have an account? Create one now!
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;