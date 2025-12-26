import { useRef, useState } from "react"
import { FaCloudUploadAlt } from "react-icons/fa"
import { X } from "lucide-react"

type FileState = {
    name: string
    size: number
} | null

export default function UploadDropzone() {
    const inputRef = useRef<HTMLInputElement | null>(null)
    const [dragging, setDragging] = useState(false)
    const [file, setFile] = useState<FileState>(null)
    const [error, setError] = useState<string>("")

    function validateFile(f: File) {
        setError("")
        const isPdf = f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
        const maxSize = 5 * 1024 * 1024
        if (!isPdf) {
            setError("Only PDF files are allowed.")
            return false
        }
        if (f.size > maxSize) {
            setError("Max file size is 5MB.")
            return false
        }
        return true
    }
    function handlePickFile() {
        inputRef.current?.click()
    }
    function handleFile(f: File) {
        if (!validateFile(f)) return
        setFile({ name: f.name, size: f.size })
    }
    function removeFile(e?: React.MouseEvent) {
        e?.stopPropagation()
        setFile(null)
        setError("")
        if (inputRef.current) inputRef.current.value = ""
    }
    function onDrop(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault()
        setDragging(false)
        const f = e.dataTransfer.files?.[0]
        if (f) handleFile(f)
    }

    return (
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <div
                onClick={handlePickFile}
                onDragEnter={(e) => {
                    e.preventDefault()
                    setDragging(true)
                }}
                onDragOver={(e) => {
                    e.preventDefault()
                    setDragging(true)
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={[
                    "cursor-pointer rounded-xl p-8",
                    "bg-slate-50 border border-transparent",
                    dragging
                        ? "border-blue-500 ring-2 ring-blue-200"
                        : "hover:ring-2 hover:ring-slate-200",
                ].join(" ")}
            >
                <div className="mx-auto max-w-105 rounded-xl bg-white/70 p-10">
                    <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-2xl bg-blue-100 text-blue-600">
                        <FaCloudUploadAlt size={34} />
                    </div>
                    <p className="text-center text-base font-medium text-slate-800">
                        Drag and drop your CV here
                    </p>
                    <p className="mt-2 text-center text-sm text-slate-600">
                        or <span className="font-semibold text-blue-600">click</span> to browse files
                    </p>
                    <p className="mt-4 text-center text-xs text-slate-500 ">
                        Supported format: PDF (Max 5MB)
                    </p>
                    {file && (
                        <div className="mt-6 flex items-center justify-between gap-3 rounded-lg bg-white p-3 text-sm shadow-sm">
                            <div className="min-w-0">
                                <p className="truncate font-medium text-slate-700">
                                    {file.name}
                                </p>
                                <p className="text-xs text-slate-500">
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                            </div>
                            {/* Remove icon */}
                            <button
                                type="button"
                                onClick={removeFile}
                                className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                                aria-label="Remove file"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}
                    {error && (
                        <p className="mt-4 text-center text-sm text-red-600">
                            {error}
                        </p>
                    )}
                </div>
                <input
                    ref={inputRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    className="hidden"
                    onChange={(e) => {
                        const f = e.target.files?.[0]
                        if (f) handleFile(f)
                        e.currentTarget.value = ""
                    }}
                />
            </div>
        </div>
    )
}
