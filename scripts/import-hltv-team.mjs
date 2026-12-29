#!/usr/bin/env node
/**
 * HLTV Team -> CS2 Cards Importer
 *
 * Витягує лого команди, прозорі bodyshot PNG фото гравців та (де доступно)
 * статистику HLTV Rating 3.0, переводить її у FIFA-шкалу 0–99 і додає команду
 * в data/teams.json.
 *
 * Приклади запуску:
 *   node scripts/import-hltv-team.mjs https://www.hltv.org/team/8297/furia
 *   node scripts/import-hltv-team.mjs --from-html ./furia.html
 */

import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const PLAYERS_DIR = path.join(ROOT_DIR, "assets", "players");
const TEAMS_DIR = path.join(ROOT_DIR, "assets", "teams");
const TEAMS_JSON_PATH = path.join(ROOT_DIR, "data", "teams.json");

const COUNTRY_TO_FLAG = {
  ukraine: "UA",
  brazil: "BR",
  poland: "PL",
  france: "FR",
  denmark: "DK",
  germany: "DE",
  sweden: "SE",
  kazakhstan: "KZ",
  "united states": "US",
  usa: "US"
};

function slugify(text) {
  return String(text || "unknown")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "unknown";
}

function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function hltvRatingToFifaOvr(rating) {
  const r = Number(rating);
  if (!Number.isFinite(r)) return 82;
  return Math.max(45, Math.min(99, Math.round(80 + (r - 1.0) * 52)));
}

function hltvStatToFifa(raw) {
  const v = Math.max(0, Math.min(100, Number(raw) || 0));
  return Math.max(40, Math.min(99, Math.round(40 + v * 0.59)));
}

function isCloudflareBlock(status, html) {
  if (status === 403 || status === 503) return true;
  return /just a moment|cf-browser-verification|challenges\.cloudflare\.com/i.test(html || "");
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9"
    }
  });
  const text = await res.text();
  if (isCloudflareBlock(res.status, text)) {
    const err = new Error("HLTV_CLOUDFLARE_BLOCK");
    err.code = "HLTV_CLOUDFLARE_BLOCK";
    err.status = res.status;
    throw err;
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} while fetching ${url}`);
  }
  return text;
}

async function copyOrDownloadImage(url, destBasePath, htmlDir = ROOT_DIR) {
  if (!url) return "";
  const decoded = decodeHtmlEntities(url).trim();

  // Support "Webpage, Complete" local *_files/ assets saved by browser
  if (!/^https?:\/\//i.test(decoded) && !decoded.startsWith("//")) {
    const cleanRel = decoded.split("?")[0].replace(/^\.\//, "");
    const candidatePath = path.resolve(htmlDir, cleanRel);
    try {
      const stat = await fs.stat(candidatePath);
      if (stat.isFile()) {
        const ext = path.extname(candidatePath) || ".png";
        const finalPath = `${destBasePath}${ext}`;
        await fs.copyFile(candidatePath, finalPath);
        return "./" + path.relative(ROOT_DIR, finalPath).replace(/\\/g, "/");
      }
    } catch {
      // fall through
    }
    return "";
  }

  const cleanUrl = decoded.startsWith("//") ? `https:${decoded}` : decoded;

  const res = await fetch(cleanUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      Accept: "image/avif,image/webp,image/png,image/*,*/*;q=0.8",
      Referer: "https://www.hltv.org/"
    }
  });
  if (!res.ok) {
    console.warn(`  [!] Не вдалося завантажити картинку (${res.status}): ${cleanUrl}`);
    return "";
  }

  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  let ext = ".png";
  if (contentType.includes("webp") || cleanUrl.includes(".webp")) ext = ".webp";
  else if (contentType.includes("svg") || cleanUrl.includes(".svg")) ext = ".svg";
  else if (contentType.includes("jpeg") || contentType.includes("jpg")) ext = ".jpg";

  const finalPath = `${destBasePath}${ext}`;
  const buffer = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(finalPath, buffer);

  return "./" + path.relative(ROOT_DIR, finalPath).replace(/\\/g, "/");
}

async function cropBottomPercent(filePath, removeRatio = 0.4) {
  if (!filePath || process.platform !== "win32") return;
  const ext = path.extname(filePath).toLowerCase();
  if (ext !== ".png" && ext !== ".jpg" && ext !== ".jpeg") return;
  const keepRatio = Math.max(0.2, Math.min(1, 1 - removeRatio));
  const absPath = path.resolve(filePath).replace(/'/g, "''");
  const psScript = `
Add-Type -AssemblyName System.Drawing
$p = '${absPath}'
$bytes = [System.IO.File]::ReadAllBytes($p)
$ms = New-Object System.IO.MemoryStream(,$bytes)
$src = [System.Drawing.Bitmap]::FromStream($ms)
$newH = [Math]::Max(1, [int][Math]::Round($src.Height * ${keepRatio}))
$dst = New-Object System.Drawing.Bitmap($src.Width, $newH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($dst)
$g.Clear([System.Drawing.Color]::Transparent)
$g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $src.Width, $newH)), (New-Object System.Drawing.Rectangle(0, 0, $src.Width, $newH)), [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose(); $src.Dispose(); $ms.Dispose()
$dst.Save($p, [System.Drawing.Imaging.ImageFormat]::Png)
$dst.Dispose()
`;
  try {
    await execFileAsync("powershell", ["-NoProfile", "-Command", psScript]);
  } catch (err) {
    console.warn(`  [!] Не вдалося обрізати фото ${path.basename(filePath)}: ${err.message}`);
  }
}

async function findExistingLocalAsset(destBasePath) {
  for (const ext of [".png", ".webp", ".svg", ".jpg", ".jpeg"]) {
    const p = `${destBasePath}${ext}`;
    try {
      const st = await fs.stat(p);
      if (st.isFile()) {
        return "./" + path.relative(ROOT_DIR, p).replace(/\\/g, "/");
      }
    } catch {
      // continue
    }
  }
  return "";
}

function parseTeamPageHtml(html, fallbackName = "TEAM") {
  // Team name
  const nameMatch =
    html.match(/<h1[^>]*class="[^"]*profile-team-name[^"]*"[^>]*>([^<]+)<\/h1>/i) ||
    html.match(/<title>([^<|–-]+?)\s+team\s+overview/i);
  const teamName = decodeHtmlEntities((nameMatch ? nameMatch[1] : fallbackName).trim());

  // Team logo from profile-team-logo-container
  const logoContainerMatch = html.match(/<div class="profile-team-logo-container">([\s\S]{0,600}?)<\/div>/i);
  const logoScope = logoContainerMatch ? logoContainerMatch[1] : html;
  const logoMatch =
    logoScope.match(/<img[^>]+src="([^"]*img-cdn\.hltv\.org\/teamlogo\/[^"]+)"/i) ||
    logoScope.match(/<img[^>]+src="([^"]+)"/i);
  const teamLogoUrl = logoMatch ? decodeHtmlEntities(logoMatch[1]) : "";

  // Restrict to the active 5-player bodyshot-team block
  const rosterStart = html.indexOf('class="bodyshot-team');
  let rosterHtml = html;
  if (rosterStart >= 0) {
    const coverIdx = html.indexOf('<div class="coverImage">', rosterStart);
    rosterHtml = coverIdx > rosterStart
      ? html.slice(rosterStart, coverIdx)
      : html.slice(rosterStart, rosterStart + 12000);
  }

  const players = [];
  const seen = new Set();

  const playerAnchorRegex = /<a[^>]+href="((?:https?:\/\/(?:www\.)?hltv\.org)?\/player\/\d+\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = playerAnchorRegex.exec(rosterHtml)) !== null) {
    const rawHref = match[1];
    const href = rawHref.startsWith("http") ? rawHref : `https://www.hltv.org${rawHref}`;
    const inner = match[2];
    if (!/bodyshot-team-img|playerbodyshot/i.test(inner)) continue;

    const nickMatch =
      inner.match(/<span class="text-ellipsis bold">([^<]+)<\/span>/i) ||
      href.match(/\/player\/\d+\/([^/?#]+)/i);
    const nick = decodeHtmlEntities((nickMatch ? nickMatch[1] : "").trim());
    if (!nick) continue;

    const key = nick.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const imgMatch =
      inner.match(/<img[^>]+src="([^"]*img-cdn\.hltv\.org\/playerbodyshot\/[^"]+)"/i) ||
      inner.match(/<img[^>]+src="([^"]+)"[^>]*class="[^"]*bodyshot-team-img[^"]*"/i) ||
      inner.match(/<img[^>]+class="[^"]*bodyshot-team-img[^"]*"[^>]+src="([^"]+)"/i);

    const flagCodeMatch = inner.match(/<img[^>]+src="[^"]*\/([A-Z]{2})\.(?:gif|png|svg)"[^>]*class="[^"]*flag/i)
      || inner.match(/\/flags\/[^/]+\/([A-Z]{2})\.(?:gif|png|svg)/i);
    const flagTitleMatch = inner.match(/<img[^>]+class="[^"]*flag[^"]*"[^>]+title="([^"]+)"/i);
    const country = flagTitleMatch ? flagTitleMatch[1].trim().toLowerCase() : "";
    const flag = flagCodeMatch
      ? flagCodeMatch[1].toUpperCase()
      : (COUNTRY_TO_FLAG[country] || "EU");

    let role = "RIF";
    if (/role-pill--awp/i.test(inner)) role = "AWP";
    else if (/role-pill--igl/i.test(inner)) role = "IGL";

    players.push({
      nick,
      profileUrl: href,
      bodyshotUrl: imgMatch ? decodeHtmlEntities(imgMatch[1]) : "",
      flag,
      role
    });
  }

  return { teamName, teamLogoUrl, players };
}

function parsePlayerStatsFromHtml(html) {
  // Rating 3.0 or 2.1
  const ratingMatch =
    html.match(/Rating\s*3\.0[\s\S]{0,200}?(\d\.\d{2})/i) ||
    html.match(/Rating\s*2\.\d[\s\S]{0,200}?(\d\.\d{2})/i);
  const rating = ratingMatch ? parseFloat(ratingMatch[1]) : null;

  const extractBar = (label) => {
    const re = new RegExp(`${label}[\\s\\S]{0,180}?(\\d{1,3})\\s*<[^>]*>\\s*\\/100|${label}[\\s\\S]{0,120}?(\\d{1,3})\\/100`, "i");
    const m = html.match(re);
    if (!m) return null;
    const val = parseInt(m[1] || m[2], 10);
    return Number.isFinite(val) ? val : null;
  };

  const raw = {
    fir: extractBar("Firepower"),
    ent: extractBar("Entrying"),
    trd: extractBar("Trading"),
    opn: extractBar("Opening"),
    cls: extractBar("Closing"),
    snp: extractBar("Sniping"),
    utl: extractBar("Utility")
  };

  return { rating, raw };
}

async function loadExistingTeamsJson() {
  try {
    const content = await fs.readFile(TEAMS_JSON_PATH, "utf8");
    const parsed = JSON.parse(content);
    if (parsed && Array.isArray(parsed.teams)) return parsed;
  } catch {
    // start fresh
  }
  return { teams: [] };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    console.log(`
HLTV Team -> CS2 Cards Importer

Використання:
  node scripts/import-hltv-team.mjs https://www.hltv.org/team/8297/furia
  node scripts/import-hltv-team.mjs --from-html ./furia.html
`);
    process.exit(0);
  }

  let html = "";
  let htmlDir = ROOT_DIR;
  let sourceUrl = "";
  let fallbackName = "TEAM";

  if (args[0] === "--from-html") {
    const htmlFile = args[1];
    if (!htmlFile) {
      console.error("Вкажи шлях до збереженого HTML-файлу: node scripts/import-hltv-team.mjs --from-html ./furia.html");
      process.exit(1);
    }
    const absHtmlFile = path.resolve(htmlFile);
    htmlDir = path.dirname(absHtmlFile);
    html = await fs.readFile(absHtmlFile, "utf8");
    fallbackName = path.basename(htmlFile, path.extname(htmlFile)).toUpperCase();
  } else {
    sourceUrl = args[0];
    if (!/^https?:\/\/(www\.)?hltv\.org\/team\/\d+/i.test(sourceUrl)) {
      console.error("Очікується посилання виду: https://www.hltv.org/team/8297/furia");
      process.exit(1);
    }
    const urlSlug = sourceUrl.split("/").filter(Boolean).pop() || "team";
    fallbackName = urlSlug.toUpperCase();
    console.log(`Завантажую сторінку команди: ${sourceUrl}`);
    try {
      html = await fetchText(sourceUrl);
    } catch (err) {
      if (err && err.code === "HLTV_CLOUDFLARE_BLOCK") {
        console.error(`
[!] HLTV.org заблокував автоматичний запит (Cloudflare HTTP ${err.status}).
    Щоб витягнути фото без проблем за 5 секунд:
    1. Відкрий у своєму браузері: ${sourceUrl}
    2. Натисни Ctrl + S -> збережи як "Webpage, HTML Only" (наприклад furia.html)
    3. Запусти:
       node scripts/import-hltv-team.mjs --from-html furia.html
`);
        process.exit(2);
      }
      throw err;
    }
  }

  await fs.mkdir(PLAYERS_DIR, { recursive: true });
  await fs.mkdir(TEAMS_DIR, { recursive: true });
  await fs.mkdir(path.dirname(TEAMS_JSON_PATH), { recursive: true });

  const { teamName, teamLogoUrl, players } = parseTeamPageHtml(html, fallbackName);
  if (players.length === 0) {
    console.error("[!] Не вдалося знайти гравців у HTML. Переконайся, що це сторінка команди HLTV (/team/...).");
    process.exit(1);
  }

  const teamId = slugify(teamName);
  const teamTag = teamName.toUpperCase().slice(0, 8);
  console.log(`Знайдено команду: ${teamName} (${players.length} гравців)`);

  let localLogoPath = "";
  const logoDestBase = path.join(TEAMS_DIR, `${teamId}_logo`);
  if (teamLogoUrl) {
    console.log(`  Завантажую лого команди...`);
    localLogoPath = await copyOrDownloadImage(teamLogoUrl, logoDestBase, htmlDir);
  }
  if (!localLogoPath) {
    localLogoPath = await findExistingLocalAsset(logoDestBase);
  }

  const builtPlayers = [];
  for (const p of players) {
    const pId = slugify(p.nick);
    const avatarDestBase = path.join(PLAYERS_DIR, pId);
    console.log(`  Гравець: ${p.nick} (${p.flag})`);
    let localAvatarPath = "";
    if (p.bodyshotUrl) {
      localAvatarPath = await copyOrDownloadImage(p.bodyshotUrl, avatarDestBase, htmlDir);
      if (localAvatarPath) {
        await cropBottomPercent(path.resolve(ROOT_DIR, localAvatarPath), 0.4);
      }
    }
    if (!localAvatarPath) {
      localAvatarPath = await findExistingLocalAsset(avatarDestBase);
    }

    let rating = 1.08;
    let role = p.role || "RIF";
    let stats = { fir: 78, ent: 72, trd: 74, opn: 76, cls: 75, utl: 74 };

    // Try fetching player page stats only when running from live URL
    if (sourceUrl && p.profileUrl) {
      try {
        const pHtml = await fetchText(p.profileUrl);
        const parsed = parsePlayerStatsFromHtml(pHtml);
        if (parsed.rating) rating = parsed.rating;
        if (parsed.raw.snp !== null && parsed.raw.snp >= 55) role = "AWP";
        if (parsed.raw.fir !== null) stats.fir = hltvStatToFifa(parsed.raw.fir);
        if (parsed.raw.ent !== null) stats.ent = hltvStatToFifa(parsed.raw.ent);
        if (parsed.raw.trd !== null) stats.trd = hltvStatToFifa(parsed.raw.trd);
        if (parsed.raw.opn !== null) stats.opn = hltvStatToFifa(parsed.raw.opn);
        if (parsed.raw.cls !== null) stats.cls = hltvStatToFifa(parsed.raw.cls);
        if (parsed.raw.utl !== null) stats.utl = hltvStatToFifa(parsed.raw.utl);
      } catch {
        // Keep defaults if player stats page is rate-limited
      }
    }

    builtPlayers.push({
      id: pId,
      name: p.nick.toUpperCase(),
      team: teamTag,
      teamLogo: localLogoPath,
      role,
      flag: p.flag,
      badge: `${teamTag} ROSTER`,
      footer: teamName.toUpperCase(),
      color: "#e88a2e",
      fx: "carbon",
      statLang: "en",
      avatar: localAvatarPath,
      rating,
      ovr: hltvRatingToFifaOvr(rating),
      stats
    });
  }

  const db = await loadExistingTeamsJson();
  const teamEntry = {
    id: teamId,
    name: teamName,
    tag: teamTag,
    logo: localLogoPath,
    color: "#e88a2e",
    fx: "carbon",
    players: builtPlayers
  };

  const existingIdx = db.teams.findIndex((t) => t.id === teamId);
  if (existingIdx >= 0) {
    db.teams[existingIdx] = teamEntry;
  } else {
    db.teams.unshift(teamEntry);
  }

  await fs.writeFile(TEAMS_JSON_PATH, JSON.stringify(db, null, 2) + "\n", "utf8");
  console.log(`\nГотово! Команду ${teamName} збережено в data/teams.json.`);
  console.log(`Фото гравців збережено в assets/players/ — відкрий сайт через "npx serve ." і обери ${teamName}.`);
}

main().catch((err) => {
  console.error("Помилка:", err.message || err);
  process.exit(1);
});
