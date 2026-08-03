const CustomersPage = () => (
    <div className="view-section animate-fade-in block">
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
);

export default CustomersPage;
