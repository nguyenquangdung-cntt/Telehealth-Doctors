import { createBrowserRouter } from "react-router-dom";
import DashboardPage from "../pages/dashboard/dashboard";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <p>Hello World</p>,
    },
    {
        path: "/dashboard",
        element: <DashboardPage />,
    }
]);