import ScrollPortfolio from "@/components/ScrollPortfolio";
import AIChatBot from "@/components/AIChatBot";
import {
  getSettings,
  getProjects,
  getSkills,
  getSecuritySkills,
  getCertifications,
  getAbout,
  getCredlyBadges,
} from "@/lib/content";

export const revalidate = 3600;

export default function Home() {
  const settings = getSettings();
  const projects = getProjects();
  const skills = getSkills();
  const securitySkills = getSecuritySkills();
  const certifications = getCertifications();
  const about = getAbout();
  const credlyBadges = getCredlyBadges();

  return (
    <>
      <ScrollPortfolio
        settings={settings}
        about={about}
        projects={projects}
        skills={skills}
        securitySkills={securitySkills}
        certifications={certifications}
        credlyBadges={credlyBadges}
      />
      <AIChatBot
        projects={projects}
        skills={skills}
        securitySkills={securitySkills}
      />
    </>
  );
}
