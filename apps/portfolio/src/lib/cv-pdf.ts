import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type {
  Experience,
  GithubProject,
  PublicProfile,
  SkillSyncItem,
  SocialLink,
} from "@eco/shared";
import { formatPeriodID } from "@/lib/format";

export interface PrivateCvBlock {
  birthDate: string;
  phone: string;
  address: string;
  personalEmail: string;
}

export interface CvPdfInput {
  profile: PublicProfile;
  socials: SocialLink[];
  skills: SkillSyncItem[];
  experiences: Experience[];
  projects: GithubProject[];
  privateCv?: PrivateCvBlock | null;
}

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN_X = 44;
const MARGIN_TOP = 46;
const MARGIN_BOTTOM = 54;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

const COLOR_INK = rgb(0.067, 0.067, 0.067); // #111111
const COLOR_MUTED = rgb(0.35, 0.35, 0.35); // #595959
const COLOR_ACCENT = rgb(0.588, 0.059, 0.078); // #960F14
const COLOR_SURFACE = rgb(0.957, 0.957, 0.949); // #F4F4F2
const COLOR_LINE = rgb(0.84, 0.84, 0.82); // #D6D6D1
const COLOR_BAR_BG = rgb(0.88, 0.88, 0.86);

const MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

function formatWibDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  // Convert to UTC+7 (WIB) deterministically
  const wib = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const day = String(wib.getUTCDate()).padStart(2, "0");
  const month = MONTHS_ID[wib.getUTCMonth()];
  const year = wib.getUTCFullYear();
  const hours = String(wib.getUTCHours()).padStart(2, "0");
  const minutes = String(wib.getUTCMinutes()).padStart(2, "0");
  return `${day} ${month} ${year}, ${hours}:${minutes} WIB`;
}

/**
 * Standard Helvetica only supports WinAnsi (Latin-1 + Windows-1252 subset).
 * Sanitize unsupported Unicode glyphs so pdf-lib never throws at draw time.
 */
function toWinAnsi(input: string): string {
  return input
    .replace(/\u2212/g, "-")
    .replace(/\u2014/g, "-")
    .replace(/\u2013/g, "-")
    .replace(/\u2022/g, "•")
    .replace(/\u2192/g, "->")
    .replace(/\u2193/g, "v")
    .replace(/\u00A0/g, " ")
    .replace(/[^\x20-\x7E\xA0-\xFF•]/g, "");
}

function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number
): string[] {
  const cleaned = toWinAnsi(text);
  const paragraphs = cleaned.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }

    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        // Handle single very long word (e.g., URL)
        if (font.widthOfTextAtSize(word, size) > maxWidth) {
          let chunk = "";
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, size) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

export async function generateCvPdf(input: CvPdfInput): Promise<Uint8Array> {
  const { profile, socials, skills, experiences, projects, privateCv } = input;
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(toWinAnsi(`CV - ${profile.name}`));
  pdfDoc.setAuthor(toWinAnsi(profile.name));
  pdfDoc.setCreator("Website Portofolio Live CV Generator");

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const formattedUpdated = formatWibDateTime(profile.lastUpdatedAt);

  let page: PDFPage = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN_TOP;

  // Top solid accent stripe on first page
  page.drawRectangle({
    x: 0,
    y: PAGE_HEIGHT - 8,
    width: PAGE_WIDTH,
    height: 8,
    color: COLOR_ACCENT,
  });

  const ensureSpace = (neededHeight: number) => {
    if (y - neededHeight < MARGIN_BOTTOM) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = PAGE_HEIGHT - MARGIN_TOP;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    y -= 10;
    page.drawText(toWinAnsi(title), {
      x: MARGIN_X,
      y,
      size: 10.5,
      font: fontBold,
      color: COLOR_ACCENT,
    });
    y -= 5;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_WIDTH - MARGIN_X, y },
      thickness: 1,
      color: COLOR_LINE,
    });
    y -= 14;
  };

  // --- HEADER ---
  page.drawText(toWinAnsi(profile.name), {
    x: MARGIN_X,
    y,
    size: 21,
    font: fontBold,
    color: COLOR_INK,
  });
  y -= 18;

  page.drawText(toWinAnsi(`${profile.major}  |  ${profile.campus}`), {
    x: MARGIN_X,
    y,
    size: 10.5,
    font: fontRegular,
    color: COLOR_MUTED,
  });
  y -= 15;

  if (profile.status) {
    page.drawText(toWinAnsi(`Status: ${profile.status}`), {
      x: MARGIN_X,
      y,
      size: 9.5,
      font: fontBold,
      color: COLOR_ACCENT,
    });
    y -= 14;
  }

  if (socials.length > 0) {
    const socialLine = socials
      .map((s) => `${s.label}: ${s.url.replace(/^https?:\/\//i, "")}`)
      .join("   •   ");
    const wrappedSocials = wrapText(socialLine, fontRegular, 8.5, CONTENT_WIDTH);
    for (const line of wrappedSocials) {
      page.drawText(line, {
        x: MARGIN_X,
        y,
        size: 8.5,
        font: fontRegular,
        color: COLOR_MUTED,
      });
      y -= 12;
    }
  }

  // Prominent Last Updated Stamp
  y -= 4;
  const stampHeight = 24;
  page.drawRectangle({
    x: MARGIN_X,
    y: y - stampHeight + 14,
    width: CONTENT_WIDTH,
    height: stampHeight,
    color: COLOR_SURFACE,
  });
  page.drawRectangle({
    x: MARGIN_X,
    y: y - stampHeight + 14,
    width: 4,
    height: stampHeight,
    color: COLOR_ACCENT,
  });
  page.drawText(
    toWinAnsi(`Terakhir diperbarui: ${formattedUpdated}`),
    {
      x: MARGIN_X + 12,
      y: y - 1,
      size: 9.5,
      font: fontBold,
      color: COLOR_INK,
    }
  );
  y -= stampHeight + 6;

  // --- PRIVATE CONTACT BLOCK (ONLY IF AUTHORIZED) ---
  if (privateCv) {
    drawSectionHeading("KONTAK & DATA PRIBADI");
    const rows: [string, string][] = [
      ["Tanggal Lahir", privateCv.birthDate],
      ["Nomor HP", privateCv.phone],
      ["Email Pribadi", privateCv.personalEmail],
      ["Alamat", privateCv.address],
    ];

    for (const [label, value] of rows) {
      const wrappedVal = wrapText(value || "-", fontRegular, 9.5, CONTENT_WIDTH - 110);
      ensureSpace(wrappedVal.length * 13 + 4);
      page.drawText(toWinAnsi(label), {
        x: MARGIN_X,
        y,
        size: 9.5,
        font: fontBold,
        color: COLOR_MUTED,
      });
      for (let i = 0; i < wrappedVal.length; i++) {
        page.drawText(wrappedVal[i], {
          x: MARGIN_X + 108,
          y: y - i * 13,
          size: 9.5,
          font: fontRegular,
          color: COLOR_INK,
        });
      }
      y -= wrappedVal.length * 13 + 3;
    }
  }

  // --- TENTANG SAYA ---
  if (profile.bio) {
    drawSectionHeading("TENTANG SAYA");
    const bioLines = wrapText(profile.bio, fontRegular, 9.5, CONTENT_WIDTH);
    for (const line of bioLines) {
      ensureSpace(14);
      page.drawText(line, {
        x: MARGIN_X,
        y,
        size: 9.5,
        font: fontRegular,
        color: COLOR_INK,
      });
      y -= 13.5;
    }
  }

  // --- PENGUASAAN SKILL (TERVERIFIKASI AI) ---
  if (skills.length > 0) {
    drawSectionHeading("PENGUASAAN SKILL (TERVERIFIKASI AI)");
    for (const skill of skills) {
      ensureSpace(22);
      const pct = Math.max(0, Math.min(100, Math.round(skill.percent)));
      const label = toWinAnsi(skill.name);
      const meta = toWinAnsi(`${pct}%  •  ${skill.level}  •  ${skill.sessions} sesi`);

      page.drawText(label, {
        x: MARGIN_X,
        y,
        size: 9.5,
        font: fontBold,
        color: COLOR_INK,
      });

      const metaWidth = fontRegular.widthOfTextAtSize(meta, 8.5);
      page.drawText(meta, {
        x: PAGE_WIDTH - MARGIN_X - metaWidth,
        y,
        size: 8.5,
        font: fontRegular,
        color: COLOR_MUTED,
      });

      // Solid progress bar
      const barY = y - 6;
      const barHeight = 3.5;
      page.drawRectangle({
        x: MARGIN_X,
        y: barY,
        width: CONTENT_WIDTH,
        height: barHeight,
        color: COLOR_BAR_BG,
      });
      page.drawRectangle({
        x: MARGIN_X,
        y: barY,
        width: (CONTENT_WIDTH * pct) / 100,
        height: barHeight,
        color: COLOR_ACCENT,
      });

      y -= 18;
    }
  }

  // --- PENGALAMAN KERJA & MAGANG ---
  if (experiences.length > 0) {
    drawSectionHeading("PENGALAMAN KERJA & MAGANG");
    for (const exp of experiences) {
      const descLines = wrapText(exp.description, fontRegular, 9, CONTENT_WIDTH);
      ensureSpace(30 + descLines.length * 12.5);

      const titleText = toWinAnsi(`${exp.role} - ${exp.company}`);
      const periodText = toWinAnsi(`${exp.type}  |  ${formatPeriodID(exp.start, exp.end)}`);

      page.drawText(titleText, {
        x: MARGIN_X,
        y,
        size: 10,
        font: fontBold,
        color: COLOR_INK,
      });

      const periodWidth = fontRegular.widthOfTextAtSize(periodText, 8.5);
      if (fontBold.widthOfTextAtSize(titleText, 10) + periodWidth + 12 <= CONTENT_WIDTH) {
        page.drawText(periodText, {
          x: PAGE_WIDTH - MARGIN_X - periodWidth,
          y,
          size: 8.5,
          font: fontRegular,
          color: COLOR_MUTED,
        });
        y -= 13.5;
      } else {
        y -= 12.5;
        page.drawText(periodText, {
          x: MARGIN_X,
          y,
          size: 8.5,
          font: fontRegular,
          color: COLOR_MUTED,
        });
        y -= 13;
      }

      for (const line of descLines) {
        ensureSpace(13);
        page.drawText(line, {
          x: MARGIN_X,
          y,
          size: 9,
          font: fontRegular,
          color: COLOR_INK,
        });
        y -= 12.5;
      }
      y -= 6;
    }
  }

  // --- PROYEK GITHUB PILIHAN ---
  if (projects.length > 0) {
    drawSectionHeading("PROYEK GITHUB PILIHAN");
    for (const proj of projects) {
      const summaryLines = wrapText(proj.summary, fontRegular, 9, CONTENT_WIDTH);
      const stackText = proj.stack.length > 0 ? `Stack: ${proj.stack.join(", ")}` : "";
      const linkText = proj.demoUrl
        ? `Repo: ${proj.repoUrl}  |  Demo: ${proj.demoUrl}`
        : `Repo: ${proj.repoUrl}`;
      const linkLines = wrapText(linkText, fontRegular, 8, CONTENT_WIDTH);

      ensureSpace(34 + summaryLines.length * 12.5 + linkLines.length * 11);

      page.drawText(toWinAnsi(proj.name), {
        x: MARGIN_X,
        y,
        size: 10,
        font: fontBold,
        color: COLOR_INK,
      });

      const starMeta = toWinAnsi(`Stars: ${proj.stars}  |  Update: ${proj.updatedAt}`);
      const starWidth = fontRegular.widthOfTextAtSize(starMeta, 8.5);
      page.drawText(starMeta, {
        x: PAGE_WIDTH - MARGIN_X - starWidth,
        y,
        size: 8.5,
        font: fontRegular,
        color: COLOR_MUTED,
      });
      y -= 13;

      for (const line of summaryLines) {
        ensureSpace(13);
        page.drawText(line, {
          x: MARGIN_X,
          y,
          size: 9,
          font: fontRegular,
          color: COLOR_INK,
        });
        y -= 12.5;
      }

      if (stackText) {
        ensureSpace(12);
        page.drawText(toWinAnsi(stackText), {
          x: MARGIN_X,
          y,
          size: 8.5,
          font: fontBold,
          color: COLOR_MUTED,
        });
        y -= 11.5;
      }

      for (const line of linkLines) {
        ensureSpace(11);
        page.drawText(line, {
          x: MARGIN_X,
          y,
          size: 8,
          font: fontRegular,
          color: COLOR_ACCENT,
        });
        y -= 11;
      }
      y -= 6;
    }
  }

  // --- FOOTER ON EVERY PAGE ---
  const pages = pdfDoc.getPages();
  const totalPages = pages.length;
  const footerLeft = toWinAnsi(
    `Digenerate otomatis dari Website Portofolio • Data terakhir berubah: ${formattedUpdated}`
  );

  for (let i = 0; i < totalPages; i++) {
    const p = pages[i];
    p.drawLine({
      start: { x: MARGIN_X, y: 36 },
      end: { x: PAGE_WIDTH - MARGIN_X, y: 36 },
      thickness: 0.75,
      color: COLOR_LINE,
    });
    p.drawText(footerLeft, {
      x: MARGIN_X,
      y: 23,
      size: 7.5,
      font: fontRegular,
      color: COLOR_MUTED,
    });
    const pageNum = `Hal. ${i + 1} / ${totalPages}`;
    const numWidth = fontRegular.widthOfTextAtSize(pageNum, 7.5);
    p.drawText(pageNum, {
      x: PAGE_WIDTH - MARGIN_X - numWidth,
      y: 23,
      size: 7.5,
      font: fontRegular,
      color: COLOR_MUTED,
    });
  }

  return pdfDoc.save();
}
