// src/components/auth/ProtectedRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom"

type ProtectedRouteProps = {
    redirectTo?: string
    children?: React.ReactNode
}

export default function ProtectedRoute({
    redirectTo = "/login",
    children,
}: ProtectedRouteProps) {
    const location = useLocation()
    const token = localStorage.getItem("auth_token")

    if (!token) {
        return (
            <Navigate
                to={redirectTo}
                replace
                state={{ from: location.pathname + location.search }}
            />
        )
    }
    return children ? <>{children}</> : <Outlet />
}
