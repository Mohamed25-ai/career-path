// src/components/layout/SidebarItem.tsx
import { NavLink } from "react-router-dom"
import type { IconType } from "react-icons"

type SidebarItemProps = {
    to: string
    label: string
    icon?: IconType
    onClick?: () => void
}

export default function SidebarItem({ to, label, icon: Icon, onClick }: SidebarItemProps) {
    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={({ isActive }) =>
                [
                    "group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition",
                    isActive ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-100",
                ].join(" ")
            }
        >
            {({ isActive }) => (
                <>
                    <span
                        className={[
                            "grid h-9 w-9 place-items-center rounded-md",
                            isActive ? "bg-blue-500" : "group-hover:bg-white",
                        ].join(" ")}
                    >
                        {Icon && <Icon size={20} />}
                    </span>
                    <span className={isActive ? "italic font-medium" : "font-medium"}>
                        {label}
                    </span>
                </>
            )}
        </NavLink>
    )
}
