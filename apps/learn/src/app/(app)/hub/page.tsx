import { HubView } from "@/components/hub-view";
import { getExperiences, getPrivateCv, getProfile, getSocials, getSyncLog } from "@/lib/data";

export default async function HubPage() {
  const [profile, socials, experiences, privateCv, syncLog] = await Promise.all([
    getProfile(),
    getSocials(),
    getExperiences(),
    getPrivateCv(),
    getSyncLog(),
  ]);

  return (
    <HubView
      initialProfile={profile}
      initialSocials={socials}
      initialExperiences={experiences}
      initialPrivateCv={privateCv}
      initialSyncLog={syncLog}
    />
  );
}
