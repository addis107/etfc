"use client";

import { usePathname } from "next/navigation";
import TopNav from "@/components/TopNav";
import BottomNav from "@/components/BottomNav";

// Fan-Zone app routes that use the TopNav/BottomNav chrome. Everything else
// (the marketing site in the (site) route group) ships its own SiteHeader/SiteFooter.
const APP_PREFIXES = [
  "/predict",
  "/leaderboard",
  "/fighters",
  "/account",
  "/admin",
  "/login",
  "/signup",
];

/**
 * Wraps Fan-Zone app routes with the TopNav + BottomNav chrome. Marketing
 * routes render bare so the (site) layout can supply SiteHeader/SiteFooter.
 */
export default function AppChrome({
  user,
  children,
}: {
  user: { name: string; role: string } | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAppRoute = APP_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );

  if (!isAppRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <TopNav user={user} />
      <div className="min-h-dvh w-full bg-bg pb-24 md:pb-10">{children}</div>
      <BottomNav isLoggedIn={!!user} isAdmin={user?.role === "ADMIN"} />
    </>
  );
}
