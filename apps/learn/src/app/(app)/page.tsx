import { DashboardView } from "@/components/dashboard-view";
import { getActiveDays, getSessions, getStreak, getWeeklyActivity } from "@/lib/data";

export default async function DashboardPage() {
  const [sessions, weekly, activeDays, streak] = await Promise.all([
    getSessions(100),
    getWeeklyActivity(),
    getActiveDays(),
    getStreak(),
  ]);

  return <DashboardView sessions={sessions} weekly={weekly} activeDays={activeDays} streak={streak} />;
}
