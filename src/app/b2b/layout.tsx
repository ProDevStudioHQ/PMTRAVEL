import type { ReactNode } from "react";
import { PartnerFab } from "@/components/b2b/PartnerFab";

/** Every B2B & DMC page carries the floating "Become a Partner" button. */
export default function B2BLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <PartnerFab />
    </>
  );
}
