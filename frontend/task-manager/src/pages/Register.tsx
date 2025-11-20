import React, { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Register = () => {
    const { register } = useContext(AuthContext);
    const [formData, setFormData] = useState({ username: '', password: '', role: 'user' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        register(formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-50 to-cyan-100">
            <div className="max-w-md w-full space-y-8 bg-white p-12 rounded-3xl shadow-3xl transform hover:scale-[1.01] transition duration-500 ease-in-out border-t-4 border-teal-400">
                <div>
                    <h2 className="mt-2 text-center text-4xl font-extrabold text-gray-800 tracking-tight">
                        Join Our Community! 🚀
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-500">
                        It only takes a minute to get started.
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
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 focus:z-10 sm:text-md transition duration-300 ease-in-out hover:shadow-md"
                                placeholder="Choose a Username"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:z-10 sm:text-md transition duration-300 ease-in-out hover:shadow-md"
                                placeholder="Create a Strong Password"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="relative">
                            <select
                                id="role"
                                name="role"
                                onChange={handleChange}
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 focus:z-10 sm:text-md transition duration-300 ease-in-out hover:shadow-md cursor-pointer"
                                defaultValue="user"
                            >
                                <option value="user">User (Standard Access)</option>
                                <option value="admin">Admin (Advanced Access)</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-lg font-semibold rounded-xl text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-3 focus:ring-offset-2 focus:ring-teal-500 transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                        >
                            Sign Up Now!
                        </button>
                    </div>

                    <div className="text-center text-sm pt-4">
                        <Link
                            to="/login"
                            className="font-medium text-cyan-600 hover:text-teal-500 transition duration-150 ease-in-out hover:underline"
                        >
                            Already have an account? Sign In here.
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;