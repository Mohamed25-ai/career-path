import EducationItem from "./EducationItem"
import { useProfile } from "@/features/profile/profile.store"

export default function EducationCard() {
    const { profile } = useProfile()
    return (
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 ">Education</h3>
            <div className="mt-5 space-y-6">
                {profile.education.map((e) => (
                    <EducationItem key={e.id} title={e.title} subtitle={e.subtitle} date={e.date} />
                ))}
            </div>
        </div>
    )
}
