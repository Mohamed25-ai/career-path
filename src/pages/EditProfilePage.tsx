import * as React from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { X, CalendarIcon } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useProfile, type ProfileData } from "@/features/profile/profile.store"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"

import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type FormValues = Pick<
    ProfileData,
    "fullName" | "email" | "phone" | "location" | "bio"
> & {
    dob: Date | null
    newSkill: string
}

type EduFormValues = {
    title: string
    subtitle: string
    date: string
}

export default function EditProfilePage() {
    const navigate = useNavigate()
    const { profile, setProfile } = useProfile()

    const fileRef = React.useRef<HTMLInputElement | null>(null)

    const [skills, setSkills] = React.useState<string[]>(profile.skills)
    const [eduOpen, setEduOpen] = React.useState(false)

    const eduForm = useForm<EduFormValues>({
        mode: "onSubmit",
        defaultValues: { title: "", subtitle: "", date: "" },
    })

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { isSubmitting },
    } = useForm<FormValues>({
        defaultValues: {
            fullName: profile.fullName,
            email: profile.email,
            phone: profile.phone,
            location: profile.location,
            // ✅ Convert stored string to Date for calendar (if profile.dob is already Date, just use it)
            dob: profile.dob ? new Date(profile.dob as any) : null,
            bio: profile.bio,
            newSkill: "",
        },
    })

    const avatarUrl = profile.avatarUrl
    const initials = profile.fullName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase())
        .join("")

    function addSkill() {
        const raw = watch("newSkill")?.trim()
        if (!raw) return
        if (skills.some((s) => s.toLowerCase() === raw.toLowerCase())) {
            setValue("newSkill", "")
            return
        }
        setSkills((prev) => [...prev, raw])
        setValue("newSkill", "")
    }

    function removeSkill(s: string) {
        setSkills((prev) => prev.filter((x) => x !== s))
    }

    async function onPickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (!file) return
        const ok = file.type.startsWith("image/")
        if (!ok) return

        const base64 = await fileToBase64(file)
        setProfile((prev) => ({ ...prev, avatarUrl: base64 }))
        e.currentTarget.value = ""
    }

    function removeEducation(id: string) {
        setProfile((prev) => ({
            ...prev,
            education: prev.education.filter((e) => e.id !== id),
        }))
    }

    const onAddEducation = eduForm.handleSubmit((values) => {
        const newItem = {
            id: crypto.randomUUID ? crypto.randomUUID() : `edu-${Date.now()}`,
            title: values.title.trim(),
            subtitle: values.subtitle.trim(),
            date: values.date.trim(),
        }

        setProfile((prev) => ({
            ...prev,
            education: [...prev.education, newItem],
        }))

        eduForm.reset()
        setEduOpen(false)
    })

    const onSubmit = handleSubmit((values) => {
        setProfile((prev) => ({
            ...prev,
            fullName: values.fullName,
            email: values.email,
            phone: values.phone,
            location: values.location,
            // ✅ Store as YYYY-MM-DD string (safe for backend/db). If you want Date, store values.dob directly.
            dob: values.dob ? values.dob.toISOString().slice(0, 10) : "",
            bio: values.bio,
            skills,
        }))

        navigate("/app/profile")
    })

    const saving = isSubmitting
    const dob = watch("dob")

    return (
        <div className="space-y-6">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Edit profile</h1>
                    <p className="mt-2 text-sm text-slate-600">Edit your personal information</p>
                </div>
            </div>

            <form onSubmit={onSubmit} className="space-y-6">
                {/* Top card */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center gap-4">
                        <div className="relative">
                            {avatarUrl ? (
                                <img src={avatarUrl} className="h-14 w-14 rounded-full object-cover" />
                            ) : (
                                <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-600 text-white">
                                    <span className="text-lg font-semibold">{initials || "U"}</span>
                                </div>
                            )}

                            {avatarUrl ? (
                                <button
                                    type="button"
                                    className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-red-500 text-white"
                                    onClick={() => setProfile((p) => ({ ...p, avatarUrl: null }))}
                                    aria-label="Remove photo"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            ) : null}
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-slate-800">Profile photo</p>
                            <Button
                                type="button"
                                className="mt-2 h-8 bg-blue-600 px-4 text-sm hover:bg-blue-700"
                                onClick={() => fileRef.current?.click()}
                            >
                                Upload
                            </Button>
                            <input
                                ref={fileRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={onPickPhoto}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <Label>Full name</Label>
                            <Input className="mt-2 bg-slate-100" {...register("fullName")} />
                        </div>

                        <div>
                            <Label>Email</Label>
                            <Input className="mt-2 bg-slate-100" {...register("email")} />
                        </div>

                        <div>
                            <Label>Phone</Label>
                            <Input className="mt-2 bg-slate-100" {...register("phone")} />
                        </div>

                        <div>
                            <Label>Location</Label>
                            <Input className="mt-2 bg-slate-100" {...register("location")} />
                        </div>

                        <div>
                            <Label>Date of birth</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className={cn(
                                            "mt-2 w-full justify-start bg-slate-100 text-left font-normal",
                                            !dob && "text-slate-500"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {dob ? format(dob, "PPP") : "Pick a date"}
                                    </Button>
                                </PopoverTrigger>

                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={dob ?? undefined}
                                        onSelect={(date) => setValue("dob", date ?? null, { shouldDirty: true })}
                                        disabled={(date) => date > new Date()}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>

                        <div className="md:col-span-2">
                            <Label>Bio</Label>
                            <Input className="mt-2 bg-slate-100" {...register("bio")} />
                        </div>
                    </div>
                </div>

                {/* Skills */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-semibold text-slate-800">Skills</h3>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {skills.map((s) => (
                            <span
                                key={s}
                                className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white"
                            >
                                {s}
                                <button
                                    type="button"
                                    className="opacity-80 hover:opacity-100"
                                    onClick={() => removeSkill(s)}
                                    aria-label={`Remove ${s}`}
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        ))}
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                        <Input
                            className="bg-slate-100"
                            placeholder="Add skills"
                            {...register("newSkill")}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault()
                                    addSkill()
                                }
                            }}
                        />
                        <Button
                            type="button"
                            variant="secondary"
                            className="bg-slate-100 hover:bg-slate-200"
                            onClick={addSkill}
                        >
                            Add skills
                        </Button>
                    </div>
                </div>

                {/* Education */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-semibold text-slate-800">Education</h3>

                    <div className="mt-5 space-y-6">
                        {profile.education.map((e) => (
                            <div key={e.id} className="flex items-start gap-4">
                                <div className="grid h-10 w-10 place-items-center rounded-md bg-slate-100 text-lg">
                                    🎓
                                </div>

                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-slate-900">{e.title}</p>
                                    <p className="mt-1 text-xs text-slate-600">{e.subtitle}</p>
                                    <p className="mt-2 text-xs text-slate-500">{e.date}</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => removeEducation(e.id)}
                                    className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                                    aria-label="Remove education"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <Button
                        type="button"
                        variant="secondary"
                        className="mt-6 bg-slate-100 hover:bg-slate-200"
                        onClick={() => setEduOpen(true)}
                    >
                        Add Education
                    </Button>
                </div>

                <div className="flex justify-end">
                    <Button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save changes"}
                    </Button>
                </div>
            </form>

            {/* Education Dialog */}
            <Dialog open={eduOpen} onOpenChange={setEduOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Add Education</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={onAddEducation} className="space-y-4">
                        <div className="space-y-2">
                            <Label>Title</Label>
                            <Input
                                className="bg-slate-100"
                                placeholder="e.g. Computer Science Student / EELU"
                                {...eduForm.register("title", { required: "Title is required" })}
                            />
                            {eduForm.formState.errors.title?.message && (
                                <p className="text-xs text-destructive">
                                    {eduForm.formState.errors.title.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Subtitle</Label>
                            <Input
                                className="bg-slate-100"
                                placeholder="e.g. Assiut university"
                                {...eduForm.register("subtitle", { required: "Subtitle is required" })}
                            />
                            {eduForm.formState.errors.subtitle?.message && (
                                <p className="text-xs text-destructive">
                                    {eduForm.formState.errors.subtitle.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Date</Label>
                            <Input
                                className="bg-slate-100"
                                placeholder="e.g. 2025 student"
                                {...eduForm.register("date", { required: "Date is required" })}
                            />
                            {eduForm.formState.errors.date?.message && (
                                <p className="text-xs text-destructive">
                                    {eduForm.formState.errors.date.message}
                                </p>
                            )}
                        </div>

                        <DialogFooter className="gap-2">
                            <Button
                                type="button"
                                variant="secondary"
                                className="bg-slate-100 hover:bg-slate-200"
                                onClick={() => {
                                    eduForm.reset()
                                    setEduOpen(false)
                                }}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                                Save
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}

function fileToBase64(file: File) {
    return new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result))
        reader.onerror = reject
        reader.readAsDataURL(file)
    })
}
