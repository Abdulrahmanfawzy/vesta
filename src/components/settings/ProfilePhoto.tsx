"use client";

import { useEffect, useState } from "react";
import { Camera, User } from "lucide-react";

export default function ProfilePhoto() {
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);

  return (
    <label className="relative h-28 w-28 shrink-0 cursor-pointer">
      <span className="grid h-full w-full place-items-center overflow-hidden rounded-full bg-muted">
        {photo ? <img src={photo} alt="Profile" className="h-full w-full object-cover" /> : <User size={40} />}
      </span>
      <Camera size={18} className="absolute bottom-2 right-0" />
      <input type="file" accept="image/*" className="sr-only" aria-label="Change profile photo"
        onChange={(e) => e.target.files?.[0] && setPhoto(URL.createObjectURL(e.target.files[0]))} />
    </label>
  );
}