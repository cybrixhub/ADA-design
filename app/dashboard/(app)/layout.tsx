import { Suspense } from "react";
import Shell from "@/components/dashboard/Shell";
import { requirePage } from "@/lib/admin/auth";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePage();
  return <Suspense fallback={null}><Shell user={user}>{children}</Shell></Suspense>;
}
