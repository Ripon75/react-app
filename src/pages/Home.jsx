import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const Home = () => {
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const location = useLocation();

    const toggleMobileSidebar = () => setMobileSidebarOpen((open) => !open);
    const toggleDesktopSidebar = () => setSidebarCollapsed((collapsed) => !collapsed);
    const closeMobileSidebar = () => setMobileSidebarOpen(false);

    useEffect(() => {
        if (window.innerWidth < 768) {
            setMobileSidebarOpen(false);
        }
    }, [location.pathname]);

    useEffect(() => {
        const html = document.documentElement;
        if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
    }, []);

    const toggleTheme = () => {
        const html = document.documentElement;
        html.classList.toggle('dark');
        localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
    };

    const sidebarClassName = mobileSidebarOpen
        ? 'translate-x-0'
        : '-translate-x-full md:translate-x-0';

    return (
        <div className="bg-gray-50 text-gray-900 dark:bg-dark-900 dark:text-gray-100 font-sans antialiased transition-colors duration-300 flex overflow-hidden h-screen">
            <Sidebar
                isCollapsed={sidebarCollapsed}
                onExpand={() => setSidebarCollapsed(false)}
                onNavigate={closeMobileSidebar}
                className={sidebarClassName}
            />

            <div
                id="sidebar-overlay"
                role="button"
                tabIndex={0}
                aria-label="Close sidebar"
                onClick={toggleMobileSidebar}
                onKeyDown={(e) => e.key === 'Enter' && toggleMobileSidebar()}
                className={`fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-10 md:hidden transition-opacity${mobileSidebarOpen ? ' opacity-100' : ' hidden opacity-0'}`}
            />

            <main className="flex-1 flex flex-col h-full relative overflow-hidden">
                <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white/70 dark:bg-dark-800/70 border-b border-gray-200 dark:border-dark-700 backdrop-blur-md z-10 sticky top-0">
                    <div className="flex items-center">
                        <button
                            id="mobile-menu-btn"
                            type="button"
                            onClick={toggleMobileSidebar}
                            className="md:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none p-2 rounded-md hover:bg-gray-100 dark:hover:bg-dark-700 transition"
                        >
                            <i className="ph ph-list text-2xl"></i>
                        </button>
                        <button
                            id="desktop-menu-btn"
                            type="button"
                            onClick={toggleDesktopSidebar}
                            className="hidden md:block text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none p-2 rounded-md hover:bg-gray-100 dark:hover:bg-dark-700 transition mr-2"
                        >
                            <i className="ph ph-sidebar-simple text-2xl"></i>
                        </button>
                        <div className="hidden sm:flex items-center ml-4"></div>
                    </div>

                    <div className="flex items-center space-x-3 sm:space-x-4">
                        <button
                            id="theme-toggle"
                            type="button"
                            onClick={toggleTheme}
                            className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                        >
                            <i className="ph ph-moon text-xl hidden dark:block"></i>
                            <i className="ph ph-sun text-xl block dark:hidden"></i>
                        </button>

                        <button className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors relative">
                            <i className="ph ph-bell text-xl"></i>
                            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-dark-800 rounded-full animate-pulse"></span>
                        </button>
                    </div>
                </header>

                <div
                    className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar bg-gray-50 dark:bg-dark-900"
                    id="view-container"
                >
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Home;
