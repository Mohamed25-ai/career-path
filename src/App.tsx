import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import AppLayout from "./layout/AppLayout"
import Login from "./pages/Login"
import DashboardPage from "./pages/DashboardPage"
import ProfilePage from "./pages/ProfilePage"
import UploadCvPage from "./pages/UploadCvPage"
import CareerPathPage from "./pages/CareerPathPage"
import SettingsPage from "./pages/SettingsPage"
import { ProfileProvider } from "./features/profile/profile.store"
import EditProfilePage from "./pages/EditProfilePage"
import ProtectedRoute from "./services/apis/Auth/ProtectedRoute"

function RouteError() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Something crashed in this route.</h2>
      <p>Open console to see the error.</p>
    </div>
  )
}

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/login" replace />, errorElement: <RouteError /> },
  { path: "/login", element: <Login />, errorElement: <RouteError /> },
  {
    path: "/app",
    element: <ProtectedRoute>
      <AppLayout />
    </ProtectedRoute>,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Navigate to="profile" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "profile", element: <ProfilePage /> },
      { path: "profile/edit", element: <EditProfilePage /> },
      { path: "upload-cv", element: <UploadCvPage /> },
      { path: "career-path", element: <CareerPathPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
  { path: "*", element: <Navigate to="/login" replace />, errorElement: <RouteError /> },
])

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

export default function App() {

  
  return (
    <QueryClientProvider client={queryClient}>
      <ProfileProvider>
        <RouterProvider router={router} />
      </ProfileProvider>
    </QueryClientProvider>
  )
}
