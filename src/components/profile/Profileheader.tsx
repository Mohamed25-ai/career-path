import { Button } from "@/components/ui/button"
import { FaPen } from "react-icons/fa"
import { useNavigate } from "react-router-dom"

export default function Profileheader() {
    const navigate = useNavigate()
    return (
        <div className="flex items-start justify-between">
            <div>
                <h1 className="text-2xl font-semibold text-slate-900">Profile</h1>
                <p className="mt-2 text-sm text-slate-600">Manage your personal information</p>
            </div>
            <Button
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => navigate("/app/profile/edit")}
            >
                <FaPen className="mr-2" />
                Edit Profile
            </Button>
        </div>
    )
}
