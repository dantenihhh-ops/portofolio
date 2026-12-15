import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import {
  getExperiences,
  getProfile,
  getProjects,
  getSkills,
  getSocials,
} from "@/lib/data";
import { generateCvPdf, type PrivateCvBlock } from "@/lib/cv-pdf";
import { prisma } from "@/lib/prisma";
import { verifySyncSecret } from "@/lib/sync-auth";

const CvRequestSchema = z.object({
  mode: z.enum(["public", "private"]).optional(),
  code: z.string().nullable().optional(),
});

function slugifyName(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "portofolio";
}

export async function POST(request: Request) {
  let rawBody: unknown = {};
  try {
    rawBody = await request.json();
  } catch {
    rawBody = {};
  }

  const parsed = CvRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Format permintaan CV tidak valid." },
      { status: 400 }
    );
  }

  const { mode: explicitMode, code } = parsed.data;
  const trimmedCode = code?.trim() ?? "";
  const isSyncOwner = verifySyncSecret(request);
  const mode: "public" | "private" =
    explicitMode ?? (trimmedCode.length > 0 || isSyncOwner ? "private" : "public");

  let privateCvBlock: PrivateCvBlock | null = null;

  if (mode === "private") {
    const privateRow = await prisma.privateCv
      .findUnique({ where: { id: 1 } })
      .catch(() => null);

    if (!isSyncOwner) {
      if (!trimmedCode || !privateRow?.cvAccessCodeHash) {
        return NextResponse.json(
          { error: "Kode akses CV tidak valid." },
          { status: 401 }
        );
      }

      const valid = await bcrypt.compare(trimmedCode, privateRow.cvAccessCodeHash);
      if (!valid) {
        return NextResponse.json(
          { error: "Kode akses CV tidak valid." },
          { status: 401 }
        );
      }
    }

    if (privateRow) {
      privateCvBlock = {
        birthDate: privateRow.birthDate,
        phone: privateRow.phone,
        address: privateRow.address,
        personalEmail: privateRow.personalEmail,
      };
    }
  }

  try {
    const [profile, skills, socials, experiences, projects] = await Promise.all([
      getProfile(),
      getSkills(),
      getSocials(),
      getExperiences(),
      getProjects(),
    ]);

    const pdfBytes = await generateCvPdf({
      profile,
      skills,
      socials,
      experiences,
      projects,
      privateCv: privateCvBlock,
    });

    const filename = `CV-${slugifyName(profile.name)}.pdf`;

    return new Response(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[api/cv][POST] PDF generation failed:", err);
    return NextResponse.json(
      { error: "Gagal membuat dokumen CV PDF." },
      { status: 500 }
    );
  }
}
