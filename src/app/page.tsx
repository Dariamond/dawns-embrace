import { LandingHero } from "@/components/landing-hero";
import { isLaunched, LAUNCH_AT_MS, LAUNCH_LABEL } from "@/lib/launch";
import { getCurrentUser } from "@/lib/session";

// Rendered per request: whether the store is open depends on the current time.
export const dynamic = "force-dynamic";

export default async function Home() {
  const now = Date.now();

  if (isLaunched(now)) {
    return <LandingHero />;
  }

  const user = await getCurrentUser();

  return (
    <LandingHero
      countdown={{
        launchAtMs: LAUNCH_AT_MS,
        serverNowMs: now,
        label: LAUNCH_LABEL,
      }}
      isAdmin={user?.role === "ADMIN"}
    />
  );
}
