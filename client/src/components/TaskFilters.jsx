import React from 'react';
import { ArrowUpDown, Trash2 } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { setSortOrder, handleClearCompleted } from '../store/slice/taskSlice.js';

const TaskFilters = () => {
    const dispatch = useDispatch();
    const { sortOrder, tasks } = useSelector((state) => state.tasks);
    const completedTasksCount = tasks.filter(t => t.completed).length;

    return (
        <div className="flex items-center justify-between pb-4">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Tasks Grid View</p>

            <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-xl text-xs text-slate-600 dark:text-slate-300 shadow-xs">
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                    <select
                        value={sortOrder}
                        onChange={(e) => dispatch(setSortOrder(e.target.value))}
                        className="bg-transparent outline-none cursor-pointer font-medium"
                    >
                        <option value="newest" className="dark:bg-slate-900">Newest First</option>
                        <option value="oldest" className="dark:bg-slate-900">Oldest First</option>
                        <option value="asc" className="dark:bg-slate-900">Alphabetical (A-Z)</option>
                        <option value="desc" className="dark:bg-slate-900">Alphabetical (Z-A)</option>
                    </select>
                </div>

                {completedTasksCount > 0 && (
                    <button
                        onClick={() => dispatch(handleClearCompleted())}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-rose-600 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/50 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer"
                    >
                        <Trash2 className="w-3 h-3" />
                        <span>Clear({completedTasksCount})</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default TaskFilters;