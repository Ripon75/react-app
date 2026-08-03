import Summary from './Summary';
import Order from './Order';

const DashboardPage = () => (
    <div className="view-section animate-fade-in block">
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
                        <Summary />

                        {/* Recent Orders Chart/Table Mockup */}
                        <Order />
    </div>
);

export default DashboardPage;
