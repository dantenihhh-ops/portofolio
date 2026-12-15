import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import {
  mockExperiences,
  mockProfile,
  mockProjects,
  mockSkills,
  mockSocials,
} from "@eco/shared";
import { PrismaClient } from "../src/generated/prisma";

function loadLocalEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf-8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadLocalEnv();

const prisma = new PrismaClient();

async function main() {
  const githubUsername = process.env.GITHUB_USERNAME?.trim() || "dantenihhh-ops";
  const accessCode = process.env.DEFAULT_CV_ACCESS_CODE?.trim() || "123456";
  const cvAccessCodeHash = await bcrypt.hash(accessCode, 10);

  await prisma.profile.upsert({
    where: { id: 1 },
    update: {
      name: mockProfile.name,
      githubUsername,
      major: mockProfile.major,
      campus: mockProfile.campus,
      bio: mockProfile.bio,
      status: mockProfile.status,
      photoUrl: mockProfile.photoUrl,
      lastUpdatedAt: new Date(mockProfile.lastUpdatedAt),
    },
    create: {
      id: 1,
      name: mockProfile.name,
      githubUsername,
      major: mockProfile.major,
      campus: mockProfile.campus,
      bio: mockProfile.bio,
      status: mockProfile.status,
      photoUrl: mockProfile.photoUrl,
      lastUpdatedAt: new Date(mockProfile.lastUpdatedAt),
    },
  });

  await prisma.privateCv.upsert({
    where: { id: 1 },
    update: {
      cvAccessCodeHash,
    },
    create: {
      id: 1,
      birthDate: "14 Mei 2004",
      phone: "+62 812-3456-7890",
      address: "Bandung, Jawa Barat, Indonesia",
      personalEmail: "kontak.pribadi@example.com",
      cvAccessCodeHash,
    },
  });

  for (const skill of mockSkills) {
    await prisma.skill.upsert({
      where: { id: skill.id },
      update: {
        name: skill.name,
        slug: skill.slug,
        logoUrl: skill.logoUrl,
        percent: skill.percent,
        sessions: skill.sessions,
        lastDelta: skill.lastDelta,
        level: skill.level,
        updatedAt: new Date(skill.updatedAt),
        order: skill.order,
      },
      create: {
        id: skill.id,
        name: skill.name,
        slug: skill.slug,
        logoUrl: skill.logoUrl,
        percent: skill.percent,
        sessions: skill.sessions,
        lastDelta: skill.lastDelta,
        level: skill.level,
        updatedAt: new Date(skill.updatedAt),
        order: skill.order,
      },
    });
  }

  for (const social of mockSocials) {
    const url =
      social.platform === "github"
        ? `https://github.com/${githubUsername}`
        : social.url;
    await prisma.socialLink.upsert({
      where: { id: social.id },
      update: {
        platform: social.platform,
        label: social.label,
        url,
        order: social.order,
      },
      create: {
        id: social.id,
        platform: social.platform,
        label: social.label,
        url,
        order: social.order,
      },
    });
  }

  for (let i = 0; i < mockExperiences.length; i++) {
    const exp = mockExperiences[i];
    await prisma.experience.upsert({
      where: { id: exp.id },
      update: {
        role: exp.role,
        company: exp.company,
        type: exp.type,
        start: exp.start,
        end: exp.end,
        description: exp.description,
        order: i,
      },
      create: {
        id: exp.id,
        role: exp.role,
        company: exp.company,
        type: exp.type,
        start: exp.start,
        end: exp.end,
        description: exp.description,
        order: i,
      },
    });
  }

  for (let i = 0; i < mockProjects.length; i++) {
    const proj = mockProjects[i];
    await prisma.githubProject.upsert({
      where: { id: proj.id },
      update: {
        name: proj.name,
        summary: proj.summary,
        problem: proj.problem,
        stackJson: JSON.stringify(proj.stack),
        repoUrl: proj.repoUrl,
        demoUrl: proj.demoUrl,
        stars: proj.stars,
        updatedAt: proj.updatedAt,
        order: i,
      },
      create: {
        id: proj.id,
        name: proj.name,
        summary: proj.summary,
        problem: proj.problem,
        stackJson: JSON.stringify(proj.stack),
        repoUrl: proj.repoUrl,
        demoUrl: proj.demoUrl,
        stars: proj.stars,
        updatedAt: proj.updatedAt,
        order: i,
      },
    });
  }

  console.log(
    `[seed] Portfolio DB seeded (githubUsername=${githubUsername}, skills=${mockSkills.length}, socials=${mockSocials.length}, experiences=${mockExperiences.length}, projects=${mockProjects.length})`
  );
}

main()
  .catch((err) => {
    console.error("[seed] Failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
