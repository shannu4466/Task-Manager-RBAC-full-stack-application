import React, { useEffect, useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import AuthContext from '../context/AuthContext';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const fetchTasks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await API.get('/tasks');
            setTasks(data);
        } catch (err) {
            console.error("Error fetching tasks:", err);
            setError('Failed to load tasks. Please ensure the server is running and try again.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
            const originalTasks = tasks;
            try {
                setTasks(tasks.filter(task => task.id !== id));

                await API.delete(`/tasks/${id}`);

            } catch (err) {
                alert('Error deleting task: Authorization issue or server error. Reverting change.');
                console.error('Delete error:', err);
                setTasks(originalTasks);
                fetchTasks();
            }
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen bg-gradient-to-r from-gray-50 to-indigo-50 px-4 py-12">
            <div className="max-w-5xl mx-auto">

                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 border-b-2 border-indigo-200 pb-6">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-0">
                        {user && user.role === 'admin' ? 'Admin Panel' : `Welcome, ${user?.username || 'User'}!`}
                    </h1>
                    {user && user.role !== 'admin' && (
                        <button
                            onClick={() => navigate('/task/new')}
                            className="flex items-center space-x-2 bg-indigo-600 text-white text-lg font-semibold py-3 px-6 rounded-xl shadow-lg hover:bg-indigo-700 transition duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-indigo-300"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                            </svg>
                            <span>New Task</span>
                        </button>
                    )}
                </header>

                {loading && (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500 mr-3"></div>
                        <p className="text-xl text-indigo-600 font-medium">Fetching your assignments...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 border border-red-400 text-red-800 px-6 py-4 rounded-xl relative mb-8 shadow-md">
                        <p className="font-bold text-lg">Oops! Something went wrong.</p>
                        <p className="mt-1">{error}</p>
                    </div>
                )}

                {!loading && tasks.length === 0 && !error && (
                    <div className="bg-white p-12 rounded-2xl shadow-xl text-center border-t-4 border-indigo-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-400 mx-auto mb-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-5-8a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                        <p className="text-gray-600 text-xl font-medium">All tasks completed! You're caught up. 🎉</p>
                        <p className="text-gray-500 mt-2">Click New Task to start your next project.</p>
                    </div>
                )}

                <div className="space-y-6">
                    {tasks.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onDelete={handleDelete}
                            user={user}
                            className="transition duration-300 ease-in-out hover:shadow-xl hover:scale-[1.005]"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;