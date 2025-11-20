import { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="bg-white border-b border-gray-100 p-4 shadow-md sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center max-w-7xl">

                <Link
                    to="/"
                    className="text-2xl font-extrabold text-indigo-700 tracking-tight hover:text-indigo-500 transition duration-300 ease-in-out flex items-center space-x-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L12 15.414l2.293 2.293a1 1 0 001.414-1.414L13.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm13 8V5H5v6h11z" clipRule="evenodd" />
                    </svg>
                    <span>Task Manager-RBAC</span>
                </Link>

                <div className="flex items-center space-x-6">
                    {user ? (
                        <>
                            <div className="text-gray-600 text-sm hidden sm:block border border-gray-200 py-1 px-3 rounded-full bg-gray-50">
                                Welcome, <span className="font-semibold text-indigo-600">{user.username}</span>
                                <span className="text-xs ml-1 bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full inline-block align-middle">{user.role.toUpperCase()}</span>
                            </div>

                            <button
                                onClick={logout}
                                className="flex items-center space-x-1 bg-red-600 text-white text-sm font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-red-700 transition duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-red-300 transform hover:-translate-y-0.5"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm10.707 3.293a1 1 0 010 1.414L14.414 9l-1.707 1.707a1 1 0 01-1.414-1.414L11.586 9H7a1 1 0 110-2h4.586l-1.293-1.293a1 1 0 011.414-1.414zM17 4a1 1 0 00-1-1h-2a1 1 0 100 2h2v10h-2a1 1 0 100 2h2a1 1 0 001-1V4z" clipRule="evenodd" />
                                </svg>
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-gray-600 hover:text-indigo-600 transition duration-300 text-sm font-medium py-2 px-4"
                            >
                                Sign In
                            </Link>

                            <Link
                                to="/register"
                                className="bg-indigo-600 text-white text-sm font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-indigo-300 transform hover:-translate-y-0.5"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;