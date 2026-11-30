import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";
import type { ReactNode } from "react";

import "./App.css";

import Login from "@/pages/Auth/Login.tsx";
import Register from "@/pages/Auth/Register.tsx";
import Dashboard from "@/pages/Dashboard/Dashboard.tsx";

function ProtectedRoute() {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return <Dashboard />;
}

function GuestRoute({ children }: { children : ReactNode } ) {
    const token = localStorage.getItem("token");

    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/login" replace />,
    },
    {
        path: "/login",
        element: (
            <GuestRoute>
                <Login />
            </GuestRoute>
        ),
    },
    {
        path: "/register",
        element: (
            <GuestRoute>
                <Register />
            </GuestRoute>
        ),
    },
    {
        path: "/dashboard",
        element: <ProtectedRoute />,
    },
    {
        path: "*",
        element: <Navigate to="/login" replace />,
    },

]);

function App() {
    return <RouterProvider router={router} />;
}



export default App;