import SkillChip from "./SkillChip"
import { useProfile } from "@/features/profile/profile.store"

export default function SkillsCard() {
    const { profile } = useProfile()
    return (
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800">Skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">
                {profile.skills.map((s) => (
                    <SkillChip key={s} label={s} />
                ))}
            </div>
        </div>
    )
}
