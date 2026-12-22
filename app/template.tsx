"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Templates remount on navigation, including browser history traversal.
export default function Template({ children }: { children: ReactNode }) {
  const path = usePathname();
  const cinematic = !["/", "/profile", "/resume"].includes(path);
  return (
    <>
      {cinematic && <div className="route-wipe" aria-hidden="true" />}
      {children}
    </>
  );
}
