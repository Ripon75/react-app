import { NavLink, useLocation } from 'react-router-dom';
import { CaretDown } from '@phosphor-icons/react';

const isPathActive = (pathname, path) => {
    if (path === '/orders') {
        return pathname === '/orders';
    }

    return pathname === path || pathname.startsWith(`${path}/`);
};

const SubMenu = ({ menu, openMenu, toggleMenu, isCollapsed, onExpand, onNavigate }) => {
    const location = useLocation();
    const Icon = menu.icon;

    const isMenuOpen = () => {
        if (openMenu === menu.title) return true;

        return menu.children?.some((item) => isPathActive(location.pathname, item.path));
    };

    const open = isMenuOpen();

    const handleToggle = () => {
        if (isCollapsed) {
            onExpand();
        }
        toggleMenu(menu.title);
    };

    return (
        <div className="nav-group">
            <button
                type="button"
                className={`nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all group${open ? ' open' : ''}`}
                onClick={handleToggle}
                title={menu.title}
            >
                <div className="flex items-center">
                    <Icon size={20} className="mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon" />
                    <span className="sidebar-text whitespace-nowrap hidden-on-collapse">{menu.title}</span>
                </div>
                <CaretDown size={16} className="text-gray-400 transition-transform duration-200 hidden-on-collapse arrow-icon" />
            </button>
            <div className={`nav-submenu pl-11 pr-3 py-1 space-y-1${open ? ' expanded' : ''}`}>
                {menu.children.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/orders'}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `submenu-item block py-1.5 text-sm transition-colors${isActive ? ' text-primary-600 dark:text-primary-400 font-medium' : ' text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400'}`
                        }
                    >
                        {item.title}
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default SubMenu;
