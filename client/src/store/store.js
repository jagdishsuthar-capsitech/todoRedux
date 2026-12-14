import { configureStore } from '@reduxjs/toolkit';
import taskReducer from './slice/taskSlice.js';

export const store = configureStore({
    reducer: {
        tasks: taskReducer
    }
});