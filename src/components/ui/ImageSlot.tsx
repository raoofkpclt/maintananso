import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, ReactNode } from "react";

/** Click-to-upload image slot. Replace with real <img> tags when you have photos. */
export default function ImageSlot({
  children,
  light = false,
  className = "",
  borderClass = "border-2",
  title = "Click to add image",
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
  borderClass?: string;
  title?: string;
}) {
  const [src, setSrc] = useState<string | null>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = URL.createObjectURL(file);
    setSrc(urlRef.current);
  };

  const empty = light
    ? `${borderClass} border-dashed border-[#B7C8E2] bg-mist text-mute`
    : `${borderClass} border-dashed border-white/30 bg-linear-145 from-[#0F3A80] to-[#0A2B60] text-[#9FB6DD]`;

  return (
    <label
      title={title}
      className={`relative grid place-items-center overflow-hidden bg-cover bg-center text-center text-sm font-semibold cursor-pointer ${
        src ? "" : empty
      } ${className}`}
      style={src ? { backgroundImage: `url(${src})` } : undefined}
    >
      <input type="file" accept="image/*" className="hidden" onChange={onChange} />
      {!src && (
        <span className="p-4 leading-[1.4]">
          <b className="block mb-1.5 text-3xl leading-none text-[#5FE0A5]">+</b>
          {children}
        </span>
      )}
    </label>
  );
}