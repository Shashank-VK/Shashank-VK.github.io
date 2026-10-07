"use client";

import BottomNavBar from "@/components/ui/bottom-nav-bar";

/**
 * Nav — thin compatibility wrapper.
 *
 * The old fixed top bar (SK logo + orange dot + full-width bottom border)
 * is retired. Navigation is now the single floating frosted pill, so there
 * is no `border-b` spanning the viewport and no logo dot anywhere.
 */
export default function Nav() {
  return <BottomNavBar />;
}
