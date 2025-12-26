import ProfileHeader from "@/components/profile/Profileheader"
import ProfileInfoCard from "@/components/profile/ProfileInfoCard"
import SkillsCard from "@/components/profile/SkillsCard"
import EducationCard from "@/components/profile/EducationCard"

export default function ProfilePage() {
    return (
        <div className="space-y-6">
            <ProfileHeader />

            <div className="space-y-6">
                <ProfileInfoCard />
                <SkillsCard />
                <EducationCard />
            </div>
        </div>
    )
}
