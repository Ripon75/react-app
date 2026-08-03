import {
    House,
    Folders,
    Tag,
    Package,
    ShoppingCart,
    Users,
    Gear,
} from '@phosphor-icons/react';

export const menus = [
    {
        title: 'Dashboard',
        icon: House,
        path: '/dashboard',
    },

    {
        section: 'Catalog',
    },

    {
        title: 'Categories',
        icon: Folders,
        path: '/categories',
    },

    {
        title: 'Brands',
        icon: Tag,
        path: '/brands',
    },

    {
        title: 'Products',
        icon: Package,
        path: '/products',
    },

    {
        section: 'Sales',
    },

    {
        title: 'Orders & Invoices',
        icon: ShoppingCart,
        children: [
            {
                title: 'All Orders',
                path: '/orders',
            },
            {
                title: 'Pending',
                path: '/orders/pending',
            },
            {
                title: 'Invoices',
                path: '/invoices',
            },
        ],
    },

    {
        title: 'Customers',
        icon: Users,
        children: [
            {
                title: 'Customer List',
                path: '/customers',
            },
            {
                title: 'Reviews',
                path: '/reviews',
            },
        ],
    },

    {
        section: 'Settings',
    },

    {
        title: 'System Settings',
        icon: Gear,
        path: '/settings',
    },
];
