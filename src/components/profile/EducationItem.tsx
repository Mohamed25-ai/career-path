type EducationItemProps = {
    title: string
    subtitle: string
    date: string
}

export default function EducationItem({ title, subtitle, date }: EducationItemProps) {
    return (
        <div className="flex items-start gap-4">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-slate-100 text-lg">
                🎓
            </div>

            <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900 ">{title}</p>
                <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
                <p className="mt-2 text-xs text-slate-500">{date}</p>
            </div>
        </div>
    )
}
