import type { ReactNode } from "react";

import { StudioAppShell } from "@/components/studio/app-shell";

export default function StudioLayout({ children }: { children: ReactNode }) {
  return <StudioAppShell>{children}</StudioAppShell>;
}

