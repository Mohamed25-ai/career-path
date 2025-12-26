import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import Sidebar from "./Sidebar"
import { FiMenu } from "react-icons/fi"

export default function MobileSidebar() {
    const [open, setOpen] = useState(false)

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden border-blue-600 hover:bg-transparent   ">
                    <FiMenu size={18} className=" text-slate-700 hover:bg-slate-100 " />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-70">
                <Sidebar onNavigate={() => setOpen(false)} />
            </SheetContent>
        </Sheet>
    )
}
