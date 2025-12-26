import { useNavigate } from "react-router-dom"
import SidebarItem from "./SidebarItem"
import { FaTachometerAlt, FaUser, FaUpload, FaChartLine, FaCog, FaSignOutAlt } from "react-icons/fa"
type SidebarProps = {
    onNavigate?: () => void
}

export default function Sidebar({ onNavigate }: SidebarProps) {
    const navigate = useNavigate();
    function handleLogout() {
        navigate("/login", { replace: true });
        onNavigate?.();
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
    }


    return (
        <aside className="flex w-65 flex-col  bg-white sticky top-0 h-screen">
            <div className="px-4 py-4 text-xl font-semibold italic">career path</div>
            <nav className="flex flex-col gap-2 px-3">
                <SidebarItem to="/app/dashboard" icon={FaTachometerAlt} label="Dashboard" onClick={onNavigate} />
                <SidebarItem to="/app/profile" icon={FaUser} label="Profile" onClick={onNavigate} />
                <SidebarItem to="/app/upload-cv" icon={FaUpload} label="Upload CV" onClick={onNavigate} />
                <SidebarItem to="/app/career-path" icon={FaChartLine} label="Career Path" onClick={onNavigate} />
                <SidebarItem to="/app/settings" icon={FaCog} label="Settings" onClick={onNavigate} />
            </nav>
            <button
                type="button"
                onClick={handleLogout}
                className="mt-auto flex items-center gap-3 px-6 py-4 text-red-600 hover:bg-red-50"
            >
                <FaSignOutAlt size={18} />
                <span className="font-medium">Logout</span>
            </button>
        </aside>
    )
}
