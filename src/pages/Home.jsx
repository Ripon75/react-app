import InputField from '../components/InputField';
import SelectField from '../components/SelectField';
import { FaHandHoldingDollar } from "react-icons/fa6";

const Home = () => {
    return (
        <div className="bg-gray-50 text-gray-900 dark:bg-dark-900 dark:text-gray-100 font-sans antialiased transition-colors duration-300 flex overflow-hidden h-screen">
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

            <div id="sidebar-overlay"
                className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-10 hidden md:hidden transition-opacity opacity-0">
            </div>

            <main className="flex-1 flex flex-col h-full relative overflow-hidden">

                {/* Header */}
                <header
                    className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white/70 dark:bg-dark-800/70 border-b border-gray-200 dark:border-dark-700 backdrop-blur-md z-10 sticky top-0">
                    <div className="flex items-center">
                        <button id="mobile-menu-btn"
                            className="md:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none p-2 rounded-md hover:bg-gray-100 dark:hover:bg-dark-700 transition">
                            <i className="ph ph-list text-2xl"></i>
                        </button>
                        <button id="desktop-menu-btn" className="hidden md:block text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none p-2 rounded-md hover:bg-gray-100 dark:hover:bg-dark-700 transition mr-2">
                            <i className="ph ph-sidebar-simple text-2xl"></i>
                        </button>

                        {/* Search */}
                        <div className="hidden sm:flex items-center ml-4">
                            {/* <div className="relative">
                                <i
                                    className="ph ph-magnifying-glass absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                <input type="text" placeholder="Search..."
                                    className="pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-700 rounded-full text-sm bg-gray-50 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all w-64 dark:text-white placeholder-gray-400">
                            </div> */}
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 sm:space-x-4">
                        {/* Theme Toggle */}
                        <button id="theme-toggle"
                            className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors">
                            <i className="ph ph-moon text-xl hidden dark:block"></i>
                            <i className="ph ph-sun text-xl block dark:hidden"></i>
                        </button>

                        {/* Notifications */}
                        <button
                            className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors relative">
                            <i className="ph ph-bell text-xl"></i>
                            <span
                                className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-dark-800 rounded-full animate-pulse"></span>
                        </button>
                    </div>
                </header>

                {/* View Container */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar bg-gray-50 dark:bg-dark-900"
                    id="view-container">

                    {/* Dashboard View */}
                    <div id="view-dashboard" className="view-section animate-fade-in block">
                        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Dashboard Overview
                                </h1>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Welcome back, here's what's happening
                                    with your store today.</p>
                            </div>
                            <button
                                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center">
                                <i className="ph ph-download-simple mr-2"></i> Report
                            </button>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {/* Stat Card 1 */}
                            <div
                                className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-700 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Revenue</p>
                                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">$24,562</p>
                                    </div>
                                    <div
                                        className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">

                                        <FaHandHoldingDollar />
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center text-sm">
                                    <span className="text-emerald-500 flex items-center font-medium"><i
                                            className="ph ph-trend-up mr-1"></i> 12.5%</span>
                                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
                                </div>
                            </div>

                            {/* Stat Card 2 */}
                            <div
                                className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-700 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Orders</p>
                                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">1,245</p>
                                    </div>
                                    <div
                                        className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                                        <i className="ph ph-shopping-cart text-2xl"></i>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center text-sm">
                                    <span className="text-emerald-500 flex items-center font-medium"><i
                                            className="ph ph-trend-up mr-1"></i> 8.2%</span>
                                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
                                </div>
                            </div>

                            {/* Stat Card 3 */}
                            <div
                                className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-700 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Products</p>
                                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">342</p>
                                    </div>
                                    <div
                                        className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                                        <i className="ph ph-package text-2xl"></i>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center text-sm">
                                    <span className="text-emerald-500 flex items-center font-medium"><i
                                            className="ph ph-trend-up mr-1"></i> 24 new</span>
                                    <span className="text-gray-500 dark:text-gray-400 ml-2">this week</span>
                                </div>
                            </div>

                            {/* Stat Card 4 */}
                            <div
                                className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-700 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Users</p>
                                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">892</p>
                                    </div>
                                    <div
                                        className="w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 dark:text-pink-400">
                                        <i className="ph ph-users text-2xl"></i>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center text-sm">
                                    <span className="text-red-500 flex items-center font-medium"><i
                                            className="ph ph-trend-down mr-1"></i> 1.5%</span>
                                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last week</span>
                                </div>
                            </div>
                        </div>

                        {/* Recent Orders Chart/Table Mockup */}
                        <div
                            className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                            <div
                                className="px-6 py-5 border-b border-gray-100 dark:border-dark-700 flex justify-between items-center">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Orders</h2>
                                <a href="#"
                                    className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium">View
                                    All</a>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr
                                            className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium">Order ID</th>
                                            <th className="px-6 py-4 font-medium">Customer</th>
                                            <th className="px-6 py-4 font-medium">Date</th>
                                            <th className="px-6 py-4 font-medium">Amount</th>
                                            <th className="px-6 py-4 font-medium">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#ORD-001</td>
                                            <td className="px-6 py-4">Alex Johnson</td>
                                            <td className="px-6 py-4 text-gray-500">Oct 24, 2026</td>
                                            <td className="px-6 py-4 font-medium">$120.00</td>
                                            <td className="px-6 py-4"><span
                                                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Completed</span>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#ORD-002</td>
                                            <td className="px-6 py-4">Sarah Williams</td>
                                            <td className="px-6 py-4 text-gray-500">Oct 23, 2026</td>
                                            <td className="px-6 py-4 font-medium">$345.50</td>
                                            <td className="px-6 py-4"><span
                                                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">Processing</span>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#ORD-003</td>
                                            <td className="px-6 py-4">Michael Brown</td>
                                            <td className="px-6 py-4 text-gray-500">Oct 23, 2026</td>
                                            <td className="px-6 py-4 font-medium">$55.00</td>
                                            <td className="px-6 py-4"><span
                                                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Completed</span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Categories View */}
                    <div id="view-categories" className="view-section hidden animate-fade-in block">
                        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Categories</h1>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your product categories.</p>
                            </div>
                            <button onclick="openModal('category-modal')"
                                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center">
                                <i className="ph ph-plus mr-2"></i> Add Category
                            </button>
                        </div>

                        <div
                            className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                            <div className="p-4 border-b border-gray-100 dark:border-dark-700 flex justify-between items-center">
                                {/* <div className="relative w-full max-w-sm">
                                    <i
                                        className="ph ph-magnifying-glass absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                    <input type="text" placeholder="Search categories..."
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-700 rounded-lg text-sm bg-white dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all dark:text-white">
                                </div> */}
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr
                                            className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium w-16">ID</th>
                                            <th className="px-6 py-4 font-medium">Name</th>
                                            <th className="px-6 py-4 font-medium">Slug</th>
                                            <th className="px-6 py-4 font-medium">Status</th>
                                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 text-gray-500">1</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">Electronics</td>
                                            <td className="px-6 py-4 text-gray-500">electronics</td>
                                            <td className="px-6 py-4"><span
                                                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Active</span>
                                            </td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button
                                                    className="text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-300"><i
                                                        className="ph ph-pencil-simple text-lg"></i></button>
                                                <button
                                                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"><i
                                                        className="ph ph-trash text-lg"></i></button>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 text-gray-500">2</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">Clothing</td>
                                            <td className="px-6 py-4 text-gray-500">clothing</td>
                                            <td className="px-6 py-4"><span
                                                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Active</span>
                                            </td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button
                                                    className="text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-300"><i
                                                        className="ph ph-pencil-simple text-lg"></i></button>
                                                <button
                                                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"><i
                                                        className="ph ph-trash text-lg"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Brands View */}
                    <div id="view-brands" className="view-section hidden animate-fade-in block">
                        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Brands</h1>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage product brands and
                                    manufacturers.</p>
                            </div>
                            <button onclick="openModal('brand-modal')"
                                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center">
                                <i className="ph ph-plus mr-2"></i> Add Brand
                            </button>
                        </div>

                        {/* Brand Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {/* Brand Card */}
                            <div
                                className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 p-6 flex flex-col items-center justify-center hover:shadow-md transition-shadow relative group">
                                <div
                                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                                    <button
                                        className="w-8 h-8 rounded-full bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-colors"><i
                                            className="ph ph-pencil-simple"></i></button>
                                    <button
                                        className="w-8 h-8 rounded-full bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors"><i
                                            className="ph ph-trash"></i></button>
                                </div>
                                <div
                                    className="w-20 h-20 rounded-xl bg-gray-50 dark:bg-dark-900 flex items-center justify-center mb-4 text-3xl font-bold text-gray-300 dark:text-dark-700 border border-gray-200 dark:border-dark-700">
                                    A</div>
                                <h3 className="font-medium text-gray-900 dark:text-white text-lg">Apple</h3>
                                <p className="text-xs text-gray-500 mt-1">45 Products</p>
                            </div>

                            <div
                                className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 p-6 flex flex-col items-center justify-center hover:shadow-md transition-shadow relative group">
                                <div
                                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                                    <button
                                        className="w-8 h-8 rounded-full bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-colors"><i
                                            className="ph ph-pencil-simple"></i></button>
                                    <button
                                        className="w-8 h-8 rounded-full bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors"><i
                                            className="ph ph-trash"></i></button>
                                </div>
                                <div
                                    className="w-20 h-20 rounded-xl bg-gray-50 dark:bg-dark-900 flex items-center justify-center mb-4 text-3xl font-bold text-gray-300 dark:text-dark-700 border border-gray-200 dark:border-dark-700">
                                    S</div>
                                <h3 className="font-medium text-gray-900 dark:text-white text-lg">Samsung</h3>
                                <p className="text-xs text-gray-500 mt-1">32 Products</p>
                            </div>
                        </div>
                    </div>

                    {/* Products View */}
                    <div id="view-products" className="view-section hidden animate-fade-in block">
                        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Products</h1>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Add, edit or delete your products.</p>
                            </div>
                            <button onclick="openModal('product-modal')"
                                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center">
                                <i className="ph ph-plus mr-2"></i> Add Product
                            </button>
                        </div>

                        <div
                            className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                            <div
                                className="p-4 border-b border-gray-100 dark:border-dark-700 flex flex-col sm:flex-row gap-4 justify-between items-center">
                                {/* <div className="relative w-full sm:w-80">
                                    <i
                                        className="ph ph-magnifying-glass absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                    <input type="text" placeholder="Search products..."
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-700 rounded-lg text-sm bg-white dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all dark:text-white">
                                </div> */}
                                <div className="flex space-x-3 w-full sm:w-auto">
                                    <select
                                        className="px-4 py-2 border border-gray-300 dark:border-dark-700 rounded-lg text-sm bg-white dark:bg-dark-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
                                        <option>All Categories</option>
                                        <option>Electronics</option>
                                        <option>Clothing</option>
                                    </select>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr
                                            className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium w-64">Product</th>
                                            <th className="px-6 py-4 font-medium">Category</th>
                                            <th className="px-6 py-4 font-medium">Brand</th>
                                            <th className="px-6 py-4 font-medium">Price</th>
                                            <th className="px-6 py-4 font-medium">Stock</th>
                                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    {/* <div
                                                        className="h-10 w-10 flex-shrink-0 rounded-lg bg-gray-100 dark:bg-dark-900 overflow-hidden">
                                                        <img src="https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=150"
                                                            alt="" className="h-full w-full object-cover">
                                                    </div> */}
                                                    <div className="ml-4">
                                                        <div className="font-medium text-gray-900 dark:text-white">iPhone 14 Pro Max
                                                        </div>
                                                        <div className="text-gray-500 text-xs">SKU: IP14PM</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">Electronics</td>
                                            <td className="px-6 py-4 text-gray-500">Apple</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$1,099.00</td>
                                            <td className="px-6 py-4"><span
                                                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">45
                                                    in stock</span></td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button
                                                    className="text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-300"><i
                                                        className="ph ph-pencil-simple text-lg"></i></button>
                                                <button
                                                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"><i
                                                        className="ph ph-trash text-lg"></i></button>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div
                                                        className="h-10 w-10 flex-shrink-0 rounded-lg bg-gray-100 dark:bg-dark-900 border border-dashed border-gray-300 flex items-center justify-center">
                                                        <i className="ph ph-image text-gray-400"></i>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="font-medium text-gray-900 dark:text-white">Galaxy S23 Ultra
                                                        </div>
                                                        <div className="text-gray-500 text-xs">SKU: Gals23</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">Electronics</td>
                                            <td className="px-6 py-4 text-gray-500">Samsung</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$1,199.00</td>
                                            <td className="px-6 py-4"><span
                                                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">Low
                                                    stock (3)</span></td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button
                                                    className="text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-300"><i
                                                        className="ph ph-pencil-simple text-lg"></i></button>
                                                <button
                                                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"><i
                                                        className="ph ph-trash text-lg"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Submenu Scaffold Views */}
                    <div id="view-all-orders" className="view-section hidden animate-fade-in block">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">All Orders</h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and view all your orders.</p>
                        </div>
                        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium">Order ID</th>
                                            <th className="px-6 py-4 font-medium">Customer</th>
                                            <th className="px-6 py-4 font-medium">Date</th>
                                            <th className="px-6 py-4 font-medium">Total</th>
                                            <th className="px-6 py-4 font-medium">Status</th>
                                            <th className="px-6 py-4 font-medium text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#ORD-001</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-300">Alex Johnson</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">Oct 24, 2026</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$120.00</td>
                                            <td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Completed</span></td>
                                            <td className="px-6 py-4 text-right"><button className="text-primary-600 hover:text-primary-800 dark:text-primary-400"><i className="ph ph-eye text-lg"></i></button></td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#ORD-002</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-300">Sarah Williams</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">Oct 23, 2026</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$345.50</td>
                                            <td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">Processing</span></td>
                                            <td className="px-6 py-4 text-right"><button className="text-primary-600 hover:text-primary-800 dark:text-primary-400"><i className="ph ph-eye text-lg"></i></button></td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#ORD-003</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-300">Michael Brown</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">Oct 23, 2026</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$55.00</td>
                                            <td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Completed</span></td>
                                            <td className="px-6 py-4 text-right"><button className="text-primary-600 hover:text-primary-800 dark:text-primary-400"><i className="ph ph-eye text-lg"></i></button></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    
                    <div id="view-pending-orders" className="view-section hidden animate-fade-in block">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Pending Orders</h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Orders awaiting fulfillment.</p>
                        </div>
                        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium">Order ID</th>
                                            <th className="px-6 py-4 font-medium">Customer</th>
                                            <th className="px-6 py-4 font-medium">Date</th>
                                            <th className="px-6 py-4 font-medium">Status</th>
                                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#ORD-009</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-300">David Smith</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">Oct 25, 2026</td>
                                            <td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">Pending</span></td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button className="text-emerald-500 hover:text-emerald-700 dark:text-emerald-400" title="Approve"><i className="ph ph-check-circle text-lg"></i></button>
                                                <button className="text-red-500 hover:text-red-700 dark:text-red-400" title="Cancel"><i className="ph ph-x-circle text-lg"></i></button>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#ORD-010</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-300">Emma Watson</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">Oct 25, 2026</td>
                                            <td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">Pending</span></td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button className="text-emerald-500 hover:text-emerald-700 dark:text-emerald-400" title="Approve"><i className="ph ph-check-circle text-lg"></i></button>
                                                <button className="text-red-500 hover:text-red-700 dark:text-red-400" title="Cancel"><i className="ph ph-x-circle text-lg"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    
                    <div id="view-invoices" className="view-section hidden animate-fade-in block">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Invoices</h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Billing and invoices.</p>
                        </div>
                        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium">Invoice ID</th>
                                            <th className="px-6 py-4 font-medium">Order ID</th>
                                            <th className="px-6 py-4 font-medium">Amount</th>
                                            <th className="px-6 py-4 font-medium">Status</th>
                                            <th className="px-6 py-4 font-medium text-right">Download</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">INV-8921</td>
                                            <td className="px-6 py-4 text-primary-600 dark:text-primary-400">#ORD-001</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$120.00</td>
                                            <td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Paid</span></td>
                                            <td className="px-6 py-4 text-right"><button className="text-gray-500 hover:text-primary-600 dark:hover:text-primary-400"><i className="ph ph-download-simple text-lg"></i></button></td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">INV-8922</td>
                                            <td className="px-6 py-4 text-primary-600 dark:text-primary-400">#ORD-002</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$345.50</td>
                                            <td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">Unpaid</span></td>
                                            <td className="px-6 py-4 text-right"><button className="text-gray-500 hover:text-primary-600 dark:hover:text-primary-400"><i className="ph ph-download-simple text-lg"></i></button></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    
                    <div id="view-customer-list" className="view-section hidden animate-fade-in block">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Customer List</h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your customers.</p>
                        </div>
                        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium">Customer</th>
                                            <th className="px-6 py-4 font-medium">Email</th>
                                            <th className="px-6 py-4 font-medium">Orders</th>
                                            <th className="px-6 py-4 font-medium">Total Spent</th>
                                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4">
                                                {/* <div className="flex items-center">
                                                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="" className="w-8 h-8 rounded-full">
                                                    <span className="ml-3 font-medium text-gray-900 dark:text-white">Alex Johnson</span>
                                                </div> */}
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">alex@example.com</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">12</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$1,240.00</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button className="text-primary-600 hover:text-primary-800 dark:text-primary-400"><i className="ph ph-pencil-simple text-lg"></i></button>
                                                <button className="text-red-500 hover:text-red-700 dark:text-red-400"><i className="ph ph-trash text-lg"></i></button>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4">
                                                {/* <div className="flex items-center">
                                                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026704e" alt="" className="w-8 h-8 rounded-full">
                                                    <span className="ml-3 font-medium text-gray-900 dark:text-white">Sarah Williams</span>
                                                </div> */}
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">sarah@example.com</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">5</td>
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">$845.50</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button className="text-primary-600 hover:text-primary-800 dark:text-primary-400"><i className="ph ph-pencil-simple text-lg"></i></button>
                                                <button className="text-red-500 hover:text-red-700 dark:text-red-400"><i className="ph ph-trash text-lg"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    
                    <div id="view-reviews" className="view-section hidden animate-fade-in block">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Reviews</h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Customer reviews and feedback.</p>
                        </div>
                        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium">Product</th>
                                            <th className="px-6 py-4 font-medium">Customer</th>
                                            <th className="px-6 py-4 font-medium">Rating</th>
                                            <th className="px-6 py-4 font-medium">Review</th>
                                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">iPhone 14 Pro Max</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-300">Alex Johnson</td>
                                            <td className="px-6 py-4">
                                                <div className="flex text-amber-400">
                                                    <i className="ph ph-star-fill"></i><i className="ph ph-star-fill"></i><i className="ph ph-star-fill"></i><i className="ph ph-star-fill"></i><i className="ph ph-star-fill"></i>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400 max-w-xs truncate">"Excellent phone, the camera is amazing!"</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button className="text-primary-600 hover:text-primary-800 dark:text-primary-400"><i className="ph ph-pencil-simple text-lg"></i></button>
                                                <button className="text-red-500 hover:text-red-700 dark:text-red-400"><i className="ph ph-trash text-lg"></i></button>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">Galaxy S23 Ultra</td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-300">Michael Brown</td>
                                            <td className="px-6 py-4">
                                                <div className="flex text-amber-400">
                                                    <i className="ph ph-star-fill"></i><i className="ph ph-star-fill"></i><i className="ph ph-star-fill"></i><i className="ph ph-star-fill"></i><i className="ph ph-star text-gray-300 dark:text-gray-600"></i>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400 max-w-xs truncate">"Great device but battery life could be better."</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button className="text-primary-600 hover:text-primary-800 dark:text-primary-400"><i className="ph ph-pencil-simple text-lg"></i></button>
                                                <button className="text-red-500 hover:text-red-700 dark:text-red-400"><i className="ph ph-trash text-lg"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>
            </main>

            {/* Category Modal */}
            <div id="category-modal" className="fixed inset-0 z-50 hidden opacity-0 transition-opacity">
                <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" onclick="closeModal('category-modal')"></div>
                <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
                    <div
                        className="relative bg-white dark:bg-dark-800 rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-lg w-full scale-95 modal-content">
                        <div className="px-6 py-4 border-b border-gray-200 dark:border-dark-700 flex justify-between items-center">
                            <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Add New Category</h3>
                            <button onclick="closeModal('category-modal')"
                                className="text-gray-400 hover:text-gray-500 focus:outline-none">
                                <i className="ph ph-x text-xl"></i>
                            </button>
                        </div>
                        <div className="px-6 py-5">
                            <form>
                                <div className="space-y-4">
                                    <InputField
                                        label="Name"
                                        name="name"
                                        placeholder="e.g. Electronics"
                                    />

                                    <InputField
                                        label="Slug"
                                        name="slug"
                                        placeholder="e.g. electronics"
                                    />

                                    <SelectField
                                        label="Status"
                                        name="status"
                                        options={[
                                            { value: 'active', label: 'Active' },
                                            { value: 'inactive', label: 'Inactive' },
                                        ]}
                                    />
                                </div>
                            </form>
                        </div>
                        <div
                            className="px-6 py-4 border-t border-gray-200 dark:border-dark-700 flex justify-end space-x-3 bg-gray-50 dark:bg-dark-800/50">
                            <button onclick="closeModal('category-modal')"
                                className="px-4 py-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-dark-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 transition-colors">Cancel</button>
                            <button
                                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium shadow-sm transition-colors">Save
                                Category</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Home;