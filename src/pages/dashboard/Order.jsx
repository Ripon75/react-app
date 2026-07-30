const Order = () => {
    return (
        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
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
    )
}

export default Order;