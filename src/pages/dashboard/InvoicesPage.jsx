const InvoicesPage = () => (
    <div className="view-section animate-fade-in block">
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
);

export default InvoicesPage;
