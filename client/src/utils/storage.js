const TASKS_KEY = 'taskfy_tasks';
const THEME_KEY = 'taskfy_theme';

// Load tasks from storage
export const loadTasks = () => {
    try {
        const saved = localStorage.getItem(TASKS_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (error) {
        console.error("Failed to load tasks from localStorage:", error);
    }
    return []; 
};

// Save tasks to storage
export const saveTasks = (tasks) => {
    try {
        localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error("Failed to save tasks to localStorage:", error);
    }
};

// Load theme from storage
export const loadTheme = () => {
    try {
        return localStorage.getItem(THEME_KEY) || 'light';
    } catch (error) {
        console.error("Failed to load theme from localStorage:", error);
        return 'light';
    }
};

// Save theme to storage
export const saveTheme = (theme) => {
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
        console.error("Failed to save theme to localStorage:", error);
    }
};