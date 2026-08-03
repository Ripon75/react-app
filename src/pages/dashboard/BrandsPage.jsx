const BrandsPage = () => (
    <div className="view-section animate-fade-in block">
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
);

export default BrandsPage;
