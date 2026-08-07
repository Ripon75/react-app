import About from '../pages/About.jsx';
import Contact from '../pages/Contact.jsx';
import Login from '../pages/Login.jsx';
import GuestRoute from '../components/GuestRoute.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';

export const publicRoutes = [
    {
        path: '/login',
        Component: GuestRoute,
        children: [
            {
                index: true,
                Component: Login,
            },
        ],
    },
    {
        path: '/about',
        Component: ProtectedRoute,
        children: [
            {
                index: true,
                Component: About,
            },
        ],
    },
    {
        path: '/contact',
        Component: ProtectedRoute,
        children: [
            {
                index: true,
                Component: Contact,
            },
        ],
    },
];
