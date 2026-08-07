import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hexagon, SignOut } from '@phosphor-icons/react';
import { useAuth } from '../../context/AuthContext';
import { menus } from './menu';
import Section from './Section';
import MenuItem from './MenuItem';
import SubMenu from './SubMenu';

const Sidebar = ({ isCollapsed, onExpand, onNavigate, className = '' }) => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [openMenu, setOpenMenu] = useState(null);

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    const toggleMenu = (title) => {
        setOpenMenu((current) => (current === title ? null : title));
    };

    return (
        <aside
            id="sidebar"
            className={`w-64 shrink-0 bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-dark-700 h-full flex flex-col transition-[width] duration-300 absolute md:relative z-30 -translate-x-full md:translate-x-0 glass-sidebar group${isCollapsed ? ' collapsed' : ''} ${className}`}
        >
            <div className="h-16 flex items-center justify-center sm:justify-start px-6 border-b border-gray-200 dark:border-dark-700 logo-container overflow-hidden shrink-0">
                <Hexagon size={32} weight="fill" className="text-primary-600 shrink-0" />
                <span className="ml-2 text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-primary-600 to-indigo-500 sidebar-text whitespace-nowrap hidden-on-collapse">
                    NexusAdmin
                </span>
            </div>

            <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1 custom-scrollbar">
                {menus.map((menu) => {
                    if (menu.section) {
                        return <Section key={menu.section} title={menu.section} />;
                    }

                    if (menu.children) {
                        return (
                            <SubMenu
                                key={menu.title}
                                menu={menu}
                                openMenu={openMenu}
                                toggleMenu={toggleMenu}
                                isCollapsed={isCollapsed}
                                onExpand={onExpand}
                                onNavigate={onNavigate}
                            />
                        );
                    }

                    return <MenuItem key={menu.path} menu={menu} onNavigate={onNavigate} />;
                })}

                <button
                    type="button"
                    onClick={handleLogout}
                    className="nav-item w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all hover-group text-red-500 hover:text-red-700 dark:hover:text-red-400"
                    title="Logout"
                >
                    <SignOut size={20} className="mr-3 shrink-0 item-icon text-red-500" />
                    <span className="sidebar-text whitespace-nowrap hidden-on-collapse">Logout</span>
                </button>
            </nav>

            <div className="p-4 border-t border-gray-200 dark:border-dark-700 overflow-hidden user-profile shrink-0"></div>
        </aside>
    );
};

export default Sidebar;
