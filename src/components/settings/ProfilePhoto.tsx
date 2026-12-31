"use client";

import { useEffect, useState } from "react";
import { Camera, User } from "lucide-react";

export default function ProfilePhoto({ src }: { src?: string }) {
  const [preview, setPreview] = useState<string | null>(null);
  const photo = preview ?? src;

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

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
      <input
        type="file"
        name="avatar"
        accept="image/*"
        className="sr-only"
        aria-label="Change profile photo"
        onChange={(e) => {
          const file = e.target.files?.[0];
          setPreview(file ? URL.createObjectURL(file) : null);
        }}
      />
    </label>
  );
}