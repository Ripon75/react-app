const Sidebar = () => {
    return (
        <aside id="sidebar"
            className="w-64 flex-shrink-0 bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-dark-700 h-full flex flex-col transition-[width] duration-300 absolute md:relative z-30 -translate-x-full md:translate-x-0 glass-sidebar group">
            <div className="h-16 flex items-center justify-center sm:justify-start px-6 border-b border-gray-200 dark:border-dark-700 logo-container overflow-hidden shrink-0">
                <i className="ph ph-hexagon-fill text-primary-600 text-3xl shrink-0"></i>
                <span className="ml-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-500 sidebar-text whitespace-nowrap hidden-on-collapse">NexusAdmin</span>
            </div>

            <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1 custom-scrollbar">
                <a href="#" data-view="dashboard"
                    className="nav-item active flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all group" title="Dashboard">
                    <i className="ph ph-squares-four text-xl mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon"></i>
                    <span className="sidebar-text whitespace-nowrap hidden-on-collapse">Dashboard</span>
                </a>

                <div className="pt-4 pb-1 section-title">
                    <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider sidebar-text whitespace-nowrap">Catalog</p>
                    <div className="hidden collapse-dots text-gray-400 text-center"><i className="ph ph-dots-three text-xl"></i></div>
                </div>

                <a href="#" data-view="categories"
                    className="nav-item flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all group" title="Categories">
                    <i className="ph ph-folders text-xl mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon"></i>
                    <span className="sidebar-text whitespace-nowrap hidden-on-collapse">Categories</span>
                </a>
                <a href="#" data-view="brands"
                    className="nav-item flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all group" title="Brands">
                    <i className="ph ph-tag text-xl mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon"></i>
                    <span className="sidebar-text whitespace-nowrap hidden-on-collapse">Brands</span>
                </a>
                <a href="#" data-view="products"
                    className="nav-item flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all group" title="Products">
                    <i className="ph ph-package text-xl mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon"></i>
                    <span className="sidebar-text whitespace-nowrap hidden-on-collapse">Products</span>
                </a>

                <div className="pt-4 pb-1 section-title">
                    <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider sidebar-text whitespace-nowrap">Sales</p>
                    <div className="hidden collapse-dots text-gray-400 text-center"><i className="ph ph-dots-three text-xl"></i></div>
                </div>

                <div className="nav-group">
                    <button className="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all group" onclick="toggleSubmenu(this)" title="Orders & Invoices">
                        <div className="flex items-center">
                            <i className="ph ph-shopping-cart text-xl mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon"></i>
                            <span className="sidebar-text whitespace-nowrap hidden-on-collapse">Orders & Invoices</span>
                        </div>
                        <i className="ph ph-caret-down text-gray-400 transition-transform duration-200 hidden-on-collapse arrow-icon"></i>
                    </button>
                    <div className="nav-submenu pl-11 pr-3 py-1 space-y-1">
                        <a href="#" data-view="all-orders" className="submenu-item block py-1.5 text-sm text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">All Orders</a>
                        <a href="#" data-view="pending-orders" className="submenu-item block py-1.5 text-sm text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">Pending</a>
                        <a href="#" data-view="invoices" className="submenu-item block py-1.5 text-sm text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">Invoices</a>
                    </div>
                </div>
                
                <div className="nav-group">
                    <button className="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all group" onclick="toggleSubmenu(this)" title="Customers">
                        <div className="flex items-center">
                            <i className="ph ph-users text-xl mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon"></i>
                            <span className="sidebar-text whitespace-nowrap hidden-on-collapse">Customers</span>
                        </div>
                        <i className="ph ph-caret-down text-gray-400 transition-transform duration-200 hidden-on-collapse arrow-icon"></i>
                    </button>
                    <div className="nav-submenu pl-11 pr-3 py-1 space-y-1">
                        <a href="#" data-view="customer-list" className="submenu-item block py-1.5 text-sm text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">Customer List</a>
                        <a href="#" data-view="reviews" className="submenu-item block py-1.5 text-sm text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">Reviews</a>
                    </div>
                </div>

                <div className="pt-4 pb-1 section-title">
                    <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider sidebar-text whitespace-nowrap">Settings</p>
                    <div className="hidden collapse-dots text-gray-400 text-center"><i className="ph ph-dots-three text-xl"></i></div>
                </div>
                <a href="#" className="nav-item flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all hover-group" title="System Settings">
                    <i className="ph ph-gear text-xl mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon"></i>
                    <span className="sidebar-text whitespace-nowrap hidden-on-collapse">System Settings</span>
                </a>
                <a href="login.html" className="nav-item flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all hover-group text-red-500 hover:text-red-700 dark:hover:text-red-400" title="Logout">
                    <i className="ph ph-sign-out text-xl mr-3 shrink-0 group-hover:scale-110 transition-transform item-icon text-red-500"></i>
                    <span className="sidebar-text whitespace-nowrap hidden-on-collapse">Logout</span>
                </a>
            </nav>

            <div className="p-4 border-t border-gray-200 dark:border-dark-700 overflow-hidden user-profile shrink-0">
                {/* <div className="flex items-center">
                    <img src="https://i.pravatar.cc/150?u=admin" alt="User"
                        className="w-10 h-10 rounded-full ring-2 ring-primary-500 shrink-0 object-cover user-avatar">
                    <div className="ml-3 sidebar-text whitespace-nowrap hidden-on-collapse">
                        <p className="text-sm font-medium">Ripon Admin</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Super Admin</p>
                    </div>
                </div> */}
            </div>
        </aside>
    )
}

export default Sidebar;