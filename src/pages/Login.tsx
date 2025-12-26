import AuthNavbar from "@/auth/AuthNavbar"
import LoginCard from "@/auth/LoginCard"

export default function Login() {
    return (
        <div className="min-h-screen bg-slate-100">
            <AuthNavbar />

            <div className="flex justify-center px-4 pt-10">
                <LoginCard />
            </div>
        </div>
    )
}
