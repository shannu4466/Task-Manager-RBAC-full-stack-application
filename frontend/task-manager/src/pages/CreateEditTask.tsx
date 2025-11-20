import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import TaskForm from '../components/TaskForm';

const CreateEditTask = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [initialData, setInitialData] = useState({});
    const [loading, setLoading] = useState(id ? true : false);

    useEffect(() => {
        if (id) {
            const fetchTask = async () => {
                try {
                    const { data } = await API.get(`/tasks/${id}`);
                    setInitialData(data);
                } catch (error) {
                    console.error("Error loading task:", error);
                    alert("Error loading task. You may not be authorized or the task does not exist.");
                    navigate('/');
                } finally {
                    setLoading(false);
                }
            };
            fetchTask();
        }
    }, [id, navigate]);

    const handleFormSubmit = async (taskData) => {
        try {
            if (id) {
                await API.put(`/tasks/${id}`, taskData);
            } else {
                await API.post('/tasks', taskData);
            }
            navigate('/');
        } catch (error) {
            console.error("Error saving task:", error);
            alert("Failed to save task. Check your authorization or inputs.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-100 px-4 py-12">

            <div className="max-w-3xl w-full bg-white p-10 sm:p-12 rounded-2xl shadow-3xl border border-gray-100 transform transition duration-500 ease-in-out hover:shadow-2xl">

                <header className="mb-8 pb-4 border-b-2 border-indigo-100">
                    <h2 className="text-4xl font-extrabold text-gray-800 text-center tracking-tight">
                        {id ? (
                            <>
                                ✏️ Edit Task
                                <span className="block text-base font-normal text-indigo-500 mt-1">Refine your existing work.</span>
                            </>
                        ) : (
                            <>
                                ➕ Create New Task
                                <span className="block text-base font-normal text-teal-500 mt-1">Start a fresh assignment.</span>
                            </>
                        )}
                    </h2>
                </header>

                {loading ? (
                    <div className="flex justify-center items-center py-10">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mr-3"></div>
                        <p className="text-xl text-indigo-600 font-medium">Loading task details...</p>
                    </div>
                ) : (
                    <TaskForm
                        onSubmit={handleFormSubmit}
                        initialData={initialData}
                    />
                )}
            </div>
        </div>
    );
};

export default CreateEditTask;