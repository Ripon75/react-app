import { Navigate } from 'react-router-dom';

import ProtectedRoute from '../components/ProtectedRoute.jsx';
import Home from '../pages/Home.jsx';
import DashboardPage from '../pages/dashboard/DashboardPage.jsx';
import CategoriesPage from '../pages/dashboard/CategoriesPage.jsx';
import BrandsPage from '../pages/dashboard/BrandsPage.jsx';
import ProductsPage from '../pages/dashboard/ProductsPage.jsx';
import OrdersPage from '../pages/dashboard/OrdersPage.jsx';
import PendingOrdersPage from '../pages/dashboard/PendingOrdersPage.jsx';
import InvoicesPage from '../pages/dashboard/InvoicesPage.jsx';
import CustomersPage from '../pages/dashboard/CustomersPage.jsx';
import ReviewsPage from '../pages/dashboard/ReviewsPage.jsx';
import SettingsPage from '../pages/dashboard/SettingsPage.jsx';

export const dashboardRoute = {
    path: '/',
    Component: ProtectedRoute,
    children: [
        {
            Component: Home,
            children: [
                {
                    index: true,
                    element: <Navigate to="/dashboard" replace />,
                },
                {
                    path: 'dashboard',
                    Component: DashboardPage,
                },
                {
                    path: 'categories',
                    Component: CategoriesPage,
                },
                {
                    path: 'brands',
                    Component: BrandsPage,
                },
                {
                    path: 'products',
                    Component: ProductsPage,
                },
                {
                    path: 'orders',
                    Component: OrdersPage,
                },
                {
                    path: 'orders/pending',
                    Component: PendingOrdersPage,
                },
                {
                    path: 'invoices',
                    Component: InvoicesPage,
                },
                {
                    path: 'customers',
                    Component: CustomersPage,
                },
                {
                    path: 'reviews',
                    Component: ReviewsPage,
                },
                {
                    path: 'settings',
                    Component: SettingsPage,
                },
            ],
        },
    ],
};
