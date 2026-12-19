const http = require("http");
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");

const root = __dirname;
const staticRoot = findStaticRoot(root);
const dataDir = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(root, "data");
const dataPath = path.join(dataDir, "state.json");
const port = Number(process.env.PORT || 5173);
const host = process.env.HOST || "0.0.0.0";
const maxBodyBytes = 150 * 1024 * 1024;
const adminPassword = process.env.ADMIN_PASSWORD || "lesson-admin";
const supabaseUrl = normalizeSupabaseUrl(process.env.SUPABASE_URL || "");
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabaseStateTable = process.env.SUPABASE_STATE_TABLE || "lesson_app_state";
const supabaseStateId = process.env.SUPABASE_STATE_ID || "main";
const supabaseStorageBucket = process.env.SUPABASE_STORAGE_BUCKET || "lesson-files";
const allowFileStateFallback = process.env.ALLOW_FILE_STATE_FALLBACK === "true" || !process.env.PORT;
const sessions = new Set();
let stateMutationQueue = Promise.resolve();

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml",
};

function send(response, status, body, contentType = "text/plain; charset=utf-8") {
  response.writeHead(status, {
    "Content-Type": contentType,
    "Cache-Control": "no-store",
  });
  response.end(body);
}

function findStaticRoot(baseDir) {
  const directIndex = path.join(baseDir, "index.html");
  if (fs.existsSync(directIndex)) return baseDir;

  const entries = fs.readdirSync(baseDir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (["node_modules", "data", ".git"].includes(entry.name)) continue;

    const candidate = path.join(baseDir, entry.name);
    if (fs.existsSync(path.join(candidate, "index.html"))) return candidate;
  }

  return baseDir;
}

function readJsonBody(request, maxBytes = maxBodyBytes) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Request body too large"));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch (error) {
        reject(error);
      }
    });
    request.on("error", reject);
  });
}

function hasSupabaseStorage() {
  return Boolean(supabaseUrl && supabaseServiceRoleKey);
}

function hasSupabaseFileStorage() {
  return Boolean(hasSupabaseStorage() && supabaseStorageBucket);
}

function normalizeSupabaseUrl(value) {
  const trimmed = value.trim().replace(/\/$/, "");
  if (!trimmed) return "";

  try {
    const url = new URL(trimmed);
    url.pathname = url.pathname.replace(/\/rest\/v1\/?$/, "");
    url.search = "";
    url.hash = "";
    return url.toString().replace(/\/$/, "");
  } catch {
    return trimmed.replace(/\/rest\/v1\/?$/, "");
  }
}

async function supabaseRequest(urlPath, options = {}) {
  const response = await fetch(`${supabaseUrl}${urlPath}`, {
    ...options,
    headers: {
      apikey: supabaseServiceRoleKey,
      Authorization: `Bearer ${supabaseServiceRoleKey}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Supabase request failed: ${response.status} ${detail}`);
  }

  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

async function supabaseStorageUpload(file) {
  if (!hasSupabaseFileStorage()) throw new Error("Supabase Storage is not configured");

  const match = String(file.data || "").match(/^data:([^;]+);base64,(.+)$/);
  if (!match) throw new Error("Invalid file data");

  const contentType = file.type || match[1] || "application/octet-stream";
  const buffer = Buffer.from(match[2], "base64");
  const filePath = createStoragePath(file.name || "file", contentType);
  const response = await fetch(
    `${supabaseUrl}/storage/v1/object/${encodeURIComponent(supabaseStorageBucket)}/${filePath
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`,
    {
      method: "POST",
      headers: {
        apikey: supabaseServiceRoleKey,
        Authorization: `Bearer ${supabaseServiceRoleKey}`,
        "Content-Type": contentType,
        "Cache-Control": "31536000",
        "x-upsert": "false",
      },
      body: buffer,
    },
  );

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Supabase storage upload failed: ${response.status} ${summarizeSupabaseError(detail)}`);
  }

  return {
    name: file.name || "첨부 파일",
    type: contentType,
    data: `${supabaseUrl}/storage/v1/object/public/${encodeURIComponent(supabaseStorageBucket)}/${filePath
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`,
    storagePath: filePath,
  };
}

function createStoragePath(name, contentType) {
  const extension = storageExtension(name, contentType);
  return `lesson-assets/${Date.now()}-${crypto.randomBytes(12).toString("hex")}${extension}`;
}

function storageExtension(name, contentType) {
  const fromName = path.extname(String(name)).toLowerCase().replace(/[^a-z0-9.]/g, "");
  if ([".png", ".jpg", ".jpeg", ".pdf", ".webp"].includes(fromName)) return fromName;

  const fromType = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "application/pdf": ".pdf",
  }[contentType];

  return fromType || "";
}

function summarizeSupabaseError(detail) {
  try {
    const parsed = JSON.parse(detail);
    return parsed.message || parsed.error || parsed.msg || detail;
  } catch {
    return detail;
  }
}

async function readSupabaseState() {
  const rows = await supabaseRequest(
    `/rest/v1/${encodeURIComponent(supabaseStateTable)}?id=eq.${encodeURIComponent(supabaseStateId)}&select=state&limit=1`,
    { method: "GET" },
  );
  return rows?.[0]?.state || null;
}

async function writeSupabaseState(state) {
  await supabaseRequest(`/rest/v1/${encodeURIComponent(supabaseStateTable)}?on_conflict=id`, {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({
      id: supabaseStateId,
      state,
      updated_at: new Date().toISOString(),
    }),
  });
}

function readFileState() {
  try {
    return JSON.parse(fs.readFileSync(dataPath, "utf8"));
  } catch {
    return null;
  }
}

function writeFileState(state) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(dataPath, JSON.stringify(state));
}

async function readState() {
  if (hasSupabaseStorage()) {
    const supabaseState = await readSupabaseState();
    if (supabaseState) return supabaseState;

    return null;
  }
  if (!allowFileStateFallback) {
    throw new Error("Persistent storage is not configured");
  }
  return readFileState();
}

async function writeState(state) {
  if (hasSupabaseStorage()) {
    await writeSupabaseState(state);
    return;
  }
  if (!allowFileStateFallback) {
    throw new Error("Persistent storage is not configured");
  }
  writeFileState(state);
}

function queueStateMutation(mutation) {
  const next = stateMutationQueue.catch(() => {}).then(mutation);
  stateMutationQueue = next.catch(() => {});
  return next;
}

function unique(items = []) {
  return [...new Set(items.filter(Boolean))];
}

function mergeLessonBlockAssets(existing = {}, incoming = {}) {
  const result = { ...(existing || {}) };
  Object.entries(incoming || {}).forEach(([blockId, assets]) => {
    const previous = result[blockId] || {};
    result[blockId] = {
      ...previous,
      ...(assets || {}),
      chords: unique([...(previous.chords || []), ...(assets?.chords || [])]),
      rhythms: unique([...(previous.rhythms || []), ...(assets?.rhythms || [])]),
    };
  });
  return result;
}

function isIncomingNewer(existing = {}, incoming = {}) {
  const existingTime = Date.parse(existing.updatedAt || "");
  const incomingTime = Date.parse(incoming.updatedAt || "");
  if (Number.isNaN(existingTime) && Number.isNaN(incomingTime)) return true;
  if (Number.isNaN(existingTime)) return true;
  if (Number.isNaN(incomingTime)) return false;
  return incomingTime >= existingTime;
}

function mergeLessons(serverLessons = [], incomingLessons = []) {
  const lessons = new Map();

  serverLessons.forEach((lesson) => {
    lessons.set(lesson.id, {
      ...lesson,
      blockIds: unique(lesson.blockIds || lesson.materialIds || []),
    });
  });

  incomingLessons.forEach((lesson) => {
    const existing = lessons.get(lesson.id);
    const base = existing && !isIncomingNewer(existing, lesson) ? existing : { ...(existing || {}), ...lesson };
    lessons.set(lesson.id, {
      ...base,
      blockIds: unique([...(existing?.blockIds || []), ...(lesson.blockIds || lesson.materialIds || [])]),
      blockAssets: mergeLessonBlockAssets(existing?.blockAssets, lesson.blockAssets),
    });
  });

  return [...lessons.values()];
}

function mergeStudents(serverStudents = [], incomingStudents = []) {
  const students = new Map();

  serverStudents.forEach((student) => {
    students.set(student.id, {
      ...student,
      lessons: mergeLessons([], student.lessons || []),
    });
  });

  incomingStudents.forEach((student) => {
    const existing = students.get(student.id);
    students.set(student.id, {
      ...(existing || {}),
      ...student,
      theoryPractice: mergeTheoryPractice(existing?.theoryPractice, student.theoryPractice),
      lessons: mergeLessons(existing?.lessons || [], student.lessons || []),
    });
  });

  return [...students.values()];
}

function mergeTheoryPractice(existing = {}, incoming = {}) {
  const existingTime = Date.parse(existing?.updatedAt || "");
  const incomingTime = Date.parse(incoming?.updatedAt || "");
  if (!Number.isNaN(existingTime) || !Number.isNaN(incomingTime)) {
    if (Number.isNaN(incomingTime)) return existing;
    if (Number.isNaN(existingTime) || incomingTime >= existingTime) return incoming;
    return existing;
  }
  return mergeTheoryValues(existing, incoming);
}

function mergeTheoryValues(existing, incoming) {
  if (Array.isArray(existing) || Array.isArray(incoming)) {
    const previous = Array.isArray(existing) ? existing : [];
    const next = Array.isArray(incoming) ? incoming : [];
    return Array.from({ length: Math.max(previous.length, next.length) }, (_, index) => mergeTheoryValues(previous[index], next[index]));
  }
  if ((existing && typeof existing === "object") || (incoming && typeof incoming === "object")) {
    const previous = existing && typeof existing === "object" ? existing : {};
    const next = incoming && typeof incoming === "object" ? incoming : {};
    return Object.fromEntries([...new Set([...Object.keys(previous), ...Object.keys(next)])].map((key) => [key, mergeTheoryValues(previous[key], next[key])]));
  }
  if (incoming === "" || incoming === null || incoming === undefined) return existing ?? incoming ?? "";
  return incoming;
}

function mergeBlocks(serverBlocks = [], incomingBlocks = []) {
  const blocks = new Map();
  serverBlocks.forEach((block) => blocks.set(block.id, block));
  incomingBlocks.forEach((block) => {
    const existing = blocks.get(block.id);
    if (!existing || isIncomingNewer(existing, block)) {
      blocks.set(block.id, { ...(existing || {}), ...block });
    }
  });
  return [...blocks.values()];
}

function mergeState(serverState, incomingState) {
  if (!serverState) return incomingState;
  return {
    ...serverState,
    ...incomingState,
    resourceLibraryUrl: incomingState.resourceLibraryUrl ?? serverState.resourceLibraryUrl ?? "",
    usefulSites: incomingState.usefulSites ?? serverState.usefulSites ?? [],
    blocks: mergeBlocks(serverState.blocks || [], incomingState.blocks || []),
    customChords: mergeCustomChords(serverState.customChords || [], incomingState.customChords || []),
    customRhythms: mergeCustomRhythms(serverState.customRhythms || [], incomingState.customRhythms || []),
    students: mergeStudents(serverState.students || [], incomingState.students || []),
  };
}

function preserveTheoryOnOverwrite(serverState, incomingState) {
  if (!serverState) return incomingState;
  const existingStudents = new Map((serverState.students || []).map((student) => [student.id, student]));
  return {
    ...incomingState,
    students: (incomingState.students || []).map((student) => {
      const existing = existingStudents.get(student.id);
      if (!existing) return student;
      return {
        ...student,
        theoryPractice: mergeTheoryPractice(existing.theoryPractice, student.theoryPractice),
        theoryPracticeHistory: existing.theoryPracticeHistory || student.theoryPracticeHistory,
      };
    }),
  };
}

function mergeCustomChords(serverChords = [], incomingChords = []) {
  const chords = new Map();
  const keyFor = (chord) => chord.id || `${chord.studentId || "global"}:${String(chord.name || "").trim().toLowerCase()}`;
  serverChords.forEach((chord) => chords.set(keyFor(chord), chord));
  incomingChords.forEach((chord) => {
    const key = keyFor(chord);
    const existing = chords.get(key);
    if (!existing || isIncomingNewer(existing, chord)) {
      chords.set(key, { ...(existing || {}), ...chord });
    }
  });
  return [...chords.values()];
}

function mergeCustomRhythms(serverRhythms = [], incomingRhythms = []) {
  const rhythms = new Map(serverRhythms.map((rhythm) => [rhythm.id, rhythm]));
  incomingRhythms.forEach((rhythm) => {
    const existing = rhythms.get(rhythm.id);
    if (!existing || isIncomingNewer(existing, rhythm)) rhythms.set(rhythm.id, { ...(existing || {}), ...rhythm });
  });
  return [...rhythms.values()];
}

function isAuthorized(request) {
  const header = request.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  return sessions.has(token);
}

function requireAuth(request, response) {
  if (isAuthorized(request)) return true;
  send(response, 401, JSON.stringify({ error: "Unauthorized" }), "application/json; charset=utf-8");
  return false;
}

function serveFile(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const rawPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const filePath = path.normalize(path.join(staticRoot, rawPath));

  if (!filePath.startsWith(staticRoot) || filePath.startsWith(path.join(root, "data"))) {
    send(response, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      send(
        response,
        404,
        `Not found: ${rawPath}\nStatic root: ${staticRoot}\nFiles: ${fs.readdirSync(staticRoot).join(", ")}`,
      );
      return;
    }
    const contentType = mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    send(response, 200, data, contentType);
  });
}

async function handleApiState(request, response) {
  if (!requireAuth(request, response)) return;

  if (request.method === "GET") {
    try {
      const state = await readState();
      if (!state) send(response, 204, "");
      else send(response, 200, JSON.stringify(state), "application/json; charset=utf-8");
    } catch (error) {
      console.error(error);
      send(response, 500, JSON.stringify({ error: "State storage unavailable" }), "application/json; charset=utf-8");
    }
    return;
  }

  if (request.method !== "POST") {
    send(response, 405, "Method not allowed");
    return;
  }

  readJsonBody(request)
    .then(async (body) => {
      const saveMode = request.headers["x-save-mode"] || "merge";
      await queueStateMutation(async () => {
        const serverState = await readState();
        const stateToWrite = saveMode === "overwrite"
          ? preserveTheoryOnOverwrite(serverState, body)
          : mergeState(serverState, body);
        await writeState(stateToWrite);
      });
      send(response, 200, JSON.stringify({ ok: true }), "application/json; charset=utf-8");
    })
    .catch((error) => {
      console.error(error);
      send(
        response,
        500,
        JSON.stringify({
          error: "Unable to save state",
          detail: error.message || String(error),
        }),
        "application/json; charset=utf-8",
      );
    });
}

function handleLogin(request, response) {
  if (request.method !== "POST") {
    send(response, 405, "Method not allowed");
    return;
  }

  readJsonBody(request, 1024 * 10)
    .then((body) => {
      if (body.password !== adminPassword) {
        send(response, 401, JSON.stringify({ error: "Invalid password" }), "application/json; charset=utf-8");
        return;
      }
      const token = crypto.randomBytes(32).toString("hex");
      sessions.add(token);
      send(response, 200, JSON.stringify({ token }), "application/json; charset=utf-8");
    })
    .catch(() => {
      send(response, 400, "Invalid JSON");
    });
}

function handleUpload(request, response) {
  if (!requireAuth(request, response)) return;

  if (request.method !== "POST") {
    send(response, 405, "Method not allowed");
    return;
  }

  readJsonBody(request)
    .then(async (body) => {
      const resource = await supabaseStorageUpload(body);
      send(response, 200, JSON.stringify(resource), "application/json; charset=utf-8");
    })
    .catch((error) => {
      console.error(error);
      send(
        response,
        500,
        JSON.stringify({
          error: "Unable to upload file",
          detail: error.message || String(error),
        }),
        "application/json; charset=utf-8",
      );
    });
}

async function handlePublicRoom(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const roomId = url.searchParams.get("room");
  let state = null;
  try {
    state = await readState();
  } catch (error) {
    console.error(error);
    send(response, 500, JSON.stringify({ error: "Room storage unavailable" }), "application/json; charset=utf-8");
    return;
  }
  const student = state?.students?.find((item) => item.id === roomId);

  if (!state || !student) {
    send(response, 404, JSON.stringify({ error: "Room not found" }), "application/json; charset=utf-8");
    return;
  }

  if (request.method === "POST") {
    try {
      const body = await readJsonBody(request, 256 * 1024);
      await queueStateMutation(async () => {
        const latestState = await readState();
        const latestStudent = latestState?.students?.find((item) => item.id === roomId);
        if (!latestStudent) throw new Error("Room not found");
        if (Array.isArray(body.theoryPatch)) {
          const applied = applyTheoryPatch(latestStudent.theoryPractice, body.theoryPatch);
          latestStudent.theoryPractice = applied.theoryPractice;
          if (applied.previousValues.length) {
            latestStudent.theoryPracticeHistory = [
              ...(Array.isArray(latestStudent.theoryPracticeHistory) ? latestStudent.theoryPracticeHistory : []),
              { savedAt: latestStudent.theoryPractice.updatedAt, values: applied.previousValues },
            ].slice(-100);
          }
        } else {
          latestStudent.theoryPractice = mergeTheoryPractice(latestStudent.theoryPractice, sanitizeTheoryPractice(body.theoryPractice));
        }
        await writeState(latestState);
      });
      send(response, 200, JSON.stringify({ ok: true }), "application/json; charset=utf-8");
    } catch (error) {
      console.error(error);
      send(response, 400, JSON.stringify({ error: "Unable to save theory practice" }), "application/json; charset=utf-8");
    }
    return;
  }
  if (request.method !== "GET") {
    send(response, 405, "Method not allowed");
    return;
  }

  const blockIds = new Set(student.lessons.flatMap((lesson) => lesson.blockIds || []));
  state.blocks.filter((block) => block.kind === "practice" && Array.isArray(block.scoreBookIds) && block.scoreBookIds.length).forEach((block) => blockIds.add(block.id));
  const blocks = state.blocks.filter((block) => blockIds.has(block.id));
  const customChords = (state.customChords || []).filter((chord) => !chord.studentId || chord.studentId === student.id);
  const lessonRhythmIds = (student.lessons || []).flatMap((lesson) =>
    Object.values(lesson?.blockAssets && typeof lesson.blockAssets === "object" ? lesson.blockAssets : {})
      .flatMap((assets) => Array.isArray(assets?.rhythms) ? assets.rhythms : []),
  );
  const rhythmIds = new Set([
    ...blocks.flatMap((block) => Array.isArray(block.rhythms) ? block.rhythms : []),
    ...lessonRhythmIds,
  ]);
  const customRhythms = (state.customRhythms || []).filter((rhythm) => rhythmIds.has(rhythm.id));
  const publicStudent = { ...student };
  delete publicStudent.theoryPracticeHistory;
  send(
    response,
    200,
    JSON.stringify({
      blocks,
      students: [publicStudent],
      customChords,
      customRhythms,
      practiceProgressScale: state.practiceProgressScale || "four-step",
      resourceLibraryUrl: state.resourceLibraryUrl || "",
      usefulSites: state.usefulSites,
      copyLinks: state.copyLinks || [],
    scoreBooks: state.scoreBooks || [],
      theoryToolOrder: state.theoryToolOrder,
    }),
    "application/json; charset=utf-8",
  );
}

function sanitizeTheoryPractice(value = {}) {
  const tables = value?.diatonic?.tables && typeof value.diatonic.tables === "object" ? value.diatonic.tables : {};
  const sanitizeRows = (rows = {}) => Object.fromEntries(Object.entries(rows).slice(0, 20).map(([key, values]) => [
    String(key).slice(0, 20),
    {
      scale: Array.from({ length: 8 }, (_, index) => String(values?.scale?.[index] || "").slice(0, 40)),
      chords: Array.from({ length: 8 }, (_, index) => String(values?.chords?.[index] || values?.[index] || "").slice(0, 40)),
    },
  ]));
  return {
    updatedAt: String(value?.updatedAt || "").slice(0, 40),
    fretboard: {
      cells: Array.from({ length: 78 }, (_, index) => String(value?.fretboard?.cells?.[index] || "").slice(0, 20)),
      scaleNames: Array.from({ length: 7 }, (_, index) => String(value?.fretboard?.scaleNames?.[index] || "").slice(0, 20)),
    },
    triads: { rows: sanitizeChordRows(value?.triads?.rows, 3) },
    sevenths: { rows: sanitizeChordRows(value?.sevenths?.rows, 4) },
    diatonic: {
      tables: Object.fromEntries(Object.entries(tables).slice(0, 4).map(([type, rows]) => [String(type).slice(0, 20), sanitizeRows(rows)])),
    },
  };
}

function validTheoryPatchPath(pathParts) {
  if (!Array.isArray(pathParts)) return false;
  const path = pathParts.map((part) => String(part));
  if (path.length === 3 && path[0] === "fretboard" && ["cells", "scaleNames"].includes(path[1])) {
    const index = Number(path[2]);
    return Number.isInteger(index) && index >= 0 && index < (path[1] === "cells" ? 78 : 7);
  }
  if (path.length === 4 && ["triads", "sevenths"].includes(path[0]) && path[1] === "rows") {
    const index = Number(path[3]);
    return path[2].length <= 20 && Number.isInteger(index) && index >= 0 && index < (path[0] === "triads" ? 3 : 4);
  }
  if (path.length === 6 && path[0] === "diatonic" && path[1] === "tables" && ["scale", "chords"].includes(path[4])) {
    const index = Number(path[5]);
    return path[2].length <= 20 && path[3].length <= 20 && Number.isInteger(index) && index >= 0 && index < 8;
  }
  return false;
}

function applyTheoryPatch(existing = {}, patch = []) {
  const result = existing && typeof existing === "object" ? structuredClone(existing) : {};
  const previousValues = [];
  patch.slice(0, 1000).forEach((operation) => {
    if (!validTheoryPatchPath(operation?.path)) return;
    const path = operation.path.map((part) => String(part));
    let target = result;
    for (let index = 0; index < path.length - 1; index += 1) {
      const key = path[index];
      const nextIsIndex = /^\d+$/.test(path[index + 1]);
      if (!target[key] || typeof target[key] !== "object") target[key] = nextIsIndex ? [] : {};
      target = target[key];
    }
    const key = path.at(-1);
    previousValues.push({ path, value: String(target[key] ?? "").slice(0, 40) });
    target[key] = String(operation.value ?? "").slice(0, 40);
  });
  result.updatedAt = new Date().toISOString();
  return { theoryPractice: result, previousValues };
}

function sanitizeChordRows(rows = {}, length = 3) {
  return Object.fromEntries(Object.entries(rows && typeof rows === "object" ? rows : {}).slice(0, 20).map(([key, values]) => [
    String(key).slice(0, 20),
    Array.from({ length }, (_, index) => String(values?.[index] || "").slice(0, 20)),
  ]));
}

async function handlePublicCustomChord(request, response) {
  if (request.method !== "POST") {
    send(response, 405, "Method not allowed");
    return;
  }

  try {
    const body = await readJsonBody(request, 1024 * 1024);
    const roomId = body.roomId;
    const chord = body.chord;
    if (!roomId || !chord?.name) {
      send(response, 400, JSON.stringify({ error: "Invalid custom chord" }), "application/json; charset=utf-8");
      return;
    }
    const state = await readState();
    const student = state?.students?.find((item) => item.id === roomId);
    if (!state || !student) {
      send(response, 404, JSON.stringify({ error: "Room not found" }), "application/json; charset=utf-8");
      return;
    }
    const customChord = {
      ...chord,
      studentId: student.id,
      updatedAt: new Date().toISOString(),
    };
    state.customChords = [customChord, ...(state.customChords || []).filter((item) => item.id !== customChord.id)];
    await writeState(state);
    send(response, 200, JSON.stringify({ ok: true, chord: customChord }), "application/json; charset=utf-8");
  } catch (error) {
    console.error(error);
    send(response, 500, JSON.stringify({ error: "Unable to save custom chord", detail: error.message || String(error) }), "application/json; charset=utf-8");
  }
}

function getLocalAddress() {
  const interfaces = os.networkInterfaces();
  for (const addresses of Object.values(interfaces)) {
    for (const address of addresses || []) {
      if (address.family === "IPv4" && !address.internal) return address.address;
    }
  }
  return "localhost";
}

function getShareOrigin(request) {
  if (process.env.PUBLIC_ORIGIN) return process.env.PUBLIC_ORIGIN.replace(/\/$/, "");

  const forwardedHost = request.headers["x-forwarded-host"];
  const forwardedProto = request.headers["x-forwarded-proto"];
  const requestHost = forwardedHost || request.headers.host || `localhost:${port}`;
  const proto = forwardedProto || "http";

  if (requestHost.startsWith("localhost") || requestHost.startsWith("127.0.0.1")) {
    return `http://${getLocalAddress()}:${port}`;
  }

  return `${proto}://${requestHost}`;
}

const server = http.createServer((request, response) => {
  if (request.url.startsWith("/api/login")) {
    handleLogin(request, response);
    return;
  }
  if (request.url.startsWith("/api/upload")) {
    handleUpload(request, response);
    return;
  }
  if (request.url.startsWith("/api/state")) {
    handleApiState(request, response);
    return;
  }
  if (request.url.startsWith("/api/room")) {
    handlePublicRoom(request, response);
    return;
  }
  if (request.url.startsWith("/api/custom-chord")) {
    handlePublicCustomChord(request, response);
    return;
  }
  if (request.url.startsWith("/api/info")) {
    send(
      response,
      200,
      JSON.stringify({ shareOrigin: getShareOrigin(request) }),
      "application/json; charset=utf-8",
    );
    return;
  }
  serveFile(request, response);
});

server.listen(port, host, () => {
  console.log(`Lesson Room server running at http://localhost:${port}`);
  console.log(`Static files served from ${staticRoot}`);
  console.log(`State storage: ${hasSupabaseStorage() ? `Supabase table ${supabaseStateTable}` : "not configured"}`);
  console.log(`File storage: ${hasSupabaseFileStorage() ? `Supabase bucket ${supabaseStorageBucket}` : "not configured"}`);
  console.log("Open this from another device using this Mac's Wi-Fi IP address.");
});
