export default function AuthNavbar() {
    return (
        <header className="flex items-center justify-between px-6 py-4">
            <span className="text-lg font-semibold ">career path</span>

            <nav className="flex gap-6 text-sm text-slate-600">
                <a href="#" className="hover:text-blue-600">login</a>
                <a href="#" className="hover:text-blue-600">about</a>
                <a href="#" className="hover:text-blue-600">Sign in</a>
            </nav>
        </header>
    )
}
