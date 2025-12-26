import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa"
import { useProfile } from "@/features/profile/profile.store"

export default function ProfileInfoCard() {
    const { profile } = useProfile()
    const initials = profile.fullName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase())
        .join("")

    return (
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-start gap-5">

                {profile.avatarUrl ? (
                    <img
                        src={profile.avatarUrl}
                        alt="Profile"
                        className="h-14 w-14 rounded-full object-cover"
                    />
                ) : (
                    <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-600 text-white">
                        <span className="text-lg font-semibold ">{initials || "U"}</span>
                    </div>
                )}

                <div className="flex-1">
                    <h2 className="text-base font-semibold text-slate-900 ">{profile.fullName}</h2>
                    <p className="mt-1 text-sm text-slate-600">{profile.bio}</p>

                    <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-700 sm:grid-cols-2">
                        <div className="flex items-center gap-3">
                            <span className="text-blue-600"><FaEnvelope /></span>
                            <span className="break-all">{profile.email}</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-blue-600"><FaPhoneAlt /></span>
                            <span>{profile.phone}</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-blue-600"><FaMapMarkerAlt /></span>
                            <span>{profile.location}</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-blue-600"><FaCalendarAlt /></span>
                            <span>{profile.dob}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
