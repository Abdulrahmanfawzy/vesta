import { Upload as UploadIcon, X } from "lucide-react";

export type Upload = { title: string; size: number; progress: number };

export default function UploadCard({ upload, onClose }: { upload: Upload; onClose: () => void }) {
  return (
    <div role="status" className="fixed right-6 top-20 w-72 rounded-xl border border-border bg-background p-3 shadow-lg">
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-primary p-2 text-primary-foreground"><UploadIcon size={18} /></span>
        <div className="flex-1">
          <p className="text-sm font-semibold">{upload.title}</p>
          <p className="text-xs text-muted-foreground">File format: PDF, {(upload.size / 1048576).toFixed(1)} MB</p>
        </div>
        <button aria-label="Close upload" onClick={onClose}><X size={16} /></button>
      </div>
      <progress value={upload.progress} max={100} className="mt-2 h-1.5 w-full accent-brand" />
    </div>
  );
}