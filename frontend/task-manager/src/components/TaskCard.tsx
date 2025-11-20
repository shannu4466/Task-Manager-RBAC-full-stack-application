import { useNavigate } from 'react-router-dom';

const TaskCard = ({ task, onDelete, user }) => {
    const navigate = useNavigate();

    const canManage = user.role === 'admin' || user.id === task.createdBy;

    const getStatusClasses = (status) => {
        switch (status) {
            case 'completed':
                return 'bg-green-50 text-green-700 border-green-300 ring-1 ring-green-200';
            case 'in-progress':
                return 'bg-indigo-50 text-indigo-700 border-indigo-300 ring-1 ring-indigo-200';
            case 'pending':
            default:
                return 'bg-yellow-50 text-yellow-700 border-yellow-300 ring-1 ring-yellow-200';
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 transform transition duration-300 ease-in-out hover:shadow-xl hover:scale-[1.005] cursor-pointer">
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1 min-w-0 pr-4">
                    <h3 className="text-xl font-bold text-gray-900 break-words mb-1">
                        {task.title}
                    </h3>
                    <p className="text-gray-500 text-sm break-words">
                        {task.description}
                    </p>
                </div>

                <div className={`text-xs font-semibold uppercase py-1.5 px-3 rounded-full border shadow-sm ${getStatusClasses(task.status)} whitespace-nowrap tracking-wide`}>
                    {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center text-sm text-gray-500">
                <div className="mb-3 sm:mb-0">
                    <span className="text-xs font-medium text-gray-400 mr-2">CREATED BY:</span>
                    <span className="font-semibold text-gray-700">{task.createdByUsername || 'User ID ' + task.createdBy}</span>
                </div>

                {canManage && (
                    <div className="flex space-x-3">
                        {user.id === task.createdBy && (
                            <button
                                onClick={(e) => { e.stopPropagation(); navigate(`/task/${task.id}`); }}
                                className="flex items-center space-x-1 bg-indigo-500 text-white text-sm font-medium py-2 px-4 rounded-lg shadow-md hover:bg-indigo-600 transition duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                title="Edit Task"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zm-5.646 12.646a2 2 0 01-1.414 0l-4-4a2 2 0 010-2.828l.793-.793 2.828 2.828-2.828 2.828-.793.793zm8.485-8.485a1 1 0 00-1.414-1.414L10 10.586 10.586 10l-1.414 1.414 1.414 1.414 4.586-4.586z" />
                                </svg>
                                <span>Edit</span>
                            </button>
                        )}

                        <button
                            onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
                            className="flex items-center space-x-1 bg-red-500 text-white text-sm font-medium py-2 px-4 rounded-lg shadow-md hover:bg-red-600 transition duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                            title="Delete Task"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            <span>Delete</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskCard;