import { Shell } from "@/components/Shell";
import { serverApi, type Me } from "@/lib/server-api";

// Every page under (app) requires a session; serverApi redirects to /login on 401.
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const me = await serverApi<Me>("/auth/me");
  return (
    <Shell userName={me.user.name} tenantId={me.tenantId} tenants={me.tenants} permissions={me.permissions}>
      {children}
    </Shell>
  );
}
