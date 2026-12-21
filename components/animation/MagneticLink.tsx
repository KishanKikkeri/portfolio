"use client";

import { useRef, type ComponentProps } from "react";
import Link from "next/link";
import { useMagneticHover } from "@/hooks/useMagneticHover";

interface MagneticLinkProps extends ComponentProps<typeof Link> {
  strength?: number;
}

/**
 * Same magnetic hover physics as MagneticButton, for navigational CTAs
 * (brief Phase 4 hero). Kept as its own small component rather than a
 * polymorphic `as` prop on MagneticButton — see TextReveal's file
 * comment for why dynamic element-type props are fragile in this
 * codebase since Phase 3 added @react-three/fiber's global JSX
 * augmentation. Two small, explicit components avoid that problem
 * entirely, and the shared hooks/useMagneticHover.ts avoids duplicating
 * the actual hover logic between them.
 */
export function MagneticLink({
  strength = 16,
  className,
  children,
  ...linkProps
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useMagneticHover(ref, strength);

  return (
    <Link ref={ref} className={className} {...linkProps}>
      {children}
    </Link>
  );
}
