import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, initialData = {} }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('pending');

    useEffect(() => {
        if (initialData.title) {
            setTitle(initialData.title);
            setDescription(initialData.description);
            setStatus(initialData.status);
        } else {
            setTitle('');
            setDescription('');
            setStatus('pending');
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ title, description, status });
    };

    const isEditing = initialData.id;
    const buttonText = isEditing ? 'Save Changes' : 'Create New Task';

    const buttonColor = isEditing
        ? 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
        : 'bg-teal-600 hover:bg-teal-700 focus:ring-teal-500';

    const focusRingColor = isEditing ? 'focus:ring-indigo-500 focus:border-indigo-500' : 'focus:ring-teal-500 focus:border-teal-500';

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto p-8 bg-white rounded-2xl shadow-xl border border-gray-100">

            <div className="space-y-4">
                <input
                    type="text"
                    placeholder="Task Title (e.g., Deploy v2.0 to Production)"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className={`w-full px-5 py-3 border border-gray-300 rounded-xl placeholder-gray-400 text-gray-900 font-medium focus:outline-none focus:ring-2 ${focusRingColor} transition duration-200 ease-in-out hover:border-gray-400`}
                />

                <textarea
                    placeholder="Provide a detailed description of the task requirements and goals."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="5"
                    className={`w-full px-5 py-3 border border-gray-300 rounded-xl placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 ${focusRingColor} transition duration-200 ease-in-out hover:border-gray-400`}
                />
            </div>

            <div className="relative">
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className={`block appearance-none w-full px-5 py-3 border border-gray-300 bg-white text-gray-700 rounded-xl focus:outline-none focus:ring-2 ${focusRingColor} transition duration-200 ease-in-out hover:border-gray-400 cursor-pointer`}
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.586 7.071 7.657 5.657 9.071z" />
                    </svg>
                </div>
            </div>

            <button
                type="submit"
                className={`w-full py-3 px-4 border border-transparent text-lg font-semibold rounded-xl text-white shadow-md ${buttonColor} focus:outline-none focus:ring-3 focus:ring-offset-2 transition duration-300 ease-in-out transform hover:-translate-y-0.5`}
            >
                {buttonText}
            </button>
        </form>
    );
};

export default TaskForm;