import {
  adminPassword,
  createToken,
  getShareOrigin,
  json,
  mergeState,
  readJson,
  readState,
  requireAuth,
  text,
  uploadResourceToR2,
  writeState,
} from "./functions/_shared.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/login") return handleLogin(request, env);
    if (url.pathname === "/api/state") return handleState(request, env);
    if (url.pathname === "/api/upload") return handleUpload(request, env);
    if (url.pathname === "/api/room") return handleRoom(request, env);
    if (url.pathname === "/api/custom-chord") return handleCustomChord(request, env);
    if (url.pathname === "/api/info") return handleInfo(request, env);
    if (url.pathname.startsWith("/files/")) return handleFile(request, env);

    return env.ASSETS.fetch(request);
  },
};

async function handleLogin(request, env) {
  if (request.method !== "POST") return text("Method not allowed", 405);

  try {
    const body = await readJson(request);
    if (body.password !== adminPassword(env)) return json({ error: "Invalid password" }, 401);
    return json({ token: await createToken(env) });
  } catch {
    return text("Invalid JSON", 400);
  }
}

async function handleState(request, env) {
  const authResponse = await requireAuth(request, env);
  if (authResponse) return authResponse;

  if (request.method === "GET") {
    try {
      const state = await readState(env);
      return state ? json(state) : new Response("", { status: 204, headers: { "Cache-Control": "no-store" } });
    } catch (error) {
      return json({ error: "State storage unavailable", detail: error.message || String(error) }, 500);
    }
  }

  if (request.method !== "POST") return text("Method not allowed", 405);

  try {
    const body = await readJson(request);
    const saveMode = request.headers.get("X-Save-Mode") || "merge";
    const currentState = saveMode === "overwrite" ? null : await readState(env);
    const stateToWrite = saveMode === "overwrite" ? body : mergeState(currentState, body);
    await writeState(env, stateToWrite);
    return json({ ok: true });
  } catch (error) {
    return json({ error: "Unable to save state", detail: error.message || String(error) }, 500);
  }
}

async function handleUpload(request, env) {
  const authResponse = await requireAuth(request, env);
  if (authResponse) return authResponse;
  if (request.method !== "POST") return text("Method not allowed", 405);

  try {
    const body = await readJson(request);
    return json(await uploadResourceToR2(env, body));
  } catch (error) {
    return json({ error: "Unable to upload file", detail: error.message || String(error) }, 500);
  }
}

async function handleRoom(request, env) {
  const url = new URL(request.url);
  const roomId = url.searchParams.get("room");
  if (!roomId) return json({ error: "Room not found" }, 404);

  try {
    const state = await readState(env);
    const student = state?.students?.find((item) => item.id === roomId);
    if (!state || !student) return json({ error: "Room not found" }, 404);

    if (request.method === "POST") {
      const body = await readJson(request);
      student.theoryPractice = sanitizeTheoryPractice(body.theoryPractice);
      await writeState(env, state);
      return json({ ok: true });
    }
    if (request.method !== "GET") return text("Method not allowed", 405);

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
    return json({
      blocks,
      students: [student],
      customChords,
      customRhythms,
      practiceProgressScale: state.practiceProgressScale || "four-step",
      resourceLibraryUrl: state.resourceLibraryUrl || "",
      usefulSites: state.usefulSites,
      scoreBooks: state.scoreBooks || [],
      theoryToolOrder: state.theoryToolOrder,
    });
  } catch (error) {
    return json({ error: "Room storage unavailable", detail: error.message || String(error) }, 500);
  }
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
    fretboard: {
      cells: Array.from({ length: 36 }, (_, index) => String(value?.fretboard?.cells?.[index] || "").slice(0, 20)),
      scaleNames: Array.from({ length: 7 }, (_, index) => String(value?.fretboard?.scaleNames?.[index] || "").slice(0, 20)),
    },
    triads: { rows: sanitizeChordRows(value?.triads?.rows, 3) },
    sevenths: { rows: sanitizeChordRows(value?.sevenths?.rows, 4) },
    diatonic: {
      tables: Object.fromEntries(Object.entries(tables).slice(0, 4).map(([type, rows]) => [String(type).slice(0, 20), sanitizeRows(rows)])),
    },
  };
}

function sanitizeChordRows(rows = {}, length = 3) {
  return Object.fromEntries(Object.entries(rows && typeof rows === "object" ? rows : {}).slice(0, 20).map(([key, values]) => [
    String(key).slice(0, 20),
    Array.from({ length }, (_, index) => String(values?.[index] || "").slice(0, 20)),
  ]));
}

async function handleCustomChord(request, env) {
  if (request.method !== "POST") return text("Method not allowed", 405);

  try {
    const body = await readJson(request);
    const roomId = body.roomId;
    const chord = body.chord;
    if (!roomId || !chord?.name) return json({ error: "Invalid custom chord" }, 400);

    const state = await readState(env);
    const student = state?.students?.find((item) => item.id === roomId);
    if (!state || !student) return json({ error: "Room not found" }, 404);

    const customChord = {
      ...chord,
      studentId: student.id,
      updatedAt: new Date().toISOString(),
    };
    const sameOwnerAndName = (item) => (item.studentId || "") === student.id && String(item.name || "").trim().toLowerCase() === String(customChord.name || "").trim().toLowerCase();
    state.customChords = [customChord, ...(state.customChords || []).filter((item) => !sameOwnerAndName(item))];
    await writeState(env, state);
    return json({ ok: true, chord: customChord });
  } catch (error) {
    return json({ error: "Unable to save custom chord", detail: error.message || String(error) }, 500);
  }
}

function handleInfo(request, env) {
  if (request.method !== "GET") return text("Method not allowed", 405);
  return json({ shareOrigin: getShareOrigin(request, env) });
}

async function handleFile(request, env) {
  if (request.method !== "GET" && request.method !== "HEAD") return text("Method not allowed", 405);
  if (!env.LESSON_FILES) return text("R2 bucket is not configured", 500);

  const key = new URL(request.url).pathname.replace(/^\/files\//, "");
  if (!key) return text("Not found", 404);

  const object = await env.LESSON_FILES.get(key);
  if (!object) return text("Not found", 404);

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000");

  return new Response(request.method === "HEAD" ? null : object.body, { headers });
}
