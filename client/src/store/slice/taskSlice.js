import { createSlice } from '@reduxjs/toolkit';
import { loadTasks, saveTasks, loadTheme, saveTheme } from '../../utils/storage.js';

const initialState = {
    tasks: loadTasks(),
    theme: loadTheme(),
    filter: 'all',
    sortOrder: 'newest',
    searchQuery: '',
    isSidebarOpen: false,
    isModalOpen: false,
    toast: null,
    editingId: null,
    formData: {
        title: '',
        description: '',
        priority: 'medium',
        category: 'Work',
        dueDate: ''
    }
};

export const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        setTheme: (state, action) => {
            state.theme = action.payload;
            saveTheme(state.theme);
        },
        toggleTheme: (state) => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            saveTheme(state.theme);
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        setSortOrder: (state, action) => {
            state.sortOrder = action.payload;
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setIsSidebarOpen: (state, action) => {
            state.isSidebarOpen = action.payload !== undefined ? action.payload : !state.isSidebarOpen;
        },
        setIsModalOpen: (state, action) => {
            state.isModalOpen = action.payload;
        },
        setToast: (state, action) => {
            state.toast = action.payload;
        },
        setFormData: (state, action) => {
            state.formData = { ...state.formData, ...action.payload };
        },
        openCreateModal: (state) => {
            state.editingId = null;
            state.formData = {
                title: '',
                description: '',
                priority: 'medium',
                category: 'Work',
                dueDate: ''
            };
            state.isModalOpen = true;
        },
        handleEditClick: (state, action) => {
            const task = action.payload;
            if (task.completed) return;
            state.editingId = task.id;
            state.formData = {
                title: task.title || '',
                description: task.description || '',
                priority: task.priority || 'medium',
                category: task.category || 'Work',
                dueDate: task.dueDate || ''
            };
            state.isModalOpen = true;
        },
        handleSubmitTask: (state) => {
            if (!state.formData.title.trim()) return;

            const now = Date.now();
            if (state.editingId !== null) {
                state.tasks = state.tasks.map(t => t.id === state.editingId ? {
                    ...t,
                    ...state.formData,
                    title: state.formData.title.trim(),
                    description: state.formData.description.trim(),
                    updatedAt: now
                } : t);
                state.toast = 'Task updated successfully!';
            } else {
                const newTask = {
                    id: now.toString(),
                    ...state.formData,
                    title: state.formData.title.trim(),
                    description: state.formData.description.trim(),
                    completed: false,
                    dueDate: state.formData.dueDate || new Date().toISOString().split('T')[0],
                    createdAt: now,
                    updatedAt: null
                };
                state.tasks = [newTask, ...state.tasks];
                state.toast = 'Task created successfully!';
            }
            saveTasks(state.tasks);
            state.isModalOpen = false;
        },
        toggleComplete: (state, action) => {
            const id = action.payload;
            state.tasks = state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
            saveTasks(state.tasks);
            state.toast = 'Task status updated';
        },
        handleDelete: (state, action) => {
            const id = action.payload;
            state.tasks = state.tasks.filter(t => t.id !== id);
            saveTasks(state.tasks);
            state.toast = 'Task deleted';
        },
        handleClearCompleted: (state) => {
            state.tasks = state.tasks.filter(t => !t.completed);
            saveTasks(state.tasks);
            state.toast = 'Cleared completed tasks';
        }
    }
});

export const {
    setTheme, toggleTheme, setFilter, setSortOrder, setSearchQuery, setIsSidebarOpen, setIsModalOpen, setToast, setFormData,
    openCreateModal, handleEditClick, handleSubmitTask, toggleComplete, handleDelete, handleClearCompleted
} = taskSlice.actions;

export default taskSlice.reducer;