"use client";

import { useEffect, useState } from "react";
import { Camera, User } from "lucide-react";

export default function ProfilePhoto() {
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);
return (
  <label className="relative size-[200px] shrink-0 cursor-pointer">
    <span className="grid size-full place-items-center overflow-hidden rounded-full bg-muted">
      {photo ? (
        <img src={photo} alt="Profile" className="size-full object-cover" />
      ) : (
        <User size={72} />
      )}
    </span>
    <span className="absolute bottom-4 -right-2 grid size-11 place-items-center rounded-full bg-white shadow">
      <Camera size={22} />
    </span>
    <input type="file" accept="image/*" className="sr-only" aria-label="Change profile photo"
      onChange={(e) => e.target.files?.[0] && setPhoto(URL.createObjectURL(e.target.files[0]))} />
  </label>
);
}