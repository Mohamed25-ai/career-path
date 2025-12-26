import * as React from "react"

export type Education = {
    id: string
    title: string
    subtitle: string
    date: string
}

export type ProfileData = {
    fullName: string
    email: string
    phone: string
    location: string
    dob: string
    bio: string
    skills: string[]
    education: Education[]
    avatarUrl?: string | null 
}

const STORAGE_KEY = "career_path_profile_v1"

const defaultProfile: ProfileData = {
    fullName: "Michael Dawood",
    email: "michaeldawood@gmail.com",
    phone: "01210409984",
    location: "Cairo , Egypt",
    dob: "4/6/2002",
    bio: "APP Developer using Flutter / ui ux designer",
    skills: ["Dart", "Flutter", "ui/ux", "java", "Python"],
    education: [
        {
            id: "edu-1",
            title: "Computer Science Student / EELU",
            subtitle: "Assiut university",
            date: "2025 student",
        },
        {
            id: "edu-2",
            title: "High School Diploma",
            subtitle: "Umm Douma Combined Secondary School",
            date: "2016-2020",
        },
    ],
    avatarUrl: null,
}

function safeParse(json: string | null) {
    try {
        if (!json) return null
        return JSON.parse(json) as ProfileData
    } catch {
        return null
    }
}

export function loadProfile(): ProfileData {
    const saved = safeParse(localStorage.getItem(STORAGE_KEY))
    return saved ?? defaultProfile
}

export function saveProfile(data: ProfileData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

type ProfileContextValue = {
    profile: ProfileData
    setProfile: React.Dispatch<React.SetStateAction<ProfileData>>
    updateProfile: (patch: Partial<ProfileData>) => void
}

const ProfileContext = React.createContext<ProfileContextValue | null>(null)

export function ProfileProvider({ children }: { children: React.ReactNode }) {
    const [profile, setProfile] = React.useState<ProfileData>(() => loadProfile())

    React.useEffect(() => {
        saveProfile(profile)
    }, [profile])

    const updateProfile = React.useCallback((patch: Partial<ProfileData>) => {
        setProfile((prev) => ({ ...prev, ...patch }))
    }, [])

    return (
        <ProfileContext.Provider value={{ profile, setProfile, updateProfile }}>
            {children}
        </ProfileContext.Provider>
    )
}

export function useProfile() {
    const ctx = React.useContext(ProfileContext)
    if (!ctx) throw new Error("useProfile must be used inside ProfileProvider")
    return ctx
}
