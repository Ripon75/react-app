import { NavLink } from 'react-router-dom';

const MenuItem = ({ menu, onNavigate }) => {
    const Icon = menu.icon;

    return (
        <NavLink
            to={menu.path}
            onClick={onNavigate}
            title={menu.title}
            className={({ isActive }) =>
                `nav-item flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all group${isActive ? ' active' : ''}`
            }
        >
            <Icon size={20} className="mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon" />
            <span className="sidebar-text whitespace-nowrap hidden-on-collapse">{menu.title}</span>
        </NavLink>
    );
};

export default MenuItem;
