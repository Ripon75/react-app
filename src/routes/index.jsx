import { createBrowserRouter } from 'react-router-dom';

import { dashboardRoute } from './dashboard.routes';
import { publicRoutes } from './public.routes';

const router = createBrowserRouter([
    dashboardRoute,
    ...publicRoutes,
]);

export default router;
