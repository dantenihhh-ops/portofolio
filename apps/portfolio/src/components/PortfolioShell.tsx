"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type {
  Experience,
  GithubProject,
  PublicProfile,
  SkillSyncItem,
  SocialLink,
} from "@eco/shared";
import { CursorGridCanvas } from "./CursorGridCanvas";
import { CvModal } from "./CvModal";
import { ExperienceSection } from "./ExperienceSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { ProjectsCarousel } from "./ProjectsCarousel";
import { ScrollKineticBand, ScrollProgressBar } from "./ScrollProgressBar";
import { SkillMarquee } from "./SkillMarquee";
import { SkillMasterySection } from "./SkillMasterySection";

interface PortfolioShellProps {
  profile: PublicProfile;
  skills: SkillSyncItem[];
  socials: SocialLink[];
  experiences: Experience[];
  projects: GithubProject[];
}

export function PortfolioShell({
  profile,
  skills,
  socials,
  experiences,
  projects,
}: PortfolioShellProps) {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <ScrollProgressBar />
        <CursorGridCanvas />

        <div className="relative z-10">
          <Navbar
            name={profile.name}
            socials={socials}
            onOpenCv={() => setCvModalOpen(true)}
          />

          <main>
            <HeroSection profile={profile} />
            <SkillMarquee skills={skills} />
            <ScrollKineticBand />
            <SkillMasterySection skills={skills} />
            <ExperienceSection experiences={experiences} />
            <ProjectsCarousel projects={projects} />
          </main>

          <FooterSection
            name={profile.name}
            socials={socials}
            onOpenCv={() => setCvModalOpen(true)}
          />
        </div>

        <CvModal
          open={cvModalOpen}
          lastUpdatedAt={profile.lastUpdatedAt}
          onClose={() => setCvModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
