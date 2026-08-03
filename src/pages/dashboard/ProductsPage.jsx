const ProductsPage = () => (
    <div className="view-section animate-fade-in block">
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
);

export default ProductsPage;
