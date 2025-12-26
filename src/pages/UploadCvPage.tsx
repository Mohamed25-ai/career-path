import UploadCvHeader from "@/components/Uploadcv/UploadCvHeader";
import UploadDropzone from "@/components/Uploadcv/UploadDropzone";



export default function UploadCvPage() {
  return (
        <div className="space-y-6">
            <UploadCvHeader />
            <UploadDropzone />
        </div>
    )
}

