import React, { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { useSelector } from 'react-redux';

export default function App() {

    const { theme } = useSelector((state) => state.tasks);

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    return (
        <>
            <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden transition-colors duration-200">
                {/* Sidebar */}
                <Sidebar />

                {/* Content */}
                <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                    <Navbar />
                    <main className="flex-1 overflow-y-auto">
                        <Hero />
                    </main>
                </div>
            </div>
        </>
    );
}