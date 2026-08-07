const ReviewsPage = () => (
    <div className="view-section animate-fade-in block">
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
                                                    <i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i>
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
                                                    <i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph ph-star text-gray-300 dark:text-gray-600"></i>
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
);

export default ReviewsPage;
