import {
  getExperiences,
  getProfile,
  getProjects,
  getSkills,
  getSocials,
} from "@/lib/data";
import { PortfolioShell } from "@/components/PortfolioShell";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [profile, skills, socials, experiences, projects] = await Promise.all([
    getProfile(),
    getSkills(),
    getSocials(),
    getExperiences(),
    getProjects(),
  ]);

  return (
    <PortfolioShell
      profile={profile}
      skills={skills}
      socials={socials}
      experiences={experiences}
      projects={projects}
    />
  );
}
