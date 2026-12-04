import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { put } from '@vercel/blob';

const execFileAsync = promisify(execFile);

const ROOT_DIR = process.cwd();
const DRIVE_ROOT_FOLDER_ID = '1q5GkkqM49cPmhjpDQyn-usx-yBbhdmO0';
const MANIFEST_PATH = path.join(ROOT_DIR, 'src', 'data', 'workVideosManifest.json');
const POSTERS_DIR = path.join(ROOT_DIR, 'public', 'images', 'work');
const TEMP_DIR = path.join(os.tmpdir(), 'neverand-work-sync');
const CONCURRENCY = 3;
const FORCE = process.argv.includes('--force');

// Metadatos editoriales limpios para los archivos actuales (los nuevos se limpian automáticamente)
const KNOWN_METADATA = {
  'EDUCACIONAL - Hook A (Viral 95%) - CTA DM.mp4': {
    creator: 'Negocios Online',
    title: 'Hook 95% · Estrategia y dirección visual',
    order: 1,
  },
  'INTRO3.mp4': {
    creator: 'Mercados Financieros',
    title: 'Intro editorial de entrevista y negocios',
    order: 2,
  },
  'IntroVideoAlekai.mp4': {
    creator: 'Alekai',
    title: 'Intro narrativa de alto impacto',
    order: 3,
  },
  'Rolex Intro Finale.mp4': {
    creator: 'Lujo & Storytelling',
    title: 'Intro documental de Rolex',
    order: 4,
  },
  'VSL POL.mp4': {
    creator: 'VSL Comercial',
    title: 'VSL de conversión · +100 casos de éxito',
    order: 5,
  },
  'E17 (Intro).mp4': {
    creator: 'Trading & Finanzas',
    title: 'Su primer retiro real en trading',
    order: 6,
  },
  'E19 (Intro Horizontal).mp4': {
    creator: 'Intro Documental',
    title: 'Storytelling visual y motion graphics',
    order: 7,
  },
  'INTRO VFX.mp4': {
    creator: 'YouTube VFX',
    title: 'Intro cinematográfica con VFX',
    order: 8,
  },
  'INTRO VFX VIDEO 3.mp4': {
    creator: 'YouTube VFX',
    title: 'Intro editorial con montaje VFX',
    order: 9,
  },
  'Torete Fubtol.mp4': {
    creator: 'Torete',
    title: 'Reto de fútbol · Ritmo y gráficos dinámicos',
    order: 1,
  },
  'O3-G47 Torete.mp4': {
    creator: 'Torete',
    title: 'Vlog vertical · Storytelling de viaje',
    order: 2,
  },
  'Alekai.mp4': {
    creator: 'Alekai',
    title: 'Hook viral y montaje de alta retención',
    order: 3,
  },
  'YTSave.to_Shorts_Media_w5lUasTH8ec_Transforma-tus-sueños-en-OBJETIVOS-desarrollopersonal-motivacion-objetivos-aleka_001_1080p.mp4': {
    creator: 'Alekai',
    title: 'Transforma tus sueños en objetivos',
    order: 4,
  },
  'YTSave.to_Shorts_Media_wILG26Rmya8_Como-tener-un-GLOW-UP-desarrollopersonal-atractivo-motivacion-alekai_001_1080p.mp4': {
    creator: 'Alekai',
    title: 'Cómo tener un Glow Up · Edición dinámica',
    order: 5,
  },
  'VidTinoMossu.mp4': {
    creator: 'Tino Mossu',
    title: 'Clip de negocios y autoridad orgánica',
    order: 6,
  },
  'VidTinoMossu2.mp4': {
    creator: 'Tino Mossu',
    title: 'Pieza de autoridad y conversión en formato corto',
    order: 7,
  },
  'Merca1.mp4': {
    creator: 'Merkadiere',
    title: 'Dirección visual y marca personal',
    order: 8,
  },
  'Merca2.mp4': {
    creator: 'Merkadiere',
    title: 'Storytelling limpio en formato vertical',
    order: 9,
  },
  'Isma.mp4': {
    creator: 'Isma',
    title: 'Edición dinámica de marca personal',
    order: 10,
  },
  'ISMA8.mp4': {
    creator: 'Isma',
    title: 'Retención rápida y subtítulos de marca',
    order: 11,
  },
  'OnMyWay1.mp4': {
    creator: 'On My Way',
    title: 'Narrativa visual y pacing ágil',
    order: 12,
  },
  'OnMyWay2.mp4': {
    creator: 'On My Way',
    title: 'Montaje dinámico en formato corto',
    order: 13,
  },
  '5 AJUSTES DE IG.mp4': {
    creator: 'Crecimiento IG',
    title: '5 ajustes clave para el alcance en Instagram',
    order: 14,
  },
  '5 reglas.mp4': {
    creator: 'Marca Personal',
    title: '5 reglas clave con pacing de autoridad',
    order: 15,
  },
  'COMO HABLAR CON LOS CLIENTES.mp4': {
    creator: 'Ventas & Closing',
    title: 'Cómo hablar con los clientes para cerrar',
    order: 16,
  },
  'AO3-G10 Jose CTA 1.mp4': {
    creator: 'Short-Form Comercial',
    title: 'Hook visual 94% y llamado a la acción',
    order: 17,
  },
  'AO5-G7 CTA AD.mp4': {
    creator: 'Short-Form Motor',
    title: 'Estructura en lista y retención visual',
    order: 18,
  },
  'AP5-G1 PSV.mp4': {
    creator: 'Short-Form Narrativo',
    title: 'Storytelling directo con subtítulos de alto contraste',
    order: 19,
  },
  'CLIP1.mp4': {
    creator: 'Short-Form Dinámico',
    title: 'Recorte dinámico y composición en capas',
    order: 20,
  },
  '01_CREDIBILIDAD_1.mp4': {
    creator: 'Marca Personal',
    title: 'Prueba de autoridad en orgánico',
    order: 21,
  },
  'VALOR - Hook A (Por qué no atraes clientes) - CTA DM.mp4': {
    creator: 'Captación Orgánica',
    title: 'Los 4 pasos para generar clientes cualificados',
    order: 22,
  },
  'Heras - Sound - Video (1).mp4': {
    creator: 'Heras',
    title: 'Sound design y edición de alto ritmo',
    order: 23,
  },
};

function loadEnvLocal() {
  const envPath = path.join(ROOT_DIR, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

function slugify(input) {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function deriveMeta(fileName, format) {
  if (KNOWN_METADATA[fileName]) return KNOWN_METADATA[fileName];
  const clean = fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const title = clean.charAt(0).toUpperCase() + clean.slice(1);
  return {
    creator: format === 'youtube' ? 'Neverand · Largo' : 'Neverand · Short',
    title,
    order: 999,
  };
}

function getDriveDownloadUrl(fileId) {
  return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download&confirm=t`;
}

async function listDriveFolder(folderId) {
  const url = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Drive folder ${folderId} returned HTTP ${res.status}`);
  const html = await res.text();
  const entryRe = /id="entry-([^"]+)"[\s\S]*?class="flip-entry-title">([^<]+)<\/div>/g;
  const entries = [];
  let match;
  while ((match = entryRe.exec(html)) !== null) {
    const chunk = match[0];
    const name = match[2]
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .trim();
    const isFolder = chunk.includes('/drive/folders/');
    entries.push({ id: match[1], name, isFolder });
  }
  return entries;
}

async function discoverDriveVideos() {
  const rootEntries = await listDriveFolder(DRIVE_ROOT_FOLDER_ID);
  const discovered = [];

  for (const entry of rootEntries) {
    if (entry.isFolder) {
      const lower = entry.name.toLowerCase();
      const format = lower.includes('horiz') ? 'youtube' : 'short';
      const children = await listDriveFolder(entry.id);
      for (const child of children) {
        if (!child.isFolder && /\.(mp4|mov|webm|m4v)$/i.test(child.name)) {
          discovered.push({ driveId: child.id, fileName: child.name, format });
        }
      }
    } else if (/\.(mp4|mov|webm|m4v)$/i.test(entry.name)) {
      discovered.push({ driveId: entry.id, fileName: entry.name, format: 'short' });
    }
  }

  return discovered;
}

async function probeVideo(urlOrPath) {
  const { stdout } = await execFileAsync(
    'ffprobe',
    [
      '-v',
      'error',
      '-select_streams',
      'v:0',
      '-show_entries',
      'stream=width,height:format=duration',
      '-of',
      'json',
      urlOrPath,
    ],
    { timeout: 30000 }
  );
  const parsed = JSON.parse(stdout);
  const stream = parsed.streams?.[0] || {};
  return {
    width: Number(stream.width || 0),
    height: Number(stream.height || 0),
    durationSec: Number(parsed.format?.duration || 0),
  };
}

async function transcodeOptimizedMp4(inputUrl, outputPath, isHorizontal) {
  // H.264 720p + movflags +faststart + GOP 2s: arranque instantáneo (<0.25s) en iOS/Android/Desktop
  const vf =
    "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))',fps=30,format=yuv420p";

  const args = [
    '-y',
    '-hide_banner',
    '-loglevel',
    'error',
    '-reconnect',
    '1',
    '-reconnect_streamed',
    '1',
    '-reconnect_delay_max',
    '5',
    '-i',
    inputUrl,
    '-map',
    '0:v:0',
    '-map',
    '0:a:0?',
    '-vf',
    vf,
    '-c:v',
    'libx264',
    '-profile:v',
    'main',
    '-level',
    '4.0',
    '-preset',
    'veryfast',
    '-crf',
    isHorizontal ? '26' : '25',
    '-maxrate',
    isHorizontal ? '1150k' : '1200k',
    '-bufsize',
    '2400k',
    '-g',
    '60',
    '-keyint_min',
    '60',
    '-sc_threshold',
    '0',
    '-c:a',
    'aac',
    '-b:a',
    '96k',
    '-ac',
    '2',
    '-ar',
    '44100',
    '-movflags',
    '+faststart',
    outputPath,
  ];

  await execFileAsync('ffmpeg', args, { timeout: 600000 });
}

async function extractBestPoster(localVideoPath, posterPath, durationSec) {
  // Salta el primer 1.5s para evitar frames negros/fade-in y selecciona el frame más representativo con thumbnail=n=90
  const startSec = durationSec > 6 ? Math.min(2.0, durationSec * 0.08) : 0.4;
  const windowSec = durationSec > 18 ? 14 : Math.max(2, durationSec - startSec);

  const args = [
    '-y',
    '-hide_banner',
    '-loglevel',
    'error',
    '-ss',
    startSec.toFixed(2),
    '-t',
    windowSec.toFixed(2),
    '-i',
    localVideoPath,
    '-vf',
    'thumbnail=n=90',
    '-frames:v',
    '1',
    '-q:v',
    '2',
    posterPath,
  ];

  await execFileAsync('ffmpeg', args, { timeout: 60000 });
}

async function processItem(item, existingByDriveId, persistEntry) {
  const existing = existingByDriveId.get(item.driveId);
  const slug = slugify(item.fileName);
  const prefix = item.format === 'youtube' ? 'h' : 'v';
  const id = `w-${prefix}-${slug}`;
  const posterFileName = `${prefix}-${slug}.jpg`;
  const posterAbsPath = path.join(POSTERS_DIR, posterFileName);
  const posterPublicPath = `/images/work/${posterFileName}`;
  const meta = deriveMeta(item.fileName, item.format);

  const existingPosterAbs = existing?.image
    ? path.join(ROOT_DIR, 'public', existing.image.replace(/^\/+/, ''))
    : posterAbsPath;

  if (
    !FORCE &&
    existing &&
    existing.videoSrc &&
    fs.existsSync(existingPosterAbs)
  ) {
    console.log(`[SKIP] ${item.fileName} (ya optimizado y en Vercel Blob)`);
    return {
      ...existing,
      creator: meta.creator,
      title: meta.title,
      format: item.format,
      formatLabel: item.format === 'youtube' ? 'Horizontal · 16:9' : 'Vertical · 9:16',
      order: meta.order,
    };
  }

  const downloadUrl = getDriveDownloadUrl(item.driveId);
  const tempMp4 = path.join(TEMP_DIR, `${prefix}-${slug}.mp4`);

  const t0 = Date.now();
  console.log(`[START] ${item.fileName} (${item.format === 'youtube' ? '16:9' : '9:16'})...`);

  const probe = await probeVideo(downloadUrl);
  const isHorizontal = item.format === 'youtube';

  await transcodeOptimizedMp4(downloadUrl, tempMp4, isHorizontal);
  const outStats = fs.statSync(tempMp4);
  const outMb = (outStats.size / (1024 * 1024)).toFixed(2);

  await extractBestPoster(tempMp4, posterAbsPath, probe.durationSec);

  const blobPathname = `work/${prefix}-${slug}.mp4`;
  const fileBuffer = fs.readFileSync(tempMp4);
  const blob = await put(blobPathname, fileBuffer, {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'video/mp4',
    cacheControlMaxAge: 31536000,
    multipart: outStats.size > 4.5 * 1024 * 1024,
  });

  // Limpia el archivo temporal para no ocupar espacio en disco
  try {
    fs.unlinkSync(tempMp4);
  } catch {
    // ignore
  }

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`[DONE]  ${item.fileName} -> ${outMb} MB en ${elapsed}s -> ${blob.url}`);

  const record = {
    id,
    driveId: item.driveId,
    fileName: item.fileName,
    creator: meta.creator,
    title: meta.title,
    format: item.format,
    formatLabel: item.format === 'youtube' ? 'Horizontal · 16:9' : 'Vertical · 9:16',
    videoSrc: blob.url,
    image: posterPublicPath,
    durationSec: Math.round(probe.durationSec),
    sizeKb: Math.round(outStats.size / 1024),
    order: meta.order,
  };
  persistEntry(record);
  return record;
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, next));
  return results;
}

function saveManifest(map) {
  const list = [...map.values()].sort((a, b) => {
    if (a.format !== b.format) return a.format === 'youtube' ? -1 : 1;
    const oa = a.order ?? KNOWN_METADATA[a.fileName]?.order ?? 999;
    const ob = b.order ?? KNOWN_METADATA[b.fileName]?.order ?? 999;
    if (oa !== ob) return oa - ob;
    return a.fileName.localeCompare(b.fileName);
  });
  const clean = list.map((item) => {
    const copy = { ...item };
    delete copy.order;
    return copy;
  });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(clean, null, 2) + '\n', 'utf8');
  return clean;
}

async function main() {
  loadEnvLocal();
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error('Falta BLOB_READ_WRITE_TOKEN en .env.local');
  }

  fs.mkdirSync(POSTERS_DIR, { recursive: true });
  fs.mkdirSync(TEMP_DIR, { recursive: true });

  let existingList = [];
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      existingList = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    } catch {
      existingList = [];
    }
  }
  const existingByDriveId = new Map(existingList.map((e) => [e.driveId, e]));
  const progressMap = new Map(existingByDriveId);

  const discovered = await discoverDriveVideos();
  console.log(`Encontrados ${discovered.length} videos en Google Drive.`);

  const persistEntry = (rec) => {
    progressMap.set(rec.driveId, rec);
    saveManifest(progressMap);
  };

  const processed = await runPool(discovered, CONCURRENCY, (item) =>
    processItem(item, existingByDriveId, persistEntry)
  );

  // Mantiene solo los videos actualmente presentes en la carpeta de Drive
  const activeMap = new Map(processed.map((rec) => [rec.driveId, rec]));
  const cleanManifest = saveManifest(activeMap);

  const totalMb = (
    cleanManifest.reduce((acc, item) => acc + (item.sizeKb || 0), 0) / 1024
  ).toFixed(1);
  console.log(
    `\nManifiesto actualizado: ${cleanManifest.length} videos (${totalMb} MB totales en Vercel Blob).`
  );
}

main().catch((err) => {
  console.error('Error en sincronización:', err);
  process.exit(1);
});
