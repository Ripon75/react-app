import { FaHandHoldingDollar } from "react-icons/fa6";
import { GoPackage } from "react-icons/go";
import { FaUsers } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";

const Summary = () => {

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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

            <div
                className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-700 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Orders</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">1,245</p>
                    </div>

                    <div
                        className="w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 dark:text-pink-400">
                        <FaCartPlus />
                    </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                    <span className="text-emerald-500 flex items-center font-medium"><i
                            className="ph ph-trend-up mr-1"></i> 8.2%</span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
                </div>
            </div>

            <div
                className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-700 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Products</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">342</p>
                    </div>
                    <div
                        className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                        <GoPackage />
                    </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                    <span className="text-emerald-500 flex items-center font-medium"><i
                            className="ph ph-trend-up mr-1"></i> 24 new</span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">this week</span>
                </div>
            </div>

            <div
                className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-700 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Users</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">892</p>
                    </div>
                    <div
                        className="w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 dark:text-pink-400">
                        <FaUsers />
                    </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                    <span className="text-red-500 flex items-center font-medium"><i
                            className="ph ph-trend-down mr-1"></i> 1.5%</span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last week</span>
                </div>
            </div>
        </div>
    )
}

export default Summary;