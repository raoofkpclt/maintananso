import type { ReactNode } from "react";

export default function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`w-[min(1200px,92%)] mx-auto ${className}`}>{children}</div>;
}