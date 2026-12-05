import { createBrowserRouter } from "react-router-dom";
import Dashboard from "../components/Dashboard";
import Signup from "../components/Signup";
import Signin from "../components/Signin";
import RootLayout from "../components/RootLayout";
import { NotFoundPage, RouteErrorPage } from "../components/ErrorPage";
import UserProfile from "../components/UserProfile";
import ProtectedRoute from "./Protectedroute";
import AdminProtectedRoute from "./AdminProtectedRoute";

const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        ErrorBoundary: RouteErrorPage,
        children: [
            {
                index: true,
                Component: Dashboard
            },
            {
                path: "adminpanel",
                Component: AdminProtectedRoute
            },
            {
                path: "signup",
                Component: Signup
            },
            {
                path: "signin",
                Component: Signin
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: "profile",
                        Component: UserProfile
                    }
                ]
                
            },
            {
                path: "*",
                Component: NotFoundPage
            }
        ]
    }
])

export default router;