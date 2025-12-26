import { Outlet} from "react-router-dom"
import Sidebar from "./Sidebar"
import MobileSidebar from "./MobileSidebar"

export default function AppLayout() {


    return (
        <div className="min-h-screen bg-slate-100">
            <div className="mx-auto min-h-screen md:flex">
                <div className="hidden md:block">
                    <Sidebar />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 border-b bg-white px-4 py-3 md:hidden">
                        <MobileSidebar />
                        <span className="font-semibold italic text-slate-800">
                            career path
                        </span>
                    </div>
                    <main className="px-4 py-5 md:px-8 md:py-6">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    )
}
