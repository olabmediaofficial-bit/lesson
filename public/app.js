const STORAGE_KEY = "guitarLessonRoom.blocks.v2";
const LEGACY_STORAGE_KEYS = ["guitarLessonRoom.blocks.v1", "guitarLessonRoom.v1"];
const DB_NAME = "guitarLessonRoomDB";
const DB_VERSION = 1;
const DB_STORE = "appState";
const DB_STATE_ID = "current";
const SERVER_STATE_ENDPOINT = "/api/state";
const SERVER_INFO_ENDPOINT = "/api/info";
const SERVER_LOGIN_ENDPOINT = "/api/login";
const SERVER_ROOM_ENDPOINT = "/api/room";
const SERVER_UPLOAD_ENDPOINT = "/api/upload";
const SERVER_CUSTOM_CHORD_ENDPOINT = "/api/custom-chord";
const ADMIN_TOKEN_KEY = "lessonRoomAdminToken";
const ADVANCED_METRONOME_PATTERN_4_4 = [
  [true, true, true, true],
  [true, false, true, false],
  [true, false, false, false],
  [true, false, true, false],
  [true, true, true, true],
  [true, false, true, false],
  [true, false, false, false],
  [true, false, false, false],
  [true, true, true, true],
  [true, false, true, false],
  [true, false, false, false],
  [true, false, false, false],
  [true, true, true, true],
  [true, false, false, false],
  [true, false, false, false],
  [false, false, false, false],
];
const CHORD_IMAGE_FILES = [
  "바레/A R5 (bar).png",
  "바레/A R6 (bar).png",
  "바레/A7 R5 (bar).png",
  "바레/A7 R6 (bar).png",
  "바레/Ab R5 (bar).png",
  "바레/Ab R6 (bar).png",
  "바레/Ab7 R5 (bar).png",
  "바레/Ab7 R6 (bar).png",
  "바레/Abm R5 (bar).png",
  "바레/Abm R6 (bar).png",
  "바레/Absus4 R5 (bar).png",
  "바레/Absus4 R6 (bar).png",
  "바레/Am R5 (bar).png",
  "바레/Am R6 (bar).png",
  "바레/Asus4 R5 (bar).png",
  "바레/Asus4 R6 (bar).png",
  "바레/B R5 (bar).png",
  "바레/B R6 (bar).png",
  "바레/B7 R5 (bar).png",
  "바레/B7 R6 (bar).png",
  "바레/Bb R5 (bar).png",
  "바레/Bb R6 (bar).png",
  "바레/Bb7 R5 (bar).png",
  "바레/Bb7 R6 (bar).png",
  "바레/Bbm R5 (bar).png",
  "바레/Bbm R6 (bar).png",
  "바레/Bbsus4 R5 (bar).png",
  "바레/Bbsus4 R6 (bar).png",
  "바레/Bm R5 (bar).png",
  "바레/Bm R6 (bar).png",
  "바레/Bsus4 R5 (bar).png",
  "바레/Bsus4 R6 (bar).png",
  "바레/C R5 (bar).png",
  "바레/C R6 (bar).png",
  "바레/C# R5 (bar).png",
  "바레/C# R6 (bar).png",
  "바레/C#7 R5 (bar).png",
  "바레/C#7 R6 (bar).png",
  "바레/C#m R5 (bar).png",
  "바레/C#m R6 (bar).png",
  "바레/C#sus4 R5 (bar).png",
  "바레/C#sus4 R6 (bar).png",
  "바레/C7 R5 (bar).png",
  "바레/C7 R6 (bar).png",
  "바레/Cm R5 (bar).png",
  "바레/Cm R6 (bar).png",
  "바레/Csus4 R5 (bar).png",
  "바레/Csus4 R6 (bar).png",
  "바레/D R5 (bar).png",
  "바레/D R6 (bar).png",
  "바레/D7 R5 (bar).png",
  "바레/D7 R6 (bar).png",
  "바레/Dm R5 (bar).png",
  "바레/Dm R6 (bar).png",
  "바레/Dsus4 R5 (bar).png",
  "바레/Dsus4 R6 (bar).png",
  "바레/E R5 (bar).png",
  "바레/E R6 (bar).png",
  "바레/E7 R5 (bar).png",
  "바레/E7 R6 (bar).png",
  "바레/Eb R5 (bar).png",
  "바레/Eb R6 (bar).png",
  "바레/Eb7 R5 (bar).png",
  "바레/Eb7 R6 (bar).png",
  "바레/Ebm R5 (bar).png",
  "바레/Ebm R6 (bar).png",
  "바레/Ebsus4 R5 (bar).png",
  "바레/Ebsus4 R6 (bar).png",
  "바레/Em R5 (bar).png",
  "바레/Em R6 (bar).png",
  "바레/Esus4 R5 (bar).png",
  "바레/Esus4 R6 (bar).png",
  "바레/F R5 (bar).png",
  "바레/F R6 (bar).png",
  "바레/F# R5 (bar).png",
  "바레/F# R6 (bar).png",
  "바레/F#7 R5 (bar).png",
  "바레/F#7 R6 (bar).png",
  "바레/F#m R5 (bar).png",
  "바레/F#m R6 (bar).png",
  "바레/F#sus4 R5 (bar).png",
  "바레/F#sus4 R6 (bar).png",
  "바레/F7 R5 (bar).png",
  "바레/F7 R6 (bar).png",
  "바레/Fm R5 (bar).png",
  "바레/Fm R6 (bar).png",
  "바레/Fsus4 R5 (bar).png",
  "바레/Fsus4 R6 (bar).png",
  "바레/G R5 (bar).png",
  "바레/G R6 (bar).png",
  "바레/G7 R5 (bar).png",
  "바레/G7 R6 (bar).png",
  "바레/Gm R5 (bar).png",
  "바레/Gm R6 (bar).png",
  "바레/Gsus4 R5 (bar).png",
  "바레/Gsus4 R6 (bar).png",
  "분수/F#m11_C# (Worship).png",
  "분수/G#m13 or E2_G# (Worship).png",
  "분수/G#m13_D# (Worship).png",
  "워십/Am7 (Worship).png",
  "워십/Asus2 (Worship).png",
  "워십/Bm7 (Worship).png",
  "워십/Bsus4 (Worship).png",
  "워십/C (Worship).png",
  "워십/C#m7 (Worship).png",
  "워십/Cadd9 (Worship).png",
  "워십/Dsus2 (Worship).png",
  "워십/Em7 (Worship).png",
  "워십/F#m11 (Worship).png",
  "워십/Fadd9 (Worship).png",
  "워십/G (Worship).png",
  "워십/Gmaj7 (Worship).png",
  "워십/Gsus4 (Worship).png",
  "일반/A_add9.png",
  "일반/A_dominant7_sus4.png",
  "일반/A_dominant7.png",
  "일반/A_major.png",
  "일반/A_major7.png",
  "일반/A_minor.png",
  "일반/A_minor7.png",
  "일반/A_sus4.png",
  "일반/B_dominant7.png",
  "일반/C_add9.png",
  "일반/C_dominant7.png",
  "일반/C_major.png",
  "일반/C_major7.png",
  "일반/C_sus4.png",
  "일반/D_add9.png",
  "일반/D_dominant7.png",
  "일반/D_major.png",
  "일반/D_major7.png",
  "일반/D_minor.png",
  "일반/D_minor7.png",
  "일반/D_sus4.png",
  "일반/E_add9.png",
  "일반/E_dominant7.png",
  "일반/E_major.png",
  "일반/E_major7.png",
  "일반/E_minor.png",
  "일반/E_minor7.png",
  "일반/E_sus4.png",
  "일반/F_major7.png",
  "일반/F_sharp_minor7.png",
  "일반/G_add9.png",
  "일반/G_dominant7.png",
  "일반/G_major.png",
  "일반/G_major7.png",
  "일반/G_sus4.png",
  "재즈/Bm7(b5).png",
  "재즈/C#m7(b5).png",
  "재즈/D_minor9 (jazz).png",
  "재즈/D#m7(b5).png",
  "재즈/F#m7(b5).png",
  "재즈/G#m7(b5).png",
];
const CHORD_CATEGORY_TABS = [
  { key: "all", label: "전체" },
  { key: "general", label: "일반" },
  { key: "bar-r5", label: "바레 R5" },
  { key: "bar-r6", label: "바레 R6" },
  { key: "worship", label: "워십" },
  { key: "jazz", label: "재즈" },
  { key: "slash", label: "분수" },
  { key: "custom", label: "커스텀" },
  { key: "other", label: "그외" },
];
const CHORD_CATEGORY_ORDER = CHORD_CATEGORY_TABS.map((tab) => tab.key);
const RHYTHM_CATEGORY_TABS = [
  { key: "all", label: "전체" },
  { key: "strum", label: "스트로크" },
  { key: "finger", label: "핑거링" },
];
const RHYTHM_CATEGORY_ORDER = RHYTHM_CATEGORY_TABS.map((tab) => tab.key);
const GUITAR_STRINGS = [
  { label: "6", note: "E", pitch: 4 },
  { label: "5", note: "A", pitch: 9 },
  { label: "4", note: "D", pitch: 2 },
  { label: "3", note: "G", pitch: 7 },
  { label: "2", note: "B", pitch: 11 },
  { label: "1", note: "E", pitch: 4 },
];
const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const MAJOR_SCALE_KEYS = [
  { key: "C", notes: ["C", "D", "E", "F", "G", "A", "B"] },
  { key: "Db", notes: ["Db", "Eb", "F", "Gb", "Ab", "Bb", "C"] },
  { key: "D", notes: ["D", "E", "F#", "G", "A", "B", "C#"] },
  { key: "Eb", notes: ["Eb", "F", "G", "Ab", "Bb", "C", "D"] },
  { key: "E", notes: ["E", "F#", "G#", "A", "B", "C#", "D#"] },
  { key: "F", notes: ["F", "G", "A", "Bb", "C", "D", "E"] },
  { key: "F#", notes: ["F#", "G#", "A#", "B", "C#", "D#", "E#"] },
  { key: "G", notes: ["G", "A", "B", "C", "D", "E", "F#"] },
  { key: "Ab", notes: ["Ab", "Bb", "C", "Db", "Eb", "F", "G"] },
  { key: "A", notes: ["A", "B", "C#", "D", "E", "F#", "G#"] },
  { key: "Bb", notes: ["Bb", "C", "D", "Eb", "F", "G", "A"] },
  { key: "B", notes: ["B", "C#", "D#", "E", "F#", "G#", "A#"] },
];
const skill = (id, label, aliases = []) => ({ id, label, aliases });
const group = (label, skills) => ({ label, skills });
const GENERAL_CHORDS = [
  "C", "G", "D", "E", "A",
  "Am", "Em", "Dm",
  "CM7", "DM7", "EM7", "FM7", "GM7", "AM7",
  "Dm7", "Em7", "Am7", "F#m7",
  "C7", "G7", "D7", "E7", "A7", "B7",
  "Csus4", "Gsus4", "Dsus4", "Esus4", "Asus4",
];
const CURRICULUM_AREAS = [
  {
    key: "left",
    label: "왼손",
    description: "코드 어휘와 이동 가능한 코드 폼",
    groups: [
      group("일반코드", GENERAL_CHORDS.map((name) => skill(`left.general.${name}`, name, name.endsWith("M7") ? [name.replace("M7", "maj7")] : []))),
      group("바레코드", ["6M", "6m", "5M", "5m"].map((name) => skill(`left.barre.${name}`, name))),
      group("워십코드", [
        skill("left.worship.e", "E계열"),
        skill("left.worship.a", "A계열"),
        skill("left.worship.fsm", "F#m7계열"),
      ]),
      group("재즈코드", ["6M", "6m", "5M", "5m"].map((name) => skill(`left.jazz.${name}`, name))),
    ],
  },
  {
    key: "right",
    label: "오른손",
    description: "스트로크·아르페지오·퍼커시브 패턴",
    groups: [
      group("스트로크 · 기본", [
        skill("right.strum.4", "4비트", ["4비트"]),
        skill("right.strum.8.1", "8비트 패턴 1 · 칼립소"),
        skill("right.strum.8.2", "8비트 패턴 2 · 컨트리"),
        skill("right.strum.8.3", "8비트 패턴 3 · 2마디 복합"),
      ]),
      group("스트로크 · 16비트", [
        skill("right.strum.16.1", "16비트 패턴 1"),
        skill("right.strum.16.1split", "16비트 패턴 1 분할"),
        skill("right.strum.16.2", "16비트 패턴 2 · 저음"),
        skill("right.strum.16.3", "16비트 패턴 3 · 락"),
        skill("right.strum.16.4", "16비트 패턴 4 · 락 응용"),
        skill("right.strum.16.5", "16비트 패턴 5 · 락 응용"),
        skill("right.strum.16.6", "16비트 패턴 6"),
      ]),
      group("스트로크 · 응용", [
        skill("right.strum.syncopation", "싱코페이션"),
        skill("right.strum.section", "섹션"),
        skill("right.strum.swing8", "스윙/셔플 · 8비트"),
        skill("right.strum.swing16", "스윙/셔플 · 16비트"),
      ]),
      group("아르페지오", [
        skill("right.arpeggio.8.1", "8비트 패턴 1"),
        skill("right.arpeggio.8.1split", "8비트 패턴 1 분할"),
        skill("right.arpeggio.8.2", "8비트 패턴 2"),
        skill("right.arpeggio.16.1", "16비트 패턴 1"),
        skill("right.arpeggio.16.2", "16비트 패턴 2 · 쓰리핑거"),
      ]),
      group("퍼커시브", [
        skill("right.percussive.8.1", "8비트 패턴 1"),
        skill("right.percussive.16.1", "16비트 패턴 1"),
        skill("right.percussive.16.2", "16비트 패턴 2"),
      ]),
    ],
  },
  {
    key: "technique",
    label: "테크닉",
    description: "뮤트와 기타 표현 기법",
    groups: [
      group("표현과 아티큘레이션", [
        skill("technique.hammer-on", "해머링온", ["해머링", "hammer-on"]),
        skill("technique.pull-off", "풀링오프", ["풀링", "pull-off"]),
        skill("technique.slide", "슬라이드"),
        skill("technique.bending", "밴딩"),
        skill("technique.harmonics", "하모닉스"),
      ]),
      group("뮤트", [
        skill("technique.left-mute", "왼손 뮤트", ["왼손뮤트"]),
        skill("technique.right-mute", "오른손 뮤트", ["오른손뮤트"]),
        skill("technique.palm-mute", "팜뮤트", ["팜 뮤트"]),
      ]),
    ],
  },
  {
    key: "theory",
    label: "이론",
    description: "지판·코드·스케일·화성 진행",
    groups: [
      group("기초", [skill("theory.fretboard", "기타 지판")]),
      group("코드 구성", [
        skill("theory.triad", "3화음"),
        skill("theory.seventh", "7th"),
        skill("theory.sus", "sus"),
        skill("theory.aug", "aug"),
        skill("theory.half-diminish", "half-diminish"),
        skill("theory.diminish", "diminish"),
        skill("theory.add", "add"),
        skill("theory.tension", "tension"),
        skill("theory.inversion", "인버전 코드"),
      ]),
      group("스케일", [
        skill("theory.major-scale", "메이저 스케일"),
        skill("theory.minor-scale", "마이너 스케일"),
      ]),
      group("화성 진행", [
        skill("theory.diatonic", "다이어토닉", ["다이어토닉 코드"]),
        skill("theory.function", "펑션 & 대리코드"),
        skill("theory.dominant-motion", "도미넌트 모션"),
        skill("theory.251", "2-5-1"),
        skill("theory.secondary-dominant", "세컨더리 도미넌트", ["세컨터리 도미넌트"]),
      ]),
    ],
  },
].map((area) => ({ ...area, skills: area.groups.flatMap((item) => item.skills) }));

const LEGACY_CURRICULUM_SKILLS = new Set([
  "일반코드", "바코드", "파워코드", "오픈코드", "재즈코드", "분수코드", "코드이론", "다이어토닉", "스케일",
  "4비트", "8비트", "16비트", "6/8", "스트로크", "핑거링", "피킹", "퍼커시브",
  "왼손뮤트", "오른손뮤트", "팜뮤트", "베이스라인", "해머링온", "풀링오프", "슬라이드", "하모닉스",
]);

const DEFAULT_USEFUL_SITES = [
  {
    id: "site-guitar-scale",
    name: "기타 지판 & 스케일",
    url: "https://www.guitarscale.org/c-major.html",
  },
];

const THEORY_TOOLS = [
  { id: "fretboard", label: "기타 구조 및 음계" },
  { id: "harmony-code", label: "하모닉 코드" },
  { id: "triads", label: "3화음 코드" },
  { id: "sevenths", label: "7th 코드" },
  { id: "chord-classification", label: "기타 코드의 분류" },
  { id: "diatonic", label: "다이어토닉" },
  { id: "diatonic-function", label: "다이어토닉·펑션·세컨더리 도미넌트" },
  { id: "code-expansion", label: "코드 확장 및 활용" },
  { id: "chord-progression", label: "코드 진행" },
  { id: "harmony-application", label: "하모니 코드의 응용" },
];
const DEFAULT_THEORY_TOOL_ORDER = THEORY_TOOLS.map((tool) => tool.id);
const LEGACY_THEORY_TOOL_ORDER = ["fretboard", "triads", "sevenths", "diatonic", "diatonic-function", "code-expansion", "chord-progression", "harmony-application", "harmony-code"];

function mergeTheoryToolOrder(saved = []) {
  const order = [...new Set(saved.filter((id) => DEFAULT_THEORY_TOOL_ORDER.includes(id)))];
  DEFAULT_THEORY_TOOL_ORDER.forEach((id, defaultIndex) => {
    if (order.includes(id)) return;
    const previous = DEFAULT_THEORY_TOOL_ORDER.slice(0, defaultIndex).reverse().find((candidate) => order.includes(candidate));
    if (previous) order.splice(order.indexOf(previous) + 1, 0, id);
    else order.push(id);
  });
  return order;
}

const starterData = {
  practiceProgressScale: "four-step",
  resourceLibraryUrl: "",
  usefulSites: structuredClone(DEFAULT_USEFUL_SITES),
  copyLinks: [],
  theoryToolOrder: [...DEFAULT_THEORY_TOOL_ORDER],
  schedule: [],
  schedulePeople: [],
  customChords: [],
  customRhythms: [],
  customLicks: [],
  scoreBooks: [],
  blocks: [
    {
      id: "blk-1",
      kind: "theory",
      title: "코드 만들기 이론",
      summary: "메이저 스케일의 1, 3, 5음을 쌓아 기본 3화음을 만드는 블럭.",
      tags: ["코드", "화성", "초급"],
      resources: ["chord-building.pdf"],
    },
    {
      id: "blk-2",
      kind: "theory",
      title: "CAGED로 지판 보기",
      summary: "오픈 코드 모양을 기준으로 같은 코드가 지판 위에서 반복되는 위치를 찾는다.",
      tags: ["지판", "코드", "중급"],
      resources: ["caged-system.pdf"],
    },
    {
      id: "blk-3",
      kind: "practice",
      title: "소문의 낙원",
      summary: "인트로 코드 전환과 8비트 스트로크를 끊기지 않게 연결한다.",
      tags: ["곡", "스트로크", "초급"],
    resources: ["somun-paradise.png"],
      chords: ["A", "E", "D"],
    },
    {
      id: "blk-4",
      kind: "practice",
      title: "Autumn Leaves 코드톤",
      summary: "2마디 단위로 3도와 7도를 연결하며 코드톤 라인을 만든다.",
      tags: ["재즈", "코드톤", "중급"],
    resources: ["autumn-leaves-leadsheet.pdf"],
      chords: ["Am7", "D7", "Gmaj7", "Cmaj7"],
    },
    {
      id: "blk-5",
      kind: "practice",
      title: "16비트 스트로크 패턴",
      summary: "다운업을 유지하면서 악센트 위치를 바꿔 리듬감을 만든다.",
      tags: ["리듬", "스트로크", "초급"],
      resources: ["https://lesson.example/16beat"],
    },
  ],
  students: [
    {
      id: "stu-1",
      name: "민준",
      level: "초급 / 스트로크",
      lessons: [
        {
          id: "les-1",
          date: "2026-05-12",
          memo: "코드 구성 원리를 짚고 소문의 낙원 인트로를 천천히 연결했다.",
          blockIds: ["blk-1", "blk-3"],
        },
      ],
    },
    {
      id: "stu-2",
      name: "서연",
      level: "중급 / 재즈",
      lessons: [
        {
          id: "les-2",
          date: "2026-05-10",
          memo: "Autumn Leaves 진행 위에서 코드톤 연결을 연습했다.",
          blockIds: ["blk-2", "blk-4"],
        },
      ],
    },
  ],
  studentOrder: ["stu-1", "stu-2"],
};

let state = structuredClone(starterData);
let currentView = "library";
let activeStudentId = state.students[0]?.id || "";
let activeShareStudentId = activeStudentId;
let activeKindFilter = "all";
let activeChordLibrary = "dictionary";
let activeChordStudentFilter = activeStudentId || "";
let activeChordCategory = "all";
let activeRhythmCategory = "all";
let activeLickCategory = "blues";
let activeScoreBookId = "";
let scoreBookDialogSource = "room";
let scoreBookManageMode = false;
let draggedScoreBookId = "";
let scoreBookSort = { field: "title", direction: "asc" };
let activeViewedLickId = "";
let lessonRoomMode = "weekly";
let scheduleViewMode = "weekly";
let scheduleMonthDate = new Date();
let scheduleResizeState = null;
let practiceRoomSort = "date";
let practiceSortDirection = {
  date: "desc",
  level: "asc",
};
let selectedBlockIds = new Set();
let selectedCurriculumSkills = new Set();
let libraryCurriculumFilters = new Set();
let editingCurriculumSkills = new Set();
let activeBlockCurriculumArea = "left";
let activeProgressCurriculumArea = "left";
let activeSkillTreeView = "all";
let openBlockCurriculumGroups = new Set();
let openProgressCurriculumGroups = new Set();
let blockCurriculumSearch = "";
let bulkCurriculumSearch = "";
let libraryDragSelection = null;
let suppressLibraryClickUntil = 0;
let selectedChordNames = [];
let selectedRhythmIds = [];
let editingBlockChordNames = [];
let editingBlockRhythmIds = [];
let editingBlockCopyLinkIds = [];
let draggedCopyLinkId = "";
let chordBuilder = {
  id: "",
  baseFret: 1,
  positions: [],
  openStrings: [],
  showNotes: true,
  rootMode: false,
  studentId: "",
  blockId: "",
  lessonId: "",
  category: "custom",
};
let pendingBlockIds = new Set();
let pendingTheoryToolIds = new Set();
let expandedLessonIds = new Set();
let expandedLibraryBlockIds = new Set();
let editingLessonId = "";
let publicShareInitialized = false;
let publicShareMode = false;
let migratedPracticeDuplicateCount = 0;
let migratedDuplicateScoreCount = 0;
let shareOrigin = "";
let saveQueue = Promise.resolve();
const theoryPracticeBaselines = new Map();
const theorySaveTimers = new Map();
const theorySaveQueues = new Map();
let imageViewer = {
  items: [],
  index: 0,
  zoom: 1,
  src: "",
  gestureScale: 1,
  mode: "score",
  title: "",
};
let imageViewerStack = [];
let viewerChordDragIndex = -1;
let imageMarkup = {
  active: false,
  tool: "select",
  stampKind: "major",
  stampDegree: 1,
  stampAccidental: 0,
  stampSize: 1,
  stampChordFile: "",
  stampPreview: null,
  drawing: null,
  pendingDrawingId: "",
  selectedId: "",
  interaction: null,
  historyKey: "",
  historyPast: [],
  historyFuture: [],
};
let metronome = {
  audioContext: null,
  timer: null,
  isPlaying: false,
  tempo: 60,
  meter: "4/4",
  beat: 0,
  bar: 0,
  advanced: false,
  backbeat: false,
  visibleBeat: 0,
};
let rhythmBuilder = {
  id: "",
  name: "",
  category: "strum",
  meter: "4/4",
  unit: 16,
  bars: 1,
  cells: [],
  studentId: "",
  blockId: "",
  lessonId: "",
};
let rhythmPlayback = {
  audioContext: null,
  timer: null,
  playing: false,
  index: 0,
  tempo: 90,
};
let lickBuilder = {
  id: "",
  name: "",
  bars: 1,
  duration: 8,
  notes: [],
  selectedNoteId: "",
};
let visibleFretboardNotes = new Set();
const DIATONIC_TABLE_KEYS = ["C", "G", "D", "A", "E", "B", "F# (=Gb)", "Gb (=F#)", "Db", "Ab", "Eb", "Bb", "F"];
const PRACTICE_CATEGORIES = ["가요", "팝", "찬양", "그외"];
const PRACTICE_GENRES = ["Ballad", "Rock", "Pop", "R&B", "Jazz", "Folk", "Country", "Funk", "Latin", "EDM"];
const DIATONIC_MINOR_KEYS = ["Am", "Em", "Bm", "F#m", "C#m", "G#m", "D#m (=Ebm)", "Ebm (=D#m)", "Bbm", "Fm", "Cm", "Gm", "Dm"];
const DIATONIC_TYPES = {
  major: { label: "메이저 스케일", description: "메이저 스케일(Major Scale) : 3-4, 7-8을 반음으로 하는 밝은 색채의 음계", keys: DIATONIC_TABLE_KEYS },
  naturalMinor: { label: "내추럴 마이너", description: "내추럴 마이너 스케일(Natural Minor Scale) : 2-3, 5-6을 반음으로 하는 어두운 색채의 음계", keys: DIATONIC_MINOR_KEYS },
  harmonicMinor: { label: "하모닉 마이너", description: "하모닉 마이너 스케일(Harmonic Minor Scale) : 내추럴 마이너 스케일의 7음을 반음 올린 음계", keys: DIATONIC_MINOR_KEYS },
  melodicMinor: { label: "멜로딕 마이너", description: "멜로딕 마이너 스케일(Melodic Minor Scale) : 내추럴 마이너 스케일의 6, 7음을 반음 올린 음계", keys: DIATONIC_MINOR_KEYS },
};
const DIATONIC_FUNCTIONS = {
  major: ["T", "SD", "T", "SD", "D", "T", "D", "T"],
  naturalMinor: ["T", "SD", "T", "SD", "D", "SD", "SD", "T"],
  harmonicMinor: ["T", "SD", "T", "SD", "D", "SD", "D", "T"],
  melodicMinor: ["T", "SD", "T", "SD", "D", "SD", "D", "T"],
};
const THEORY_TRIAD_ROOTS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const THEORY_TRIAD_MAJOR_CHORDS = [...THEORY_TRIAD_ROOTS];
const THEORY_TRIAD_MINOR_CHORDS = THEORY_TRIAD_ROOTS.map((root) => `${root}m`);
const THEORY_TRIAD_CHORDS = [...THEORY_TRIAD_MAJOR_CHORDS, ...THEORY_TRIAD_MINOR_CHORDS];
const THEORY_MAJOR_SEVENTH_CHORDS = THEORY_TRIAD_ROOTS.map((root) => `${root}M7`);
const THEORY_DOMINANT_SEVENTH_CHORDS = THEORY_TRIAD_ROOTS.map((root) => `${root}7`);
const THEORY_MINOR_SEVENTH_CHORDS = THEORY_TRIAD_ROOTS.map((root) => `${root}m7`);
const THEORY_MINOR_MAJOR_SEVENTH_CHORDS = THEORY_TRIAD_ROOTS.map((root) => `${root}mM7`);
const THEORY_SEVENTH_CHORDS = [...THEORY_MAJOR_SEVENTH_CHORDS, ...THEORY_DOMINANT_SEVENTH_CHORDS, ...THEORY_MINOR_SEVENTH_CHORDS, ...THEORY_MINOR_MAJOR_SEVENTH_CHORDS];
let activeDiatonicType = "major";
let showTheoryDiatonicFunctions = false;
let activeTheoryTool = "fretboard";
let theoryFretStart = 1;
let activeFretboardHighlightType = "";
let activeFretboardHighlightKey = "";
const activeFretboardSeventhOmissions = new Set();
let theoryFretAll = false;
const hiddenTheoryFretboardStrings = new Set();
let suppressStudentTabClickUntil = 0;
let activeTheoryStudentId = "";
let activePracticeTool = "";
let scalePractice = {
  key: "C",
  type: "major",
  signature: "none",
  accidental: "natural",
  notes: [],
};
const SCHEDULE_DAYS = [
  { key: "mon", label: "월" },
  { key: "tue", label: "화" },
  { key: "wed", label: "수" },
  { key: "thu", label: "목" },
  { key: "fri", label: "금" },
  { key: "sat", label: "토" },
];
const SCHEDULE_START_MINUTES = 14 * 60;
const SCHEDULE_END_MINUTES = 20 * 60;
const SCHEDULE_SNAP_MINUTES = 5;
const SCHEDULE_TIMES = Array.from({ length: 7 }, (_, index) => {
  const totalMinutes = SCHEDULE_START_MINUTES + index * 60;
  return {
    key: String(totalMinutes),
    hour: Math.floor(totalMinutes / 60),
    minute: totalMinutes % 60,
  };
});

const $ = (selector) => document.querySelector(selector);

function chordNameFromFile(fileName) {
  const baseName = fileName.split("/").pop() || fileName;
  const base = baseName
    .replace(/\.png$/i, "")
    .replace(/\s*\((bar|barre|worship|jazz|slash|fraction|bass|other|etc)\)\s*$/gi, "")
    .replace(/\s+R[0-9]+\s*$/i, "")
    .trim();
  const slashMatch = base.match(/^(.+)_([A-G](?:#|b)?)$/);
  if (slashMatch) return `${slashMatch[1]}/${slashMatch[2]}`;
  if (!base.includes("_")) return base;
  const [root, ...qualityParts] = base.split("_");
  const note = root === "F" && qualityParts[0] === "sharp" ? "F#" : root;
  const quality = note === "F#" ? qualityParts.slice(1).join("_") : qualityParts.join("_");
  const suffixes = {
    major: "",
    minor: "m",
    major7: "maj7",
    minor7: "m7",
    minor9: "m9",
    dominant7: "7",
    dominant7_sus4: "7sus4",
    sus4: "sus4",
    add9: "add9",
  };
  return `${note}${suffixes[quality] ?? quality}`;
}

function chordCategoryFromFile(fileName) {
  const lower = fileName.toLowerCase();
  const pathParts = lower.split("/");
  if (pathParts.some((part) => part.includes("바레") || part.includes("bar")) || /\((bar|barre)\)/i.test(fileName)) {
    if (/\bR5\b/i.test(fileName)) return "bar-r5";
    if (/\bR6\b/i.test(fileName)) return "bar-r6";
    return "bar-r5";
  }
  if (pathParts.some((part) => part.includes("분수") || part.includes("slash"))) return "slash";
  if (pathParts.some((part) => part.includes("재즈") || part.includes("jazz"))) return "jazz";
  if (pathParts.some((part) => part.includes("워십") || part.includes("worship"))) return "worship";
  if (pathParts.some((part) => part.includes("그외") || part.includes("other"))) return "other";
  if (/\((worship)\)/i.test(fileName)) return "worship";
  if (/\((jazz)\)/i.test(fileName)) return "jazz";
  if (/\((slash|fraction|bass)\)/i.test(fileName)) return "slash";
  if (/\((other|etc)\)/i.test(fileName)) return "other";
  return "general";
}

function chordCategoryLabel(category) {
  return CHORD_CATEGORY_TABS.find((item) => item.key === category)?.label || "일반";
}

function chordDisplayCategoryLabel(chord) {
  if (chord?.category === "custom" && chord.studentId) {
    const student = state.students.find((item) => item.id === chord.studentId);
    return `${student?.name || "학생"} 코드표`;
  }
  return chordCategoryLabel(chord?.category);
}

function chordSrcFromFile(fileName) {
  return `./chords/general/${fileName.split("/").map(encodeURIComponent).join("/")}`;
}

const CHORD_DICTIONARY = CHORD_IMAGE_FILES.map((fileName) => ({
  name: chordNameFromFile(fileName),
  fileName,
  src: chordSrcFromFile(fileName),
  category: chordCategoryFromFile(fileName),
  family: fileName.includes("minor") ? "minor" : fileName.includes("7") ? "seventh" : "basic",
})).sort(
  (a, b) =>
    a.name.localeCompare(b.name, "en", { numeric: true }) ||
    CHORD_CATEGORY_ORDER.indexOf(a.category) - CHORD_CATEGORY_ORDER.indexOf(b.category) ||
    a.fileName.localeCompare(b.fileName, "en", { numeric: true }),
);

function noteAt(stringIndex, fret) {
  const string = GUITAR_STRINGS[stringIndex];
  if (!string) return "";
  return NOTE_NAMES[(string.pitch + Number(fret || 0)) % NOTE_NAMES.length];
}

function normalizeOpenStringEntries(value) {
  if (!Array.isArray(value)) return [];
  const entries = new Map();
  value.forEach((item) => {
    const string = typeof item === "object" && item !== null ? Number(item.string) : Number(item);
    if (Number.isNaN(string) || string < 0 || string >= GUITAR_STRINGS.length) return;
    entries.set(string, {
      string,
      root: typeof item === "object" && item !== null ? Boolean(item.root) : false,
    });
  });
  return [...entries.values()];
}

function openStringEntryMap(value) {
  return new Map(normalizeOpenStringEntries(value).map((entry) => [entry.string, entry]));
}

function customChordSvg(chord) {
  const name = escapeHTML(chord.name || "Custom");
  const tones = escapeHTML(chord.tones || "");
  const baseFret = Math.max(1, Number(chord.baseFret || 1));
  const positions = Array.isArray(chord.positions) ? chord.positions : [];
  const openStrings = openStringEntryMap(chord.openStrings);
  const width = 520;
  const height = 430;
  const left = 112;
  const right = 444;
  const top = 104;
  const bottom = 344;
  const row = (bottom - top) / 5;
  const col = (right - left) / 4;
  const displayStrings = GUITAR_STRINGS.map((string, index) => ({ ...string, index })).reverse();
  const frettedStrings = new Set(positions.map((position) => Number(position.string)).filter((value) => !Number.isNaN(value)));
  const stringYs = displayStrings.map((_, index) => top + index * row);
  const fretXs = [0, 1, 2, 3, 4].map((index) => left + index * col);
  const circles = positions
    .map((position) => {
      const stringIndex = Number(position.string);
      const fret = Number(position.fret);
      if (Number.isNaN(stringIndex) || Number.isNaN(fret)) return "";
      if (fret < baseFret || fret > baseFret + 3) return "";
      const displayIndex = displayStrings.findIndex((string) => string.index === stringIndex);
      if (displayIndex < 0) return "";
      const x = left + (fret - baseFret) * col + col / 2;
      const y = stringYs[displayIndex];
      const fill = position.root ? "#6f4329" : "#b98255";
      const label = position.root ? "R" : "";
      return `
        <circle cx="${x}" cy="${y}" r="24" fill="${fill}" />
        ${label ? `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${escapeHTML(label)}</text>` : ""}
      `;
    })
    .join("");
  const fretLabels = [0, 1, 2, 3]
    .map((index) => `<text x="${left + index * col + col / 2}" y="386" text-anchor="middle" font-size="15" font-weight="800" fill="#9a7a61">${baseFret + index}fr</text>`)
    .join("");
  const leftIndicators = displayStrings
    .map((string, index) => {
      const y = stringYs[index];
      const openEntry = openStrings.get(string.index);
      if (openEntry) {
        return `
          <text x="${left - 54}" y="${y + 7}" text-anchor="middle" font-size="18" font-weight="900" fill="#6f4329">${escapeHTML(string.label)}</text>
          ${openEntry.root ? `<text x="${left - 28}" y="${y + 6}" text-anchor="middle" font-size="13" font-weight="900" fill="#b98255">R</text>` : ""}
        `;
      }
      if (frettedStrings.has(string.index)) {
        return `<text x="${left - 54}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="900" fill="#9a7a61">${string.label}</text>`;
      }
      return `<text x="${left - 54}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="900" fill="#8a6951">X</text>`;
    })
    .join("");
  const nut = baseFret === 1 ? `<rect x="${left - 8}" y="${top - 7}" width="14" height="${bottom - top + 14}" rx="7" fill="#6f4329" />` : "";
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" rx="28" fill="#fffaf4" />
      <text x="260" y="50" text-anchor="middle" font-size="34" font-weight="900" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#2f241d">${name}</text>
      ${tones ? `<text x="260" y="78" text-anchor="middle" font-size="15" font-weight="700" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#8a6951">구성음 · ${tones}</text>` : ""}
      ${stringYs.map((y) => `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#7f6048" stroke-width="2.6" />`).join("")}
      ${fretXs.map((x) => `<line x1="${x}" y1="${top}" x2="${x}" y2="${bottom}" stroke="#c8a98d" stroke-width="3" />`).join("")}
      ${nut}
      ${leftIndicators}
      ${fretLabels}
      ${circles}
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function normalizeCustomChord(chord = {}) {
  return {
    id: chord.id || uid("chord"),
    name: String(chord.name || "").trim() || "이름 없는 코드",
    tones: String(chord.tones || "").trim(),
    category: CHORD_CATEGORY_TABS.some((tab) => tab.key === chord.category && tab.key !== "all") ? chord.category : "custom",
    baseFret: Math.min(18, Math.max(1, Number(chord.baseFret || 1))),
    openStrings: normalizeOpenStringEntries(chord.openStrings),
    positions: Array.isArray(chord.positions)
      ? chord.positions
          .map((position) => ({
            string: Number(position.string),
            fret: Number(position.fret),
            root: Boolean(position.root),
          }))
          .filter((position) => !Number.isNaN(position.string) && !Number.isNaN(position.fret))
      : [],
    studentId: chord.studentId || "",
    updatedAt: chord.updatedAt || nowIso(),
  };
}

function customChordEntry(chord) {
  const normalized = normalizeCustomChord(chord);
  return {
    ...normalized,
    fileName: `custom:${normalized.id}`,
    src: customChordSvg(normalized),
    family: "custom",
  };
}

function chordDictionary() {
  const visibleCustomChords = (state.customChords || []).filter((chord) => {
    if (!publicShareMode) return true;
    return !chord.studentId || chord.studentId === activeShareStudentId || chord.studentId === state.students[0]?.id;
  });
  return [...CHORD_DICTIONARY, ...visibleCustomChords.map(customChordEntry)].sort(
    (a, b) =>
      CHORD_CATEGORY_ORDER.indexOf(a.category) - CHORD_CATEGORY_ORDER.indexOf(b.category) ||
      a.name.localeCompare(b.name, "en", { numeric: true }) ||
      a.fileName.localeCompare(b.fileName, "en", { numeric: true }),
  );
}

function chordBelongsToLibrary(chord, library = activeChordLibrary) {
  const isCustom = String(chord.fileName || "").startsWith("custom:");
  return library === "mine" ? isCustom : !isCustom;
}

function activeChordStudentId() {
  if (publicShareMode) return activeShareStudentId || "";
  return activeChordStudentFilter || activeStudentId || state.students[0]?.id || "";
}

function chordBelongsToActiveStudent(chord) {
  if (!String(chord.fileName || "").startsWith("custom:")) return true;
  return (chord.studentId || "") === activeChordStudentId();
}

function rhythmCategoryLabel(category) {
  return RHYTHM_CATEGORY_TABS.find((item) => item.key === category)?.label || "커스텀";
}

function rhythmSlotCount(meter = "4/4", unit = 16, bars = 1) {
  const [beats, denominator] = String(meter || "4/4")
    .split("/")
    .map((part) => Number(part));
  const safeBeats = Number.isFinite(beats) && beats > 0 ? beats : 4;
  const safeDenominator = Number.isFinite(denominator) && denominator > 0 ? denominator : 4;
  const safeUnit = Number(unit) || 16;
  const safeBars = Number(bars) === 2 ? 2 : 1;
  return Math.max(1, Math.round(safeBeats * (safeUnit / safeDenominator)) * safeBars);
}

function normalizeRhythmCells(cells, count) {
  const source = Array.isArray(cells) ? cells : [];
  return Array.from({ length: count }, (_, index) => {
    const cell = source[index] || {};
    const hit = cell.hit === "circle" ? "circle" : "line";
    const strokeManual = Boolean(cell.strokeManual);
    const savedStroke = ["down", "up", "none"].includes(cell.stroke) ? cell.stroke : "none";
    return {
      hit,
      stroke: strokeManual ? savedStroke : hit === "circle" ? (savedStroke === "none" ? (index % 2 === 0 ? "down" : "up") : savedStroke) : "none",
      strokeManual,
      accent: Boolean(cell.accent),
      codeChange: Boolean(cell.codeChange),
      fingers: [...new Set((Array.isArray(cell.fingers) ? cell.fingers : []).map(Number).filter((finger) => finger >= 1 && finger <= 4))].sort(),
      mute: Boolean(cell.mute),
    };
  });
}

function normalizeCustomRhythm(rhythm = {}) {
  const meter = ["4/4", "3/4", "6/8"].includes(rhythm.meter) ? rhythm.meter : "4/4";
  const unit = [4, 8, 16].includes(Number(rhythm.unit)) ? Number(rhythm.unit) : 16;
  const bars = Number(rhythm.bars) === 2 ? 2 : 1;
  const count = rhythmSlotCount(meter, unit, bars);
  const category = ["strum", "finger"].includes(rhythm.category) ? rhythm.category : "strum";
  return {
    id: rhythm.id || uid("rhythm"),
    name: String(rhythm.name || "").trim() || "이름 없는 리듬",
    category,
    meter,
    unit,
    bars,
    cells: normalizeRhythmCells(rhythm.cells, count),
    studentId: rhythm.studentId || "",
    updatedAt: rhythm.updatedAt || nowIso(),
  };
}

function rhythmBeamGroupSize(meter, unit) {
  if (Number(unit) === 16) return meter === "6/8" ? 6 : 4;
  if (Number(unit) === 8) return meter === "6/8" ? 3 : 2;
  return 1;
}

function rhythmSvg(rhythm, options = {}) {
  const normalized = normalizeCustomRhythm(rhythm);
  const showTitle = options.showTitle === true;
  const showMarks = options.showMarks !== false;
  const showArrows = options.showArrows !== false;
  const compact = !showMarks && !showArrows;
  const name = escapeHTML(options.title ?? normalized.name);
  const count = normalized.cells.length;
  const slotsPerBar = rhythmSlotCount(normalized.meter, normalized.unit, 1);
  const width = Math.max(720, count * 42 + 190);
  const height = compact ? 126 : showTitle ? 280 : 226;
  const left = 136;
  const right = width - 70;
  const titleOffset = compact ? -64 : showTitle ? 0 : -42;
  const noteY = 112 + titleOffset;
  const step = (right - left) / Math.max(1, count - 1);
  const middleBarX = normalized.bars === 2
    ? left + (slotsPerBar - 0.5) * step
    : null;
  const beamGroups = rhythmBeamGroupSize(normalized.meter, normalized.unit);
  const stemTop = noteY - 58;
  const stemRightOffset = 10;
  const circleY = noteY + 34;
  const arrowY = noteY + 70;
  const codeChangeY = noteY + 104;
  const isFinger = normalized.category === "finger";
  const svgCells = normalized.cells
    .map((cell, index) => {
      const x = left + index * step;
      const note = `<ellipse cx="${x}" cy="${noteY}" rx="11" ry="8" fill="#111" transform="rotate(-20 ${x} ${noteY})" />`;
      const stem = `<line x1="${x + stemRightOffset}" y1="${noteY - 5}" x2="${x + stemRightOffset}" y2="${stemTop}" stroke="#111" stroke-width="3" stroke-linecap="round" />`;
      const fingerValues = cell.mute ? ["X"] : cell.fingers?.length ? cell.fingers : [];
      const fingerMark = fingerValues.length
        ? fingerValues.map((finger, fingerIndex) => `<text x="${x}" y="${circleY - 10 + fingerIndex * 22}" text-anchor="middle" font-size="18" font-weight="900" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#111">${finger}</text>`).join("")
        : `<text x="${x}" y="${circleY + 2}" text-anchor="middle" font-size="20" font-weight="900" fill="#111">−</text>`;
      const strumMark = cell.hit === "circle"
        ? `<circle cx="${x}" cy="${circleY}" r="11" fill="none" stroke="#111" stroke-width="3" />`
        : `<line x1="${x - 10}" y1="${circleY}" x2="${x + 10}" y2="${circleY}" stroke="#111" stroke-width="3" stroke-linecap="round" />`;
      const mark = isFinger ? fingerMark : strumMark;
      const arrow = cell.stroke === "down" ? "↓" : cell.stroke === "up" ? "↑" : "";
      const accent = !isFinger && cell.accent
        ? `<text x="${x}" y="${noteY - 18}" text-anchor="middle" font-size="22" font-weight="900" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#7b4529">&gt;</text>`
        : "";
      const codeChange = !isFinger && cell.codeChange
        ? `<circle cx="${x}" cy="${codeChangeY}" r="11" fill="#d53a3a" /><text x="${x}" y="${codeChangeY + 5}" text-anchor="middle" font-size="14" font-weight="900" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#fff">C</text>`
        : "";
      return `
        ${note}
        ${stem}
        ${accent}
        ${showMarks ? mark : ""}
        ${showArrows && !isFinger && arrow ? `<text x="${x}" y="${arrowY}" text-anchor="middle" font-size="22" font-weight="900" fill="#b98255">${arrow}</text>` : ""}
        ${showMarks ? codeChange : ""}
      `;
    })
    .join("");
  const beams = normalized.unit > 4
    ? Array.from({ length: Math.ceil(count / beamGroups) }, (_, groupIndex) => {
        const start = groupIndex * beamGroups;
        const end = Math.min(count - 1, start + beamGroups - 1);
        const x1 = left + start * step + stemRightOffset;
        const x2 = left + end * step + stemRightOffset;
        if (end <= start) return "";
        return `
          <line x1="${x1}" y1="${stemTop}" x2="${x2}" y2="${stemTop}" stroke="#111" stroke-width="7" stroke-linecap="butt" />
          ${normalized.unit === 16 ? `<line x1="${x1}" y1="${stemTop + 10}" x2="${x2}" y2="${stemTop + 10}" stroke="#111" stroke-width="5" stroke-linecap="butt" />` : ""}
        `;
      }).join("")
    : "";
  const meter = normalized.meter.split("/");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" rx="26" fill="#fffaf4" />
      ${showTitle ? `<text x="${width / 2}" y="38" text-anchor="middle" font-size="22" font-weight="900" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#2f241d">${name}</text>` : ""}
      <line x1="54" y1="${noteY - 22}" x2="54" y2="${noteY + 22}" stroke="#111" stroke-width="2" />
      <line x1="65" y1="${noteY - 28}" x2="65" y2="${noteY + 28}" stroke="#111" stroke-width="5" />
      <text x="100" y="${noteY - 6}" text-anchor="middle" font-size="36" font-weight="900" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#111">${escapeHTML(meter[0] || "4")}</text>
      <text x="100" y="${noteY + 32}" text-anchor="middle" font-size="36" font-weight="900" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#111">${escapeHTML(meter[1] || "4")}</text>
      <line x1="84" y1="${noteY + 2}" x2="116" y2="${noteY + 2}" stroke="#111" stroke-width="3" />
      ${middleBarX === null ? "" : `<line x1="${middleBarX}" y1="${noteY - 30}" x2="${middleBarX}" y2="${noteY + 30}" stroke="#9a7a61" stroke-width="2" />`}
      <line x1="${right + 28}" y1="${noteY - 30}" x2="${right + 28}" y2="${noteY + 30}" stroke="#9a7a61" stroke-width="2" />
      ${beams}
      ${svgCells}
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function rhythmDictionary() {
  return (state.customRhythms || [])
    .map(normalizeCustomRhythm)
    .sort(
      (a, b) =>
        RHYTHM_CATEGORY_ORDER.indexOf(a.category) - RHYTHM_CATEGORY_ORDER.indexOf(b.category) ||
        a.name.localeCompare(b.name, "ko", { numeric: true }),
    );
}

const LICK_SLOTS_PER_BAR = 16;
const LICK_CATEGORY_TABS = [
  { key: "all", label: "전체" },
  { key: "blues", label: "블루스 릭" },
];
const LICK_LIBRARY = Array.from({ length: 20 }, (_, index) => ({
  id: `blues-lick-${String(index + 1).padStart(2, "0")}`,
  name: `Blues Lick ${index + 1}`,
  category: "blues",
  src: `./assets/licks/blues/blues-lick-${String(index + 1).padStart(2, "0")}.png`,
  order: index + 1,
}));

function normalizeLickNotes(notes, bars = 1) {
  const maxSlot = Math.max(1, Number(bars) || 1) * LICK_SLOTS_PER_BAR;
  const occupied = new Map();
  (Array.isArray(notes) ? notes : []).forEach((note) => {
    const slot = Math.min(maxSlot - 1, Math.max(0, Number(note.slot) || 0));
    const string = Math.min(6, Math.max(1, Number(note.string) || 1));
    const fret = Math.min(24, Math.max(0, Number(note.fret) || 0));
    const duration = [4, 8, 16].includes(Number(note.duration)) ? Number(note.duration) : 8;
    occupied.set(`${slot}:${string}`, {
      id: note.id || uid("lick-note"),
      slot,
      string,
      fret,
      duration,
    });
  });
  return [...occupied.values()].sort((a, b) => a.slot - b.slot || a.string - b.string);
}

function normalizeCustomLick(lick = {}) {
  const bars = Math.min(4, Math.max(1, Number(lick.bars) || 1));
  return {
    id: lick.id || uid("lick"),
    name: String(lick.name || "").trim() || "이름 없는 릭",
    bars,
    notes: normalizeLickNotes(lick.notes, bars),
    updatedAt: lick.updatedAt || nowIso(),
  };
}

function lickDictionary() {
  return [...LICK_LIBRARY];
}

function getLickById(id) {
  return lickDictionary().find((lick) => lick.id === id);
}

function normalizeScoreBook(book = {}) {
  return {
    id: book.id || uid("score-book"),
    name: String(book.name || "").trim() || "이름 없는 악보집",
    updatedAt: book.updatedAt || nowIso(),
  };
}

function scoreBookDictionary() {
  return (state.scoreBooks || []).map(normalizeScoreBook);
}

function normalizeScoreBookIds(value) {
  return [...new Set((Array.isArray(value) ? value : []).map(String).filter(Boolean))];
}

function normalizeCopyLinkIds(value) {
  return [...new Set((Array.isArray(value) ? value : []).map(String).filter(Boolean))];
}

function normalizeRhythmIds(value) {
  const items = Array.isArray(value) ? value : String(value || "").split(",");
  return [...new Set(items.map((item) => String(item || "").trim()).filter(Boolean))];
}

function getRhythmById(id) {
  return rhythmDictionary().find((rhythm) => rhythm.id === id);
}

const els = {
  viewTitle: $("#viewTitle"),
  navItems: document.querySelectorAll(".nav-item"),
  views: {
    library: $("#libraryView"),
    rooms: $("#roomsView"),
    progress: $("#progressView"),
    schedule: $("#scheduleView"),
    chords: $("#chordsView"),
    rhythms: $("#rhythmsView"),
    licks: $("#licksView"),
    copies: $("#copiesView"),
    practiceTools: $("#practiceToolsView"),
    share: $("#shareView"),
  },
  librarySearch: $("#librarySearch"),
  tagFilter: $("#tagFilter"),
  curriculumFinder: $("#curriculumFinder"),
  curriculumFinderResult: $("#curriculumFinderResult"),
  bulkTagInput: $("#bulkTagInput"),
  applyBulkTags: $("#applyBulkTags"),
  deleteSelectedBlocks: $("#deleteSelectedBlocks"),
  dropScoreBookControl: $("#dropScoreBookControl"),
  dropScoreBookPicker: $("#dropScoreBookPicker"),
  addSelectedToScoreBook: $("#addSelectedToScoreBook"),
  blockKindTabs: $("#blockKindTabs"),
  bulkCurriculumPanel: $("#bulkCurriculumPanel"),
  libraryInsight: $("#libraryInsight"),
  materialGrid: $("#materialGrid"),
  materialCount: $("#materialCount"),
  chordSearch: $("#chordSearch"),
  chordStudentFilter: $("#chordStudentFilter"),
  chordLibraryTabs: $("#chordLibraryTabs"),
  chordCategoryTabs: $("#chordCategoryTabs"),
  chordGrid: $("#chordGrid"),
  openChordBuilder: $("#openChordBuilder"),
  rhythmSearch: $("#rhythmSearch"),
  rhythmCategoryTabs: $("#rhythmCategoryTabs"),
  rhythmGrid: $("#rhythmGrid"),
  openRhythmBuilder: $("#openRhythmBuilder"),
  rhythmBuilderDialog: $("#rhythmBuilderDialog"),
  rhythmBuilderName: $("#rhythmBuilderName"),
  rhythmBuilderCategory: $("#rhythmBuilderCategory"),
  rhythmBuilderMeter: $("#rhythmBuilderMeter"),
  rhythmBuilderUnit: $("#rhythmBuilderUnit"),
  rhythmBuilderBars: $("#rhythmBuilderBars"),
  rhythmBuilderBoard: $("#rhythmBuilderBoard"),
  rhythmPlaybackTempo: $("#rhythmPlaybackTempo"),
  rhythmPlaybackTempoRange: $("#rhythmPlaybackTempoRange"),
  toggleRhythmPlayback: $("#toggleRhythmPlayback"),
  clearRhythmBuilder: $("#clearRhythmBuilder"),
  lickSearch: $("#lickSearch"),
  lickCategoryTabs: $("#lickCategoryTabs"),
  lickGrid: $("#lickGrid"),
  copyLinkForm: $("#copyLinkForm"),
  editingCopyLinkId: $("#editingCopyLinkId"),
  copyLinkName: $("#copyLinkName"),
  copyLinkContent: $("#copyLinkContent"),
  copyLinkUrl: $("#copyLinkUrl"),
  cancelCopyLinkEdit: $("#cancelCopyLinkEdit"),
  copyLinkSearch: $("#copyLinkSearch"),
  copyLinkList: $("#copyLinkList"),
  openLickBuilder: $("#openLickBuilder"),
  lickBuilderDialog: $("#lickBuilderDialog"),
  lickBuilderName: $("#lickBuilderName"),
  lickBuilderBars: $("#lickBuilderBars"),
  lickBuilderBoard: $("#lickBuilderBoard"),
  deleteLickNote: $("#deleteLickNote"),
  clearLickBuilder: $("#clearLickBuilder"),
  lickViewerDialog: $("#lickViewerDialog"),
  lickViewerTitle: $("#lickViewerTitle"),
  lickViewerBoard: $("#lickViewerBoard"),
  editViewedLick: $("#editViewedLick"),
  fretboardTrainer: $("#fretboardTrainer"),
  revealFretboardNotes: $("#revealFretboardNotes"),
  clearFretboardNotes: $("#clearFretboardNotes"),
  diatonicPracticeTable: $("#diatonicPracticeTable"),
  clearDiatonicPractice: $("#clearDiatonicPractice"),
  practiceToolPicker: $("#practiceToolPicker"),
  practiceToolSavebar: $("#practiceToolSavebar"),
  practiceToolStudent: $("#practiceToolStudent"),
  practiceToolDate: $("#practiceToolDate"),
  savePracticeToolResult: $("#savePracticeToolResult"),
  scalePracticeKey: $("#scalePracticeKey"),
  scalePracticeType: $("#scalePracticeType"),
  scalePracticeSignature: $("#scalePracticeSignature"),
  scaleAccidentalTabs: $("#scaleAccidentalTabs"),
  scalePracticeProgress: $("#scalePracticeProgress"),
  scaleStaffEditor: $("#scaleStaffEditor"),
  undoScalePracticeNote: $("#undoScalePracticeNote"),
  clearScalePractice: $("#clearScalePractice"),
  chordBuilderDialog: $("#chordBuilderDialog"),
  chordBuilderName: $("#chordBuilderName"),
  chordBuilderTones: $("#chordBuilderTones"),
  chordBuilderCategory: $("#chordBuilderCategory"),
  chordBuilderBoard: $("#chordBuilderBoard"),
  chordBuilderFretLabel: $("#chordBuilderFretLabel"),
  chordBuilderPrevFret: $("#chordBuilderPrevFret"),
  chordBuilderNextFret: $("#chordBuilderNextFret"),
  chordBuilderRootMode: $("#chordBuilderRootMode"),
  chordBuilderShowNotes: $("#chordBuilderShowNotes"),
  clearChordBuilder: $("#clearChordBuilder"),
  resourceLibraryUrl: $("#resourceLibraryUrl"),
  saveResourceLibrary: $("#saveResourceLibrary"),
  migrateStorageFiles: $("#migrateStorageFiles"),
  quickRoomList: $("#quickRoomList"),
  quickLessonDate: $("#quickLessonDate"),
  roomTabs: $("#roomTabs"),
  activeStudentName: $("#activeStudentName"),
  activeStudentLevel: $("#activeStudentLevel"),
  deleteStudent: $("#deleteStudent"),
  sharedMetronome: $("#sharedMetronome"),
  lessonDate: $("#lessonDate"),
  lessonMemo: $("#lessonMemo"),
  lessonTheoryPicker: $("#lessonTheoryPicker"),
  lessonPracticePicker: $("#lessonPracticePicker"),
  lessonTheorySearch: $("#lessonTheorySearch"),
  lessonPracticeSearch: $("#lessonPracticeSearch"),
  drawLessonChord: $("#drawLessonChord"),
  drawLessonRhythm: $("#drawLessonRhythm"),
  pendingMaterialList: $("#pendingMaterialList"),
  lessonList: $("#lessonList"),
  progressStudentName: $("#progressStudentName"),
  progressContent: $("#progressContent"),
  scheduleStudent: $("#scheduleStudent"),
  scheduleDay: $("#scheduleDay"),
  scheduleHour: $("#scheduleHour"),
  scheduleDuration: $("#scheduleDuration"),
  scheduleRecurrence: $("#scheduleRecurrence"),
  scheduleStartDate: $("#scheduleStartDate"),
  scheduleNote: $("#scheduleNote"),
  addScheduleSlot: $("#addScheduleSlot"),
  schedulePianoName: $("#schedulePianoName"),
  addPianoScheduleStudent: $("#addPianoScheduleStudent"),
  pianoScheduleStudentList: $("#pianoScheduleStudentList"),
  scheduleMonthLabel: $("#scheduleMonthLabel"),
  adminScheduleTable: $("#adminScheduleTable"),
  shareStudentPicker: $("#shareStudentPicker"),
  copyPreviewShareLink: $("#copyPreviewShareLink"),
  openPreviewShareLink: $("#openPreviewShareLink"),
  openActiveShareLink: $("#openActiveShareLink"),
  openUsefulSites: $("#openUsefulSites"),
  shareStudentName: $("#shareStudentName"),
  shareResourceLibrary: $("#shareResourceLibrary"),
  shareScheduleLink: $("#shareScheduleLink"),
  shareContent: $("#shareContent"),
  toast: $("#toast"),
  materialDialog: $("#materialDialog"),
  blockViewerDialog: $("#blockViewerDialog"),
  blockViewerKind: $("#blockViewerKind"),
  blockViewerTitle: $("#blockViewerTitle"),
  blockViewerContent: $("#blockViewerContent"),
  closeBlockViewer: $("#closeBlockViewer"),
  closeBlockViewerBottom: $("#closeBlockViewerBottom"),
  editViewedBlock: $("#editViewedBlock"),
  studentDialog: $("#studentDialog"),
  usefulSitesDialog: $("#usefulSitesDialog"),
  usefulSitesList: $("#usefulSitesList"),
  usefulSiteForm: $("#usefulSiteForm"),
  newUsefulSiteName: $("#newUsefulSiteName"),
  newUsefulSiteUrl: $("#newUsefulSiteUrl"),
  closeUsefulSites: $("#closeUsefulSites"),
  theoryToolsDialog: $("#theoryToolsDialog"),
  theoryToolMenu: $("#theoryToolMenu"),
  fillTheoryAnswers: $("#fillTheoryAnswers"),
  closeTheoryTools: $("#closeTheoryTools"),
  theoryFretboardWorkbook: $("#theoryFretboardWorkbook"),
  theoryFretboardScalePicker: $("#theoryFretboardScalePicker"),
  theoryTriadWorkbook: $("#theoryTriadWorkbook"),
  theorySeventhWorkbook: $("#theorySeventhWorkbook"),
  theoryDiatonicTable: $("#theoryDiatonicTable"),
  theoryDiatonicAnswerActions: $("#theoryDiatonicAnswerActions"),
  saveTheoryDiatonic: $("#saveTheoryDiatonic"),
  imageViewerDialog: $("#imageViewerDialog"),
  imageViewerTitle: $("#imageViewerTitle"),
  imageViewerMastery: $("#imageViewerMastery"),
  imageViewerAudio: $("#imageViewerAudio"),
  imageViewerChords: $("#imageViewerChords"),
  imageViewerRhythm: $("#imageViewerRhythm"),
  imageViewerChordBuilder: $("#imageViewerChordBuilder"),
  imageViewerMarkup: $("#imageViewerMarkup"),
  imageMarkupToolbar: $("#imageMarkupToolbar"),
  imageMarkupSelect: $("#imageMarkupSelect"),
  imageMarkupPen: $("#imageMarkupPen"),
  imageMarkupText: $("#imageMarkupText"),
  imageMarkupStampMajor: $("#imageMarkupStampMajor"),
  imageMarkupStampMinor: $("#imageMarkupStampMinor"),
  imageMarkupStampDominant: $("#imageMarkupStampDominant"),
  imageMarkupStampTwoFive: $("#imageMarkupStampTwoFive"),
  imageMarkupStampMotion: $("#imageMarkupStampMotion"),
  imageMarkupChordStamps: $("#imageMarkupChordStamps"),
  imageMarkupChordStampList: $("#imageMarkupChordStampList"),
  imageMarkupStampStatus: $("#imageMarkupStampStatus"),
  imageMarkupStampSizeWrap: $("#imageMarkupStampSizeWrap"),
  imageMarkupStampSize: $("#imageMarkupStampSize"),
  imageMarkupStampSizeLabel: $("#imageMarkupStampSizeLabel"),
  imageMarkupAlignStamps: $("#imageMarkupAlignStamps"),
  imageMarkupDelete: $("#imageMarkupDelete"),
  imageMarkupUndo: $("#imageMarkupUndo"),
  imageMarkupRedo: $("#imageMarkupRedo"),
  imageMarkupClear: $("#imageMarkupClear"),
  imageMarkupDone: $("#imageMarkupDone"),
  imageMarkupCanvas: $("#imageMarkupCanvas"),
  imageMarkupLayer: $("#imageMarkupLayer"),
  imageMarkupTextLayer: $("#imageMarkupTextLayer"),
  imageViewerBack: $("#imageViewerBack"),
  imageViewerChordGrid: $("#imageViewerChordGrid"),
  imageViewerImage: $("#imageViewerImage"),
  imageViewerZoomOut: $("#imageViewerZoomOut"),
  imageViewerZoomIn: $("#imageViewerZoomIn"),
  imageViewerZoomLabel: $("#imageViewerZoomLabel"),
  imageViewerPrev: $("#imageViewerPrev"),
  imageViewerNext: $("#imageViewerNext"),
  imageViewerCounter: $("#imageViewerCounter"),
  closeImageViewer: $("#closeImageViewer"),
  chordPickerDialog: $("#chordPickerDialog"),
  chordPickerBlockId: $("#chordPickerBlockId"),
  chordPickerSearch: $("#chordPickerSearch"),
  drawChordFromPicker: $("#drawChordFromPicker"),
  selectedChordOrder: $("#selectedChordOrder"),
  chordPickerGrid: $("#chordPickerGrid"),
  saveChordPicker: $("#saveChordPicker"),
  rhythmPickerDialog: $("#rhythmPickerDialog"),
  rhythmPickerBlockId: $("#rhythmPickerBlockId"),
  rhythmPickerSearch: $("#rhythmPickerSearch"),
  selectedRhythmOrder: $("#selectedRhythmOrder"),
  rhythmPickerGrid: $("#rhythmPickerGrid"),
  saveRhythmPicker: $("#saveRhythmPicker"),
  blockDialogTitle: $("#blockDialogTitle"),
  editingBlockId: $("#editingBlockId"),
  existingScoreList: $("#existingScoreList"),
  newScores: $("#newScores"),
  newScoreFiles: $("#newScoreFiles"),
  newFiles: $("#newFiles"),
  newAudioLink: $("#newAudioLink"),
  practiceFields: $("#practiceFields"),
  practiceTempo: $("#practiceTempo"),
  practiceKey: $("#practiceKey"),
  practiceBeat: $("#practiceBeat"),
  practiceChords: $("#practiceChords"),
  blockScoreBookOptions: $("#blockScoreBookOptions"),
  newScoreBookName: $("#newScoreBookName"),
  blockChordAssetList: $("#blockChordAssetList"),
  blockRhythmAssetList: $("#blockRhythmAssetList"),
  blockCopyLinkOptions: $("#blockCopyLinkOptions"),
  scoreBooksDialog: $("#scoreBooksDialog"),
  closeScoreBooks: $("#closeScoreBooks"),
  scoreBookTabs: $("#scoreBookTabs"),
  scoreBookSearch: $("#scoreBookSearch"),
  scoreBookSort: $("#scoreBookSort"),
  manageScoreBooks: $("#manageScoreBooks"),
  scoreBookContent: $("#scoreBookContent"),
  editBlockChords: $("#editBlockChords"),
  drawBlockChord: $("#drawBlockChord"),
  editBlockRhythms: $("#editBlockRhythms"),
  drawBlockRhythm: $("#drawBlockRhythm"),
  practiceSkillFields: $("#practiceSkillFields"),
  practiceCategories: document.querySelectorAll('input[name="practiceCategory"]'),
  practiceGenres: document.querySelectorAll('input[name="practiceGenre"]'),
  appShell: $(".app-shell"),
  adminLogin: $("#adminLogin"),
  adminLoginForm: $("#adminLoginForm"),
  adminPassword: $("#adminPassword"),
  loginMessage: $("#loginMessage"),
};

function curriculumSkillByValue(value, areaKey = "") {
  const raw = String(value || "").trim();
  const normalized = normalizeSkillText(value);
  const areas = areaKey ? CURRICULUM_AREAS.filter((area) => area.key === areaKey) : CURRICULUM_AREAS;
  const skills = areas.flatMap((area) => area.skills);
  const exactMatches = skills.filter((item) => [item.id, item.label, ...(item.aliases || [])].some((name) => String(name).trim() === raw));
  if (exactMatches.length === 1) return exactMatches[0];
  const matches = skills.filter((item) =>
    [item.id, item.label, ...(item.aliases || [])].some((name) => normalizeSkillText(name) === normalized),
  );
  return matches.length === 1 ? matches[0] : null;
}

function emptyCurriculum() {
  return Object.fromEntries(CURRICULUM_AREAS.map((area) => [area.key, []]));
}

function normalizeCurriculum(curriculum = {}) {
  const result = emptyCurriculum();
  CURRICULUM_AREAS.forEach((area) => {
    const values = Array.isArray(curriculum?.[area.key]) ? curriculum[area.key] : [];
    result[area.key] = [...new Set(values.map((value) => curriculumSkillByValue(value, area.key)?.id).filter(Boolean))];
  });
  return result;
}

function studentManualCurriculum(student) {
  if (!student) return emptyCurriculum();
  student.manualCurriculum = normalizeCurriculum(student.manualCurriculum);
  return student.manualCurriculum;
}

function normalizeCurriculumLevels(levels = {}, legacyCurriculum = {}) {
  const normalized = {};
  const legacy = normalizeCurriculum(legacyCurriculum);
  CURRICULUM_AREAS.forEach((area) => {
    area.skills.forEach((item) => {
      const value = Math.max(0, Math.min(4, Number(levels?.[item.id]) || 0));
      if (value) normalized[item.id] = value;
      else if (legacy[area.key].includes(item.id)) normalized[item.id] = 1;
    });
  });
  return normalized;
}

function studentCurriculumLevels(student) {
  if (!student) return {};
  student.curriculumLevels = normalizeCurriculumLevels(student.curriculumLevels, student.manualCurriculum);
  return student.curriculumLevels;
}

function studentManualCurriculumSet(student) {
  return new Set(Object.entries(studentCurriculumLevels(student)).filter(([, level]) => level > 0).map(([id]) => id));
}

function setStudentCurriculumLevel(student, skillId, level) {
  const area = CURRICULUM_AREAS.find((entry) => entry.skills.some((item) => item.id === skillId));
  if (!student || !area) return false;
  const levels = studentCurriculumLevels(student);
  const nextLevel = Math.max(0, Math.min(4, Number(level) || 0));
  if (nextLevel) levels[skillId] = nextLevel;
  else delete levels[skillId];
  student.manualCurriculum = emptyCurriculum();
  Object.entries(levels).forEach(([id, value]) => {
    if (!value) return;
    const targetArea = CURRICULUM_AREAS.find((entry) => entry.skills.some((item) => item.id === id));
    if (targetArea) student.manualCurriculum[targetArea.key].push(id);
  });
  student.updatedAt = nowIso();
  return true;
}

function migrateBlockCurriculum(block) {
  if (Number(block.curriculumVersion) >= 2) return normalizeCurriculum(block.curriculum);
  const result = emptyCurriculum();
  const add = (id) => {
    const area = CURRICULUM_AREAS.find((entry) => entry.skills.some((item) => item.id === id));
    if (area && !result[area.key].includes(id)) result[area.key].push(id);
  };
  const legacyMap = {
    "4비트": "right.strum.4",
    "왼손뮤트": "technique.left-mute",
    "왼손 뮤트": "technique.left-mute",
    "오른손뮤트": "technique.right-mute",
    "오른손 뮤트": "technique.right-mute",
    "팜뮤트": "technique.palm-mute",
    "팜 뮤트": "technique.palm-mute",
    "해머링온": "technique.hammer-on",
    "풀링오프": "technique.pull-off",
    "슬라이드": "technique.slide",
    "하모닉스": "technique.harmonics",
    "다이어토닉": "theory.diatonic",
  };
  const legacyValues = [
    ...(block.tags || []),
    block.practice?.leftHand,
    block.practice?.rightHand,
    block.practice?.technique,
  ].filter(Boolean);
  legacyValues.forEach((value) => {
    const id = legacyMap[String(value).trim()];
    if (id) add(id);
  });
  normalizeChordNames(block.chords || []).forEach((value) => {
    const chordName = chordNameFromFile(value).replace(/maj7$/i, "M7");
    const item = curriculumSkillByValue(chordName, "left");
    if (item?.id.startsWith("left.general.")) add(item.id);
  });
  return result;
}

function stripLegacyCurriculumTags(tags = []) {
  const legacy = new Set([...LEGACY_CURRICULUM_SKILLS].map(normalizeSkillText));
  return tags.filter((tag) => !legacy.has(normalizeSkillText(tag)) && !curriculumSkillByValue(tag));
}

function normalizeTheoryPractice(value = {}) {
  const source = value && typeof value === "object" ? value : {};
  const legacyRows = source.diatonic?.rows && typeof source.diatonic.rows === "object" ? source.diatonic.rows : {};
  const tables = source.diatonic?.tables && typeof source.diatonic.tables === "object" ? source.diatonic.tables : {};
  const normalizeRows = (keys, rows = {}) => Object.fromEntries(keys.map((key) => [
    key,
    {
      scale: Array.from({ length: 8 }, (_, index) => String(rows[key]?.scale?.[index] || "")),
      chords: Array.from({ length: 8 }, (_, index) => String(rows[key]?.chords?.[index] || rows[key]?.[index] || "")),
    },
  ]));
  const normalizeChordRows = (keys, length, rows = {}) => Object.fromEntries(keys.map((key) => [
    key,
    Array.from({ length }, (_, index) => String(rows[key]?.[index] || "")),
  ]));
  const sourceFretCells = Array.isArray(source.fretboard?.cells) ? source.fretboard.cells : [];
  const fretCells = Array.from({ length: 78 }, (_, index) => {
    if (sourceFretCells.length > 36) return String(sourceFretCells[index] || "");
    const stringIndex = Math.floor(index / 13);
    const fret = index % 13;
    return fret <= 5 ? String(sourceFretCells[stringIndex * 6 + fret] || "") : "";
  });
  return {
    ...source,
    fretboard: {
      cells: fretCells,
      scaleNames: Array.from({ length: 7 }, (_, index) => String(source.fretboard?.scaleNames?.[index] || "")),
    },
    triads: { rows: normalizeChordRows(THEORY_TRIAD_CHORDS, 3, source.triads?.rows) },
    sevenths: { rows: normalizeChordRows(THEORY_SEVENTH_CHORDS, 4, source.sevenths?.rows) },
    diatonic: {
      tables: Object.fromEntries(Object.entries(DIATONIC_TYPES).map(([type, config]) => [
        type,
        normalizeRows(config.keys, tables[type] || (type === "major" ? legacyRows : {})),
      ])),
    },
  };
}

function practiceBlockOptionCount(block) {
  const practice = normalizePractice(block.practice);
  const curriculumCount = Object.values(normalizeCurriculum(block.curriculum)).reduce((sum, values) => sum + values.length, 0);
  return curriculumCount
    + (block.tags || []).length
    + practice.categories.length
    + practice.genres.length
    + [practice.tempo, practice.key, practice.beat, practice.rightHand, practice.leftHand, practice.technique].filter(Boolean).length;
}

function practiceBlockRichness(block) {
  return practiceBlockOptionCount(block)
    + normalizeScores(block).length
    + normalizeResources(block).length
    + normalizeChordNames(block.chords || []).length
    + normalizeRhythmIds(block.rhythms || []).length
    + normalizeCopyLinkIds(block.copyLinkIds || []).length
    + normalizeScoreBookIds(block.scoreBookIds || []).length
    + (block.summary ? 1 : 0)
    + (block.audioLink ? 1 : 0);
}

function uniqueResources(resources = []) {
  const seen = new Set();
  return resources.filter((resource) => {
    const key = `${resourceHref(resource)}\u0000${resourceLabel(resource)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function scoreResourceKey(resource) {
  const name = resourceLabel(resource).trim().normalize("NFC").toLowerCase();
  const href = resourceHref(resource).trim();
  if (resource && typeof resource === "object" && name) return `file:${name}:${String(resource.type || resourceType(resource)).toLowerCase()}`;
  return `href:${href}`;
}

function uniqueScoreResources(resources = []) {
  const seen = new Set();
  return resources.filter((resource) => {
    const key = scoreResourceKey(resource);
    if (!resourceHref(resource) || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function mergeScoreMarkupEntries(first = {}, second = {}) {
  const actions = [...(first.actions || []), ...(second.actions || [])];
  const seen = new Set();
  return {
    ...first,
    ...second,
    actions: actions.filter((action) => {
      const key = action?.id || JSON.stringify(action);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  };
}

function deduplicateScoresPreservingMarkups(data) {
  let removed = 0;
  (data.blocks || []).forEach((block) => {
    const scores = Array.isArray(block?.scores) ? block.scores.filter(Boolean) : [];
    if (scores.length < 2) return;
    const keyToIndex = new Map();
    const oldToNew = [];
    const unique = [];
    scores.forEach((score, oldIndex) => {
      const key = scoreResourceKey(score);
      if (!keyToIndex.has(key)) {
        keyToIndex.set(key, unique.length);
        unique.push(score);
      } else {
        removed += 1;
      }
      oldToNew[oldIndex] = keyToIndex.get(key);
    });
    if (unique.length === scores.length) return;
    block.scores = unique;
    (data.students || []).forEach((student) => {
      (student.lessons || []).forEach((lesson) => {
        const saved = lesson.scoreMarkups?.[block.id];
        if (!saved || typeof saved !== "object") return;
        const remapped = {};
        Object.entries(saved).forEach(([oldIndexText, markup]) => {
          const oldIndex = Number(oldIndexText);
          const newIndex = Number.isInteger(oldIndex) && oldToNew[oldIndex] != null ? oldToNew[oldIndex] : oldIndex;
          const key = String(newIndex);
          remapped[key] = mergeScoreMarkupEntries(remapped[key], markup);
        });
        lesson.scoreMarkups[block.id] = remapped;
      });
    });
  });
  return removed;
}

function mergePracticeBlockRecords(primary, secondary) {
  const primaryPractice = normalizePractice(primary.practice);
  const secondaryPractice = normalizePractice(secondary.practice);
  const primaryCurriculum = normalizeCurriculum(primary.curriculum);
  const secondaryCurriculum = normalizeCurriculum(secondary.curriculum);
  const curriculum = emptyCurriculum();
  Object.keys(curriculum).forEach((area) => {
    curriculum[area] = [...new Set([...(primaryCurriculum[area] || []), ...(secondaryCurriculum[area] || [])])];
  });
  return {
    ...primary,
    summary: primary.summary || secondary.summary || "",
    tags: [...new Set([...(primary.tags || []), ...(secondary.tags || [])])],
    audioLink: primary.audioLink || secondary.audioLink || "",
    chords: normalizeChordNames([...(primary.chords || []), ...(secondary.chords || [])]),
    rhythms: normalizeRhythmIds([...(primary.rhythms || []), ...(secondary.rhythms || [])]),
    scoreBookIds: normalizeScoreBookIds([...(primary.scoreBookIds || []), ...(secondary.scoreBookIds || [])]),
    copyLinkIds: normalizeCopyLinkIds([...(primary.copyLinkIds || []), ...(secondary.copyLinkIds || [])]),
    scores: uniqueResources([...normalizeScores(primary), ...normalizeScores(secondary)]),
    resources: uniqueResources([...normalizeResources(primary), ...normalizeResources(secondary)]),
    curriculum,
    curriculumVersion: 2,
    practice: {
      tempo: primaryPractice.tempo || secondaryPractice.tempo,
      key: primaryPractice.key || secondaryPractice.key,
      beat: primaryPractice.beat || secondaryPractice.beat,
      categories: [...new Set([...primaryPractice.categories, ...secondaryPractice.categories])],
      genres: [...new Set([...primaryPractice.genres, ...secondaryPractice.genres])],
      rightHand: primaryPractice.rightHand || secondaryPractice.rightHand,
      leftHand: primaryPractice.leftHand || secondaryPractice.leftHand,
      technique: primaryPractice.technique || secondaryPractice.technique,
    },
    updatedAt: Date.parse(primary.updatedAt || "") >= Date.parse(secondary.updatedAt || "") ? primary.updatedAt : secondary.updatedAt,
  };
}

function mergeLessonBlockAssets(target = {}, source = {}) {
  const uniqueObjects = (items) => {
    const seen = new Set();
    return items.filter((item) => {
      const key = JSON.stringify(item);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  return {
    ...source,
    ...target,
    chords: uniqueObjects([...(target.chords || []), ...(source.chords || [])]),
    rhythms: uniqueObjects([...(target.rhythms || []), ...(source.rhythms || [])]),
  };
}

function deduplicatePracticeBlocks(data) {
  const blocks = Array.isArray(data?.blocks) ? data.blocks : [];
  const groups = new Map();
  blocks.forEach((block) => {
    if (block.kind !== "practice") return;
    const key = normalizeText(block.title);
    if (!key || key === normalizeText("제목 없는 블럭")) return;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(block);
  });

  const replacements = new Map();
  const mergedById = new Map();
  groups.forEach((group) => {
    if (group.length < 2) return;
    const ranked = [...group].sort((left, right) =>
      practiceBlockOptionCount(right) - practiceBlockOptionCount(left)
      || practiceBlockRichness(right) - practiceBlockRichness(left)
      || Date.parse(right.updatedAt || "") - Date.parse(left.updatedAt || ""),
    );
    const keeper = ranked[0];
    let merged = keeper;
    ranked.slice(1).forEach((duplicate) => {
      replacements.set(duplicate.id, keeper.id);
      merged = mergePracticeBlockRecords(merged, duplicate);
    });
    mergedById.set(keeper.id, merged);
  });

  if (!replacements.size) return 0;
  data.blocks = blocks
    .filter((block) => !replacements.has(block.id))
    .map((block) => mergedById.get(block.id) || block);

  (data.students || []).forEach((student) => {
    const progress = student.practiceProgress && typeof student.practiceProgress === "object" ? student.practiceProgress : {};
    replacements.forEach((keeperId, duplicateId) => {
      if (progress[duplicateId] != null) progress[keeperId] = Math.max(Number(progress[keeperId]) || 0, Number(progress[duplicateId]) || 0);
      delete progress[duplicateId];
    });
    student.practiceProgress = progress;
    (student.lessons || []).forEach((lesson) => {
      lesson.blockIds = [...new Set((lesson.blockIds || lesson.materialIds || []).map((id) => replacements.get(id) || id))];
      replacements.forEach((keeperId, duplicateId) => {
        if (lesson.blockAssets?.[duplicateId]) {
          lesson.blockAssets[keeperId] = mergeLessonBlockAssets(lesson.blockAssets[keeperId], lesson.blockAssets[duplicateId]);
          delete lesson.blockAssets[duplicateId];
        }
        if (lesson.scoreMarkups?.[duplicateId]) {
          lesson.scoreMarkups[keeperId] = { ...lesson.scoreMarkups[duplicateId], ...(lesson.scoreMarkups[keeperId] || {}) };
          delete lesson.scoreMarkups[duplicateId];
        }
      });
    });
  });
  return replacements.size;
}

function migrateState(data) {
  if (!data.blocks) return structuredClone(starterData);
  data.resourceLibraryUrl = data.resourceLibraryUrl || "";
  const savedTheoryOrder = Array.isArray(data.theoryToolOrder)
    ? data.theoryToolOrder.filter((id) => DEFAULT_THEORY_TOOL_ORDER.includes(id))
    : [];
  const usesLegacyTheoryOrder = savedTheoryOrder.length === LEGACY_THEORY_TOOL_ORDER.length
    && savedTheoryOrder.every((id, index) => id === LEGACY_THEORY_TOOL_ORDER[index]);
  data.theoryToolOrder = usesLegacyTheoryOrder
    ? [...DEFAULT_THEORY_TOOL_ORDER]
    : mergeTheoryToolOrder(savedTheoryOrder);
  data.usefulSites = Array.isArray(data.usefulSites)
    ? data.usefulSites
        .map(normalizeUsefulSite)
        .map((site) => ({ ...site, url: safeExternalUrl(site.url) }))
        .filter((site) => site.name && site.url)
    : structuredClone(DEFAULT_USEFUL_SITES);
  data.copyLinks = Array.isArray(data.copyLinks) ? data.copyLinks.map(normalizeCopyLink).filter((item) => item.name && item.url) : [];
  data.schedule = Array.isArray(data.schedule) ? data.schedule : [];
  data.schedulePeople = Array.isArray(data.schedulePeople) ? data.schedulePeople : [];
  data.customChords = Array.isArray(data.customChords) ? data.customChords.map(normalizeCustomChord) : [];
  data.customRhythms = Array.isArray(data.customRhythms) ? data.customRhythms.map(normalizeCustomRhythm) : [];
  data.customLicks = Array.isArray(data.customLicks) ? data.customLicks.map(normalizeCustomLick) : [];
  data.scoreBooks = Array.isArray(data.scoreBooks) ? data.scoreBooks.map(normalizeScoreBook) : [];
  migratedDuplicateScoreCount = deduplicateScoresPreservingMarkups(data);
  data.blocks = data.blocks.map((block) => ({
    ...block,
    tags: stripLegacyCurriculumTags(block.tags || []),
    scores: normalizeScores(block),
    resources: normalizeResources(block),
    audioLink: block.audioLink || "",
    chords: normalizeChordNames(block.chords || []),
    rhythms: normalizeRhythmIds(block.rhythms || []),
    scoreBookIds: normalizeScoreBookIds(block.scoreBookIds || []),
    copyLinkIds: normalizeCopyLinkIds(block.copyLinkIds || []),
    curriculum: migrateBlockCurriculum(block),
    curriculumVersion: 2,
    practice: normalizePractice(block.practice),
    updatedAt: block.updatedAt || "",
  }));
  const shouldUpgradePracticeProgress = data.practiceProgressScale === "three-step";
  data.students = data.students.map((student) => {
    const practiceProgress = { ...(student.practiceProgress || {}) };
    if (shouldUpgradePracticeProgress) {
      Object.entries(practiceProgress).forEach(([blockId, level]) => {
        if (Number(level) === 3) practiceProgress[blockId] = 4;
      });
    }
    return {
      ...student,
      practiceProgress,
      theoryPractice: normalizeTheoryPractice(student.theoryPractice),
      manualCurriculum: normalizeCurriculum(student.manualCurriculum),
      curriculumLevels: normalizeCurriculumLevels(student.curriculumLevels, student.manualCurriculum),
      lessons: student.lessons.map((lesson) => ({
        ...lesson,
        blockIds: lesson.blockIds || lesson.materialIds || [],
        theoryToolIds: Array.isArray(lesson.theoryToolIds)
          ? lesson.theoryToolIds.filter((id) => DEFAULT_THEORY_TOOL_ORDER.includes(id))
          : [],
        scoreMarkups: lesson.scoreMarkups && typeof lesson.scoreMarkups === "object" ? lesson.scoreMarkups : {},
        blockAssets: lesson.blockAssets && typeof lesson.blockAssets === "object" ? lesson.blockAssets : {},
        updatedAt: lesson.updatedAt || "",
      })),
    };
  });
  migratedPracticeDuplicateCount = deduplicatePracticeBlocks(data);
  const studentIds = new Set(data.students.map((student) => student.id));
  const savedStudentOrder = Array.isArray(data.studentOrder) ? data.studentOrder.filter((id) => studentIds.has(id)) : [];
  data.studentOrder = [...new Set([...savedStudentOrder, ...data.students.map((student) => student.id)])];
  const studentsById = new Map(data.students.map((student) => [student.id, student]));
  data.students = data.studentOrder.map((id) => studentsById.get(id)).filter(Boolean);
  data.practiceProgressScale = "four-step";
  return data;
}

function normalizeUsefulSite(site = {}) {
  return {
    id: site.id || uid("site"),
    name: String(site.name || "").trim(),
    url: String(site.url || "").trim(),
  };
}

function safeExternalUrl(value) {
  try {
    const url = new URL(String(value || "").trim());
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function usefulSiteHost(value) {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function usefulSites() {
  return (state.usefulSites || [])
    .map(normalizeUsefulSite)
    .map((site) => ({ ...site, url: safeExternalUrl(site.url) }))
    .filter((site) => site.name && site.url);
}

function normalizeCopyLink(item = {}) {
  return {
    id: item.id || uid("copy"),
    name: String(item.name || "").trim(),
    content: String(item.content || "").trim(),
    url: safeExternalUrl(item.url),
    updatedAt: item.updatedAt || nowIso(),
  };
}

function copyLinks() {
  return (state.copyLinks || []).map(normalizeCopyLink).filter((item) => item.name && item.url);
}

function getCopyLink(id) {
  return copyLinks().find((item) => item.id === id);
}

function resetCopyLinkForm() {
  els.copyLinkForm?.reset();
  if (els.editingCopyLinkId) els.editingCopyLinkId.value = "";
  if (els.cancelCopyLinkEdit) els.cancelCopyLinkEdit.hidden = true;
}

function renderCopyDictionary() {
  if (!els.copyLinkList) return;
  const query = normalizeText(els.copyLinkSearch?.value || "");
  const items = copyLinks().filter((item) => !query || normalizeText(`${item.name} ${item.content}`).includes(query));
  els.copyLinkList.innerHTML = items.length
    ? items.map((item) => `
      <article class="copy-link-item" draggable="true" data-copy-link-id="${escapeHTML(item.id)}">
        <a class="copy-link-name" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHTML(item.name)} 재생">
          <strong>${escapeHTML(item.name)}</strong>
        </a>
        <div class="copy-link-content-cell">
          ${item.content ? `<details class="copy-link-content-details"><summary>${escapeHTML(item.content)}</summary><p>${escapeHTML(item.content)}</p></details>` : `<span class="empty-inline">내용 없음</span>`}
        </div>
        <div class="copy-link-url-cell">
          <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHTML(item.url)}">${escapeHTML(usefulSiteHost(item.url))}</a>
          <div class="copy-link-item-actions">
            <button class="secondary-button mini-button" type="button" data-edit-copy-link="${escapeHTML(item.id)}">수정</button>
            <button class="icon-button tiny-button danger" type="button" data-delete-copy-link="${escapeHTML(item.id)}" aria-label="${escapeHTML(item.name)} 삭제">×</button>
          </div>
        </div>
      </article>`).join("")
    : `<div class="empty">등록된 카피 링크가 없습니다.</div>`;
}

function saveCopyLink(event) {
  event.preventDefault();
  const name = els.copyLinkName.value.trim();
  const content = els.copyLinkContent.value.trim();
  const url = safeExternalUrl(els.copyLinkUrl.value);
  if (!name || !url) {
    showToast("링크 이름과 올바른 주소를 입력해주세요.");
    return;
  }
  const id = els.editingCopyLinkId.value;
  const item = normalizeCopyLink({ id: id || uid("copy"), name, content, url, updatedAt: nowIso() });
  state.copyLinks = id
    ? copyLinks().map((entry) => entry.id === id ? item : entry)
    : [...copyLinks(), item];
  resetCopyLinkForm();
  renderCopyDictionary();
  renderBlockCopyLinkOptions();
  saveStateInBackground({ mode: "overwrite" }, `${name} 카피 링크를 저장했습니다.`);
}

function editCopyLink(id) {
  const item = getCopyLink(id);
  if (!item) return;
  els.editingCopyLinkId.value = item.id;
  els.copyLinkName.value = item.name;
  els.copyLinkContent.value = item.content;
  els.copyLinkUrl.value = item.url;
  els.cancelCopyLinkEdit.hidden = false;
  els.copyLinkName.focus();
}

function deleteCopyLink(id) {
  const item = getCopyLink(id);
  if (!item || !window.confirm(`"${item.name}" 카피 링크를 삭제할까요?`)) return;
  state.copyLinks = copyLinks().filter((entry) => entry.id !== id);
  state.blocks.forEach((block) => {
    block.copyLinkIds = normalizeCopyLinkIds(block.copyLinkIds).filter((copyId) => copyId !== id);
  });
  editingBlockCopyLinkIds = editingBlockCopyLinkIds.filter((copyId) => copyId !== id);
  render();
  saveStateInBackground({ mode: "overwrite" }, "카피 링크를 삭제했습니다.");
}

function moveCopyLink(sourceId, targetId) {
  const items = copyLinks();
  const sourceIndex = items.findIndex((item) => item.id === sourceId);
  const targetIndex = items.findIndex((item) => item.id === targetId);
  if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return;
  const [moved] = items.splice(sourceIndex, 1);
  items.splice(targetIndex, 0, moved);
  state.copyLinks = items;
  renderCopyDictionary();
  renderBlockCopyLinkOptions();
  saveStateInBackground({ mode: "overwrite" }, "카피 링크 순서를 저장했습니다.");
}

function renderUsefulSitesDialog() {
  const sites = usefulSites();
  els.usefulSitesList.innerHTML = sites.length
    ? sites.map((site, index) => `
        <div class="useful-site-item">
          <a href="${escapeHTML(site.url)}" target="_blank" rel="noopener noreferrer">
            <strong>${escapeHTML(site.name)}</strong>
            <small>${escapeHTML(usefulSiteHost(site.url))}</small>
          </a>
          ${publicShareMode ? "" : `<div class="useful-site-actions">
            <button class="icon-button tiny-button" type="button" data-move-useful-site="${escapeHTML(site.id)}" data-direction="up" ${index === 0 ? "disabled" : ""} title="위로">↑</button>
            <button class="icon-button tiny-button" type="button" data-move-useful-site="${escapeHTML(site.id)}" data-direction="down" ${index === sites.length - 1 ? "disabled" : ""} title="아래로">↓</button>
            <button class="icon-button tiny-button danger" type="button" data-delete-useful-site="${escapeHTML(site.id)}" title="삭제">×</button>
          </div>`}
        </div>`).join("")
    : `<div class="empty">아직 등록된 사이트가 없습니다.</div>`;
  els.usefulSiteForm.hidden = publicShareMode;
}

function theoryToolOrder() {
  const saved = Array.isArray(state.theoryToolOrder) ? state.theoryToolOrder : [];
  return mergeTheoryToolOrder(saved);
}

function renderTheoryToolMenu() {
  if (!els.theoryToolMenu) return;
  const order = theoryToolOrder();
  const toolsById = new Map(THEORY_TOOLS.map((tool) => [tool.id, tool]));
  els.theoryToolMenu.innerHTML = order.map((id, index) => {
    const tool = toolsById.get(id);
    if (!tool) return "";
    return `<div class="theory-tool-tab-item" ${publicShareMode ? "" : `draggable="true" data-draggable-theory-tool="${escapeHTML(id)}" title="드래그해서 순서 바꾸기"`}>
      <button class="${id === activeTheoryTool ? "active" : ""}" type="button" data-theory-tool="${escapeHTML(id)}">${String(index + 1).padStart(2, "0")} ${escapeHTML(tool.label)}</button>
    </div>`;
  }).join("");
}

function moveTheoryTool(toolId, targetId) {
  const order = theoryToolOrder();
  const index = order.indexOf(toolId);
  const nextIndex = order.indexOf(targetId);
  if (index < 0 || nextIndex < 0 || index === nextIndex) return;
  const [moved] = order.splice(index, 1);
  order.splice(order.indexOf(targetId), 0, moved);
  state.theoryToolOrder = order;
  renderTheoryToolMenu();
  saveStateInBackground({ mode: "overwrite" }, "이론 탭 순서를 저장했습니다.");
}

function openUsefulSitesDialog() {
  renderUsefulSitesDialog();
  els.usefulSitesDialog.showModal();
}

function openTheoryToolsDialog(source = "room", toolId = "") {
  const student = publicShareMode
    ? state.students[0]
    : source === "share"
      ? state.students.find((item) => item.id === activeShareStudentId)
      : getActiveStudent();
  if (!student) return;
  activeTheoryStudentId = student.id;
  if (DEFAULT_THEORY_TOOL_ORDER.includes(toolId)) activeTheoryTool = toolId;
  renderTheoryToolMenu();
  renderDiatonicPractice();
  renderTheoryWorkbooks();
  els.theoryToolsDialog?.showModal();
}

function openTheoryToolsInNewTab(source = "room", toolId = "") {
  const student = publicShareMode
    ? state.students[0]
    : source === "share"
      ? state.students.find((item) => item.id === activeShareStudentId)
      : getActiveStudent();
  if (!student) return;
  const url = new URL(location.href);
  url.searchParams.set("theory", student.id);
  if (toolId) url.searchParams.set("theoryTool", toolId);
  else url.searchParams.delete("theoryTool");
  window.open(url.href, "_blank", "popup=yes,width=1320,height=920,resizable=yes,scrollbars=yes");
}

function scoreBookResources(block) {
  const resources = [
    ...normalizeScores(block),
    ...normalizeResources(block).filter((resource) => resourceType(resource) === "pdf"),
  ];
  const seen = new Set();
  return resources.filter((resource) => {
    const href = resourceHref(resource);
    if (!href || seen.has(href)) return false;
    seen.add(href);
    return true;
  });
}

function scoreBookBlocks(bookId) {
  return state.blocks
    .filter((block) => block.kind === "practice" && normalizeScoreBookIds(block.scoreBookIds).includes(bookId))
    .filter((block) => scoreBookResources(block).length);
}

function scoreBookGenreLabel(block) {
  return normalizePractice(block?.practice).genres.join(", ") || "-";
}

function sortedScoreBookBlocks(bookId, query = "") {
  const normalizedQuery = normalizeText(query);
  const direction = scoreBookSort.direction === "desc" ? -1 : 1;
  return scoreBookBlocks(bookId)
    .filter((block) => !normalizedQuery || normalizeText(block.title).includes(normalizedQuery))
    .sort((a, b) => {
      const aPractice = normalizePractice(a.practice);
      const bPractice = normalizePractice(b.practice);
      let comparison = 0;
      if (scoreBookSort.field === "tempo") comparison = (Number(aPractice.tempo) || 0) - (Number(bPractice.tempo) || 0);
      else if (scoreBookSort.field === "key") comparison = String(aPractice.key || "").localeCompare(String(bPractice.key || ""), "en", { numeric: true });
      else if (scoreBookSort.field === "genre") comparison = scoreBookGenreLabel(a).localeCompare(scoreBookGenreLabel(b), "en");
      else comparison = String(a.title || "").localeCompare(String(b.title || ""), "ko", { numeric: true });
      return comparison * direction || String(a.title || "").localeCompare(String(b.title || ""), "ko", { numeric: true });
    });
}

function scoreBookImageItems(bookId, query = "") {
  return sortedScoreBookBlocks(bookId, query)
    .flatMap((block) => scoreBookResources(block)
      .filter((resource) => resourceType(resource) === "image")
      .map((resource, pageIndex) => ({
        src: resourceHref(resource),
        title: block.title,
        blockId: block.id,
        pageIndex,
      })));
}

function renderScoreBookControls() {
  if (!els.dropScoreBookPicker) return;
  const books = scoreBookDictionary();
  const previous = els.dropScoreBookPicker.value;
  els.dropScoreBookControl.hidden = activeKindFilter !== "practice";
  els.dropScoreBookPicker.innerHTML = `<option value="">악보집 선택</option>${books.map((book) => `<option value="${escapeHTML(book.id)}">${escapeHTML(book.name)}</option>`).join("")}`;
  if (books.some((book) => book.id === previous)) els.dropScoreBookPicker.value = previous;
  if (els.addSelectedToScoreBook) els.addSelectedToScoreBook.disabled = !books.length || !selectedPracticeBlockCount();
}

function addSelectedPracticeBlocksToScoreBook() {
  const bookId = els.dropScoreBookPicker?.value || "";
  const book = scoreBookDictionary().find((item) => item.id === bookId);
  const selectedIds = [...selectedBlockIds].filter((id) => getBlock(id)?.kind === "practice");
  if (!selectedIds.length) {
    showToast("먼저 실습곡을 선택하세요.");
    return;
  }
  if (!book) {
    showToast("추가할 악보집을 선택하세요.");
    return;
  }
  const selectedSet = new Set(selectedIds);
  state.blocks = state.blocks.map((block) => selectedSet.has(block.id)
    ? { ...block, scoreBookIds: normalizeScoreBookIds([...(block.scoreBookIds || []), bookId]), updatedAt: nowIso() }
    : block);
  render();
  saveStateInBackground({ mode: "overwrite" }, `${selectedIds.length}곡을 ${book.name} 악보집에 넣었습니다.`);
}

function renderBlockScoreBookOptions(selectedIds = []) {
  if (!els.blockScoreBookOptions) return;
  const selected = new Set(normalizeScoreBookIds(selectedIds));
  const books = scoreBookDictionary();
  els.blockScoreBookOptions.innerHTML = books.length
    ? books.map((book) => `<label><input type="checkbox" data-block-score-book="${escapeHTML(book.id)}" ${selected.has(book.id) ? "checked" : ""} /> <span>${escapeHTML(book.name)}</span></label>`).join("")
    : `<span class="empty-inline">아직 만든 악보집이 없습니다. 아래에 새 이름을 입력하면 함께 만들어집니다.</span>`;
}

function openScoreBooksDialog(source = "room") {
  scoreBookDialogSource = source;
  scoreBookManageMode = false;
  const books = scoreBookDictionary();
  if (!books.some((book) => book.id === activeScoreBookId)) activeScoreBookId = books[0]?.id || "";
  if (els.scoreBookSearch) els.scoreBookSearch.value = "";
  renderScoreBooksDialog();
  els.scoreBooksDialog?.showModal();
}

function renderScoreBooksDialog() {
  if (!els.scoreBookContent || !els.scoreBookTabs) return;
  const books = scoreBookDictionary();
  const canManage = !publicShareMode && scoreBookDialogSource === "room";
  if (els.manageScoreBooks) {
    els.manageScoreBooks.hidden = !canManage;
    els.manageScoreBooks.classList.toggle("active", scoreBookManageMode);
    els.manageScoreBooks.textContent = scoreBookManageMode ? "악보집 보기" : "악보집 관리";
  }
  els.scoreBookTabs.hidden = scoreBookManageMode;
  els.scoreBookSearch.closest("label")?.toggleAttribute("hidden", scoreBookManageMode);
  if (els.scoreBookSort) els.scoreBookSort.hidden = scoreBookManageMode;
  if (scoreBookManageMode && canManage) {
    renderScoreBookManager(books);
    return;
  }
  els.scoreBookTabs.innerHTML = books.map((book) => {
    const count = scoreBookBlocks(book.id).length;
    return `<button class="${book.id === activeScoreBookId ? "active" : ""}" type="button" data-score-book-tab="${escapeHTML(book.id)}">${escapeHTML(book.name)} <span>${count}</span></button>`;
  }).join("");
  if (!books.length) {
    els.scoreBookContent.innerHTML = `<div class="empty">실습 블럭 편집에서 악보집을 만들고 곡을 연결해주세요.</div>`;
    return;
  }
  const query = els.scoreBookSearch?.value || "";
  const blocks = sortedScoreBookBlocks(activeScoreBookId, query);
  els.scoreBookSort?.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.scoreBookSort === scoreBookSort.field;
    button.classList.toggle("active", active);
    button.dataset.direction = active ? scoreBookSort.direction : "";
    button.setAttribute("aria-label", `${button.textContent.trim()} ${active && scoreBookSort.direction === "desc" ? "내림차순" : "오름차순"}`);
  });
  els.scoreBookContent.innerHTML = blocks.length
    ? blocks.map((block) => {
        const practice = normalizePractice(block.practice);
        const canAttach = !publicShareMode && scoreBookDialogSource === "room";
        const isPending = pendingBlockIds.has(block.id);
        return `<article class="score-book-song-row">
          <button class="score-book-song-open" type="button" data-open-score-book-block="${escapeHTML(block.id)}">
            <strong>${escapeHTML(block.title)}</strong>
            <span><b>Key</b>${escapeHTML(practice.key || "-")}</span>
            <span><b>Tempo</b>${practice.tempo ? `${escapeHTML(practice.tempo)} BPM` : "-"}</span>
            <span><b>Genre</b>${escapeHTML(scoreBookGenreLabel(block))}</span>
          </button>
          ${canAttach ? `<button class="secondary-button mini-button" type="button" data-add-score-book-block="${escapeHTML(block.id)}" ${isPending ? "disabled" : ""}>${isPending ? "추가됨" : "이번 일지에 넣기"}</button>` : ""}
        </article>`;
      }).join("")
    : `<div class="empty">${query ? "검색 결과가 없습니다." : "이 악보집에 연결된 실습곡이 없습니다."}</div>`;
}

function renderScoreBookManager(books = scoreBookDictionary()) {
  els.scoreBookContent.innerHTML = `
    <section class="score-book-manager">
      <form class="score-book-create-form" data-create-score-book>
        <label><span>새 악보집</span><input type="text" name="scoreBookName" placeholder="악보집 이름" required /></label>
        <button class="primary-button" type="submit">추가</button>
      </form>
      <div class="score-book-manager-list">
        ${books.length ? books.map((book) => `
          <article class="score-book-manager-row" draggable="true" data-manage-score-book="${escapeHTML(book.id)}">
            <span class="score-book-drag-handle" title="드래그해서 순서 바꾸기" aria-hidden="true">⠿</span>
            <label><span class="sr-only">악보집 이름</span><input type="text" value="${escapeHTML(book.name)}" data-score-book-name="${escapeHTML(book.id)}" /></label>
            <span class="score-book-song-count">${scoreBookBlocks(book.id).length}곡</span>
            <button class="secondary-button mini-button" type="button" data-rename-score-book="${escapeHTML(book.id)}">이름 저장</button>
            <button class="icon-button danger-text" type="button" data-delete-score-book="${escapeHTML(book.id)}" aria-label="${escapeHTML(book.name)} 삭제">×</button>
          </article>
        `).join("") : `<div class="empty">아직 만든 악보집이 없습니다.</div>`}
      </div>
    </section>`;
}

function createScoreBook(name) {
  const trimmed = String(name || "").trim();
  if (!trimmed) return;
  if (scoreBookDictionary().some((book) => normalizeText(book.name) === normalizeText(trimmed))) {
    showToast("같은 이름의 악보집이 이미 있습니다.");
    return;
  }
  const book = normalizeScoreBook({ name: trimmed });
  state.scoreBooks = [...(state.scoreBooks || []), book];
  activeScoreBookId = book.id;
  renderScoreBooksDialog();
  renderScoreBookControls();
  saveStateInBackground({ mode: "overwrite" }, `${book.name} 악보집을 추가했습니다.`);
}

function renameScoreBook(bookId) {
  const input = els.scoreBookContent.querySelector(`[data-score-book-name="${CSS.escape(bookId)}"]`);
  const name = input?.value.trim() || "";
  const book = scoreBookDictionary().find((item) => item.id === bookId);
  if (!book || !name) {
    showToast("악보집 이름을 입력해주세요.");
    return;
  }
  if (scoreBookDictionary().some((item) => item.id !== bookId && normalizeText(item.name) === normalizeText(name))) {
    showToast("같은 이름의 악보집이 이미 있습니다.");
    return;
  }
  state.scoreBooks = scoreBookDictionary().map((item) => item.id === bookId ? { ...item, name, updatedAt: nowIso() } : item);
  renderScoreBooksDialog();
  renderScoreBookControls();
  saveStateInBackground({ mode: "overwrite" }, "악보집 이름을 저장했습니다.");
}

function deleteScoreBook(bookId) {
  const book = scoreBookDictionary().find((item) => item.id === bookId);
  if (!book || !window.confirm(`"${book.name}" 악보집을 삭제할까요? 실습곡 블럭과 악보 파일은 그대로 남습니다.`)) return;
  state.scoreBooks = scoreBookDictionary().filter((item) => item.id !== bookId);
  state.blocks = state.blocks.map((block) => ({
    ...block,
    scoreBookIds: normalizeScoreBookIds(block.scoreBookIds).filter((id) => id !== bookId),
  }));
  if (activeScoreBookId === bookId) activeScoreBookId = state.scoreBooks[0]?.id || "";
  renderScoreBooksDialog();
  renderScoreBookControls();
  saveStateInBackground({ mode: "overwrite" }, "악보집을 삭제했습니다.");
}

function reorderScoreBooks(sourceId, targetId) {
  const books = scoreBookDictionary();
  const sourceIndex = books.findIndex((book) => book.id === sourceId);
  const targetIndex = books.findIndex((book) => book.id === targetId);
  if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return;
  const [moved] = books.splice(sourceIndex, 1);
  books.splice(targetIndex, 0, moved);
  state.scoreBooks = books;
  renderScoreBooksDialog();
  renderScoreBookControls();
  saveStateInBackground({ mode: "overwrite" }, "악보집 순서를 저장했습니다.");
}

function openScoreBookPage(index) {
  const items = scoreBookImageItems(activeScoreBookId, els.scoreBookSearch?.value || "");
  if (!items.length) return;
  imageViewerStack = [];
  openImageViewerItems(items, Math.min(items.length - 1, Math.max(0, Number(index) || 0)), { mode: "score-book" });
}

function openScoreBookBlock(blockId) {
  const block = getBlock(blockId);
  if (!block) return;
  const resources = scoreBookResources(block);
  const images = resources.filter((resource) => resourceType(resource) === "image");
  if (images.length) {
    const allItems = scoreBookImageItems(activeScoreBookId, els.scoreBookSearch?.value || "");
    const index = allItems.findIndex((item) => item.blockId === blockId);
    imageViewerStack = [];
    openImageViewerItems(allItems, Math.max(0, index), { mode: "score-book" });
    return;
  }
  const firstResource = resources[0];
  if (firstResource) window.open(resourceHref(firstResource), "_blank", "noopener,noreferrer");
}

async function persistTheoryPractice(student) {
  if (!student) return;
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  student.theoryPractice.updatedAt = nowIso();
  const snapshot = structuredClone(student.theoryPractice);
  const baseline = theoryPracticeBaselines.get(student.id) || normalizeTheoryPractice();
  const theoryPatch = diffTheoryPractice(baseline, snapshot);
  if (!theoryPatch.length) return;
  const previousQueue = theorySaveQueues.get(student.id) || Promise.resolve();
  const nextQueue = previousQueue.catch(() => {}).then(async () => {
    const response = await fetch(`${SERVER_ROOM_ENDPOINT}?room=${encodeURIComponent(student.id)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ theoryPatch }),
    });
    if (!response.ok) throw new Error(`Room save failed: ${response.status}`);
    theoryPracticeBaselines.set(student.id, snapshot);
    const latest = normalizeTheoryPractice(student.theoryPractice);
    if (diffTheoryPractice(snapshot, latest).length) scheduleTheoryPracticeSave(student, 0);
  });
  theorySaveQueues.set(student.id, nextQueue);
  try {
    await nextQueue;
    showToast(`${student.name}의 이론 노트를 저장했습니다.`);
  } catch (error) {
    console.error(error);
    showToast("이론 노트를 저장하지 못했습니다. 잠시 후 다시 시도합니다.");
    scheduleTheoryPracticeSave(student, 2000);
  }
}

function ensureTheoryPracticeBaseline(student) {
  if (!student || theoryPracticeBaselines.has(student.id)) return;
  theoryPracticeBaselines.set(student.id, structuredClone(normalizeTheoryPractice(student.theoryPractice)));
}

function diffTheoryPractice(previous, next, path = [], result = []) {
  if (path.at(-1) === "updatedAt") return result;
  if (Array.isArray(previous) || Array.isArray(next)) {
    const before = Array.isArray(previous) ? previous : [];
    const after = Array.isArray(next) ? next : [];
    Array.from({ length: Math.max(before.length, after.length) }, (_, index) => {
      diffTheoryPractice(before[index], after[index], [...path, index], result);
    });
    return result;
  }
  if ((previous && typeof previous === "object") || (next && typeof next === "object")) {
    const before = previous && typeof previous === "object" ? previous : {};
    const after = next && typeof next === "object" ? next : {};
    [...new Set([...Object.keys(before), ...Object.keys(after)])].forEach((key) => {
      if (key !== "updatedAt") diffTheoryPractice(before[key], after[key], [...path, key], result);
    });
    return result;
  }
  const before = String(previous ?? "");
  const after = String(next ?? "");
  if (before !== after) result.push({ path, value: after });
  return result;
}

function scheduleTheoryPracticeSave(student, delay = 700) {
  if (!student) return;
  clearTimeout(theorySaveTimers.get(student.id));
  theorySaveTimers.set(student.id, setTimeout(() => {
    theorySaveTimers.delete(student.id);
    persistTheoryPractice(student);
  }, delay));
}

function deleteUsefulSite(siteId) {
  const site = usefulSites().find((item) => item.id === siteId);
  if (!site || !window.confirm(`"${site.name}" 링크를 삭제할까요?`)) return;
  state.usefulSites = usefulSites().filter((item) => item.id !== siteId);
  renderUsefulSitesDialog();
  saveStateInBackground({}, "유용한 사이트를 삭제했습니다.");
}

function moveUsefulSite(siteId, direction) {
  const sites = usefulSites();
  const index = sites.findIndex((site) => site.id === siteId);
  const nextIndex = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || nextIndex < 0 || nextIndex >= sites.length) return;
  const [moved] = sites.splice(index, 1);
  sites.splice(nextIndex, 0, moved);
  state.usefulSites = sites;
  renderUsefulSitesDialog();
  saveStateInBackground({ mode: "overwrite" }, "유용한 사이트 순서를 저장했습니다.");
}

function addUsefulSite(event) {
  event.preventDefault();
  const name = els.newUsefulSiteName.value.trim();
  const url = safeExternalUrl(els.newUsefulSiteUrl.value);
  if (!name || !url) {
    showToast("사이트 이름과 올바른 주소를 입력해주세요.");
    return;
  }
  state.usefulSites = [...usefulSites(), { id: uid("site"), name, url }];
  els.usefulSiteForm.reset();
  renderUsefulSitesDialog();
  saveStateInBackground({}, `${name} 사이트를 추가했습니다.`);
}

function normalizePractice(practice = {}) {
  const rawCategories = Array.isArray(practice.categories) ? practice.categories : [];
  const categories = rawCategories.filter((item) => PRACTICE_CATEGORIES.includes(item));
  const genres = Array.isArray(practice.genres) ? practice.genres.filter((item) => PRACTICE_GENRES.includes(item)) : [];
  if (rawCategories.includes("재즈") && !genres.includes("Jazz")) genres.push("Jazz");
  if (rawCategories.includes("재즈") && !categories.length) categories.push("그외");
  return {
    tempo: practice.tempo || "",
    key: practice.key || "",
    beat: practice.beat || "",
    categories,
    genres,
    rightHand: practice.rightHand || "",
    leftHand: practice.leftHand || "",
    technique: practice.technique || "",
  };
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB is not available."));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(DB_STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function loadIndexedState() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(DB_STORE, "readonly");
    const request = transaction.objectStore(DB_STORE).get(DB_STATE_ID);
    request.onsuccess = () => resolve(request.result?.value || null);
    request.onerror = () => reject(request.error);
  });
}

async function saveIndexedState(value) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(DB_STORE, "readwrite");
    transaction.objectStore(DB_STORE).put({ id: DB_STATE_ID, value });
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

function loadLocalState() {
  const keys = [STORAGE_KEY, ...LEGACY_STORAGE_KEYS];
  const saved = keys.map((key) => localStorage.getItem(key)).find(Boolean);
  if (!saved) return null;

  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
}

async function loadPersistentState() {
  try {
    const response = await fetch(SERVER_STATE_ENDPOINT, {
      cache: "no-store",
      headers: authHeaders(),
    });
    if (response.status === 401) throw new Error("Unauthorized");
    if (response.ok) {
      const serverState = await response.json();
      if (serverState) return migrateState(serverState);
    }
    throw new Error(`Server state unavailable: ${response.status}`);
  } catch (error) {
    console.warn("Server state unavailable, using browser storage.", error);
    if (hasAdminToken() && location.protocol !== "file:") throw error;
  }

  try {
    const indexed = await loadIndexedState();
    if (indexed) return migrateState(indexed);
  } catch (error) {
    console.warn("IndexedDB load failed, falling back to local data.", error);
  }

  const local = loadLocalState();
  return migrateState(local || structuredClone(starterData));
}

async function loadServerInfo() {
  try {
    const response = await fetch(SERVER_INFO_ENDPOINT, { cache: "no-store" });
    if (!response.ok) return;
    const info = await response.json();
    shareOrigin = info.shareOrigin || "";
  } catch (error) {
    console.warn("Server info unavailable.", error);
  }
}

async function saveState(options = {}) {
  const saveMode = options.mode || "merge";
  const stateToSave = options.state || state;
  const body = JSON.stringify(stateToSave);
  const sizeMb = (new Blob([body]).size / 1024 / 1024).toFixed(1);
  try {
    const response = await fetch(SERVER_STATE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Save-Mode": saveMode, ...authHeaders() },
      body,
    });
    if (response.status === 401) {
      showAdminLogin("다시 로그인해주세요.");
      throw new Error("Unauthorized");
    }
    if (response.ok) {
      localStorage.setItem(`${STORAGE_KEY}.savedAt`, new Date().toISOString());
      return;
    }
    throw new Error(`Server save failed: ${response.status}; payload ${sizeMb}MB; ${await response.text()}`);
  } catch (error) {
    console.warn("Server save unavailable.", error);
    if (hasAdminToken() && location.protocol !== "file:") throw error;
  }

  try {
    await saveIndexedState(stateToSave);
    localStorage.setItem(`${STORAGE_KEY}.savedAt`, new Date().toISOString());
  } catch (error) {
    console.warn("IndexedDB save failed, trying local fallback.", error);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  }
}

function saveStateInBackground(options = {}, successMessage = "저장되었습니다.") {
  const removedDuplicates = deduplicatePracticeBlocks(state);
  if (removedDuplicates) {
    options = { ...options, mode: "overwrite" };
    render();
  }
  const snapshot = structuredClone(state);
  saveQueue = saveQueue
    .catch(() => {})
    .then(() => saveState({ ...options, state: snapshot }));
  saveQueue
    .then(() => showToast(successMessage))
    .catch((error) => {
      console.error(error);
      const message = String(error.message || error).replace(/\s+/g, " ").slice(0, 140);
      showToast(`저장 실패: ${message}`);
    });
}

function authHeaders() {
  const token = sessionStorage.getItem(ADMIN_TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function hasAdminToken() {
  return Boolean(sessionStorage.getItem(ADMIN_TOKEN_KEY));
}

function showAdminLogin(message = "") {
  els.appShell.hidden = true;
  els.adminLogin.hidden = false;
  els.loginMessage.textContent = message;
}

function showAppShell() {
  els.adminLogin.hidden = true;
  els.appShell.hidden = false;
}

async function loadPublicRoomState(roomId) {
  const response = await fetch(`${SERVER_ROOM_ENDPOINT}?room=${encodeURIComponent(roomId)}`, { cache: "no-store" });
  if (!response.ok) throw new Error("공유 레슨룸을 찾을 수 없습니다.");
  return migrateState(await response.json());
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;
}

function today() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function nowIso() {
  return new Date().toISOString();
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("ko-KR", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).format(date);
}

function getActiveStudent() {
  return state.students.find((student) => student.id === activeStudentId) || state.students[0];
}

function getBlock(id) {
  return state.blocks.find((block) => block.id === id);
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeResources(block) {
  if (Array.isArray(block.resources)) return block.resources.filter(Boolean);
  return block.resource ? [block.resource] : [];
}

function normalizeScores(block) {
  if (Array.isArray(block?.scores)) return uniqueScoreResources(block.scores.filter(Boolean));
  return uniqueScoreResources(normalizeResources(block || {}).filter((resource) => resourceType(resource) === "image"));
}

function sameResource(left, right) {
  return resourceHref(left) === resourceHref(right) && resourceLabel(left) === resourceLabel(right);
}

function isScoreResource(block, resource) {
  return normalizeScores(block).some((score) => sameResource(score, resource));
}

function resourceLabel(resource) {
  if (typeof resource === "object") return resource.name || "첨부 파일";
  return resource.split("/").pop() || resource;
}

function resourceHref(resource) {
  if (typeof resource === "object") return resource.data || "";
  return resource;
}

function resourceType(resource) {
  const name = resourceLabel(resource).toLowerCase();
  const href = resourceHref(resource).toLowerCase();
  if (href.startsWith("data:image/") || /\.(png|jpe?g|webp|gif)(\?.*)?$/.test(name) || /\.(png|jpe?g|webp|gif)(\?.*)?$/.test(href)) {
    return "image";
  }
  if (href.startsWith("data:application/pdf") || /\.pdf(\?.*)?$/.test(name) || /\.pdf(\?.*)?$/.test(href)) {
    return "pdf";
  }
  return "link";
}

function renderResources(block, mode = "compact") {
  const resources = normalizeResources(block).filter((resource) => !isScoreResource(block, resource));
  if (!resources.length) return "";

  return `
    <div class="resource-list ${mode}">
      ${resources
        .map((resource) => {
          const type = resourceType(resource);
          const href = escapeHTML(resourceHref(resource));
          const label = escapeHTML(resourceLabel(resource));
          const viewerTitle = escapeHTML(block.title || resourceLabel(resource));
          if (type === "image") {
            return `
              <figure class="score-preview">
                <button class="score-image-button" type="button" data-view-image="${href}" data-view-image-title="${viewerTitle}" data-view-image-block-id="${escapeHTML(block.id)}" aria-label="${viewerTitle} 크게 보기">
                  <img src="${href}" alt="${label}" loading="lazy" />
                </button>
                <figcaption>
                  <span>${label}</span>
                  <a class="resource-button image-download" href="${href}" download="${label}">다운로드</a>
                </figcaption>
              </figure>
            `;
          }
          if (type === "pdf") {
            return `<a class="resource-button" href="${href}" target="_blank" rel="noreferrer" download>${label} 열기</a>`;
          }
          return `<a class="resource-button ghost" href="${href}" target="_blank" rel="noreferrer">${label}</a>`;
        })
        .join("")}
    </div>
  `;
}

function renderScoreResources(block, mode = "compact", context = {}) {
  const scores = normalizeScores(block);
  if (!scores.length) return "";

  return `
    <section class="score-resource-panel">
      <div class="field-head">
        <strong>악보</strong>
        <span>${scores.length}장</span>
      </div>
      <div class="resource-list score-list ${mode}">
        ${scores
          .map((score, index) => {
            const href = escapeHTML(resourceHref(score));
            const label = escapeHTML(resourceLabel(score));
            const viewerTitle = escapeHTML(block.title || resourceLabel(score));
            return `
              <figure class="score-preview">
                <button class="score-image-button" type="button" data-view-image="${href}" data-view-image-title="${viewerTitle}" data-view-image-block-id="${escapeHTML(block.id)}" data-view-image-score-index="${index}" ${context.studentId ? `data-view-image-student-id="${escapeHTML(context.studentId)}"` : ""} ${context.lessonId ? `data-view-image-lesson-id="${escapeHTML(context.lessonId)}"` : ""} aria-label="${viewerTitle} 크게 보기">
                  <img src="${href}" alt="${label}" loading="lazy" />
                </button>
                <figcaption>
                  <span>${label}</span>
                  <a class="resource-button image-download" href="${href}" download="${label}">다운로드</a>
                </figcaption>
              </figure>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function blockKindLabel(kind) {
  if (kind === "theory") return "이론";
  if (kind === "blank") return "만들기";
  return "실습";
}

function blockKindClass(kind) {
  if (kind === "theory") return "theory";
  if (kind === "blank") return "blank";
  return "practice";
}

function uniqueLessonBlocks(student) {
  return [...new Set(student.lessons.flatMap((lesson) => lesson.blockIds))].map(getBlock).filter(Boolean);
}

function studentPracticeProgress(student) {
  if (!student.practiceProgress || typeof student.practiceProgress !== "object") student.practiceProgress = {};
  return student.practiceProgress;
}

function masteryLevel(student, blockId) {
  const value = Number(studentPracticeProgress(student)[blockId]);
  if (value >= 2 && value <= 4) return value;
  return 1;
}

function setMasteryLevel(student, blockId, level) {
  const block = getBlock(blockId);
  if (!student || block?.kind !== "practice") return;
  studentPracticeProgress(student)[blockId] = Math.min(4, Math.max(1, Number(level) || 1));
}

function masteryLabel(level) {
  return {
    1: "배웠음",
    2: "칠수있음",
    3: "꽤잘침",
    4: "잘침",
  }[level] || "배웠음";
}

function ensurePracticeProgress(student, blockIds = []) {
  if (!student) return;
  blockIds.forEach((blockId) => {
    const block = getBlock(blockId);
    if (block?.kind === "practice" && !studentPracticeProgress(student)[blockId]) {
      student.practiceProgress[blockId] = 1;
    }
  });
}

function showToast(message, timeout = 2200) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("show"), timeout);
}

function openLearningResourceWindow(items, { title = "학습 자료", kind = "resource" } = {}) {
  const visibleItems = (items || []).filter((item) => item?.src);
  if (!visibleItems.length) return false;
  const resourceWindow = window.open("", `lesson-${kind}-reference`, "popup=yes,width=920,height=760,resizable=yes,scrollbars=yes");
  if (!resourceWindow) {
    showToast("팝업이 차단되었습니다. 이 사이트의 팝업을 허용해주세요.");
    return false;
  }
  resourceWindow.opener = null;
  const cards = visibleItems
    .map(
      (item) => `
        <figure>
          <img src="${escapeHTML(new URL(item.src, location.href).href)}" alt="${escapeHTML(item.title || title)}" />
          <figcaption>${escapeHTML(item.title || title)}</figcaption>
        </figure>
      `,
    )
    .join("");
  resourceWindow.document.open();
  resourceWindow.document.write(`<!doctype html>
    <html lang="ko">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${escapeHTML(title)}</title>
        <style>
          * { box-sizing: border-box; }
          body { margin: 0; padding: 22px; color: #2f241d; background: #f6eee5; font-family: "Gmarket Sans", "Pretendard", sans-serif; }
          header { position: sticky; z-index: 2; top: 0; display: flex; align-items: center; justify-content: space-between; margin: -22px -22px 18px; padding: 15px 22px; border-bottom: 1px solid #d8bfa9; background: rgba(255, 250, 244, .96); }
          h1 { margin: 0; font-size: 20px; }
          main { display: grid; grid-template-columns: repeat(auto-fit, minmax(${kind === "chords" ? "220px" : "min(100%, 560px)"}, 1fr)); gap: 16px; align-items: start; }
          figure { margin: 0; padding: 12px; border: 1px solid #d8bfa9; border-radius: 8px; background: #fffaf4; box-shadow: 0 8px 22px rgba(76, 49, 31, .11); }
          img { display: block; width: 100%; max-height: 70vh; object-fit: contain; background: #fff; }
          figcaption { margin-top: 9px; font-size: 14px; font-weight: 700; text-align: center; }
          button { padding: 7px 12px; border: 1px solid #c9aa91; border-radius: 7px; color: #513521; background: #fffaf4; font: inherit; font-weight: 700; cursor: pointer; }
          @media (max-width: 560px) { body { padding: 12px; } header { margin: -12px -12px 12px; padding: 12px; } main { grid-template-columns: 1fr; } }
        </style>
      </head>
      <body>
        <header><h1>${escapeHTML(title)}</h1><button type="button" onclick="window.close()">닫기</button></header>
        <main>${cards}</main>
      </body>
    </html>`);
  resourceWindow.document.close();
  resourceWindow.focus();
  return true;
}

function collectViewerImages(clickedButton) {
  const activeView = clickedButton.closest(".view.active") || document;
  const buttons = [...activeView.querySelectorAll("[data-view-image]")];
  const items = buttons.map((button) => ({
    src: button.dataset.viewImage,
    title: button.dataset.viewImageTitle || "악보 이미지",
    blockId: button.dataset.viewImageBlockId || "",
    studentId: button.dataset.viewImageStudentId || currentPracticeStudent()?.id || "",
    lessonId: button.dataset.viewImageLessonId || "",
    scoreIndex: Number(button.dataset.viewImageScoreIndex || 0),
    audioLink: getBlock(button.dataset.viewImageBlockId || "")?.audioLink || "",
  }));
  const index = Math.max(0, buttons.indexOf(clickedButton));
  return {
    items: items.length
      ? items
      : [
          {
            src: clickedButton.dataset.viewImage,
            title: clickedButton.dataset.viewImageTitle || "악보 이미지",
            blockId: clickedButton.dataset.viewImageBlockId || "",
            studentId: currentPracticeStudent()?.id || "",
            lessonId: clickedButton.dataset.viewImageLessonId || "",
            scoreIndex: Number(clickedButton.dataset.viewImageScoreIndex || 0),
            audioLink: getBlock(clickedButton.dataset.viewImageBlockId || "")?.audioLink || "",
          },
        ],
    index,
  };
}

function openImageViewer(clickedButton) {
  const gallery = collectViewerImages(clickedButton);
  imageViewerStack = [];
  openImageViewerItems(gallery.items, gallery.index, { mode: "score" });
}

function openImageViewerItems(items, index = 0, options = {}) {
  if (!options.pushCurrent && !options.keepStack) imageViewerStack = [];
  if (options.pushCurrent && els.imageViewerDialog.open) {
    imageViewerStack.push({ ...imageViewer, items: [...imageViewer.items] });
  }
  imageViewer = {
    items,
    index,
    zoom: 1,
    src: "",
    gestureScale: 1,
    mode: options.mode || "score",
    title: options.title || "",
  };
  els.imageViewerDialog.classList.toggle("chord-only", imageViewer.mode === "chord" || imageViewer.mode === "rhythm" || imageViewer.mode === "chord-grid");
  els.imageViewerDialog.classList.toggle("lick-only", imageViewer.mode === "lick");
  els.imageViewerDialog.classList.toggle("score-book-only", imageViewer.mode === "score-book");
  els.imageViewerDialog.classList.toggle("rhythm-only", imageViewer.mode === "rhythm");
  els.imageViewerDialog.classList.toggle("chord-grid-mode", imageViewer.mode === "chord-grid");
  els.imageViewerDialog.showModal();
  updateImageViewer();
}

function closeImageViewer() {
  setImageMarkupActive(false);
  els.imageViewerDialog.close();
  els.imageViewerDialog.classList.remove("chord-only");
  els.imageViewerDialog.classList.remove("rhythm-only");
  els.imageViewerDialog.classList.remove("chord-grid-mode");
  els.imageViewerDialog.classList.remove("lick-only");
  els.imageViewerDialog.classList.remove("score-book-only");
  imageViewerStack = [];
  els.imageViewerImage.src = "";
}

function updateImageViewer() {
  const item = imageViewer.items[imageViewer.index];
  if (!item) return;

  const isChordGrid = imageViewer.mode === "chord-grid";
  syncImageViewerMetronomeTempo();
  if (els.imageViewerBack) {
    const previous = imageViewerStack[imageViewerStack.length - 1];
    els.imageViewerBack.hidden = !imageViewerStack.length;
    els.imageViewerBack.textContent = previous?.mode === "chord-grid" ? "← 코드 목록" : "← 악보로";
  }
  if (els.imageViewerChordGrid) {
    els.imageViewerChordGrid.hidden = !isChordGrid;
    els.imageViewerChordGrid.innerHTML = isChordGrid ? renderImageViewerChordGrid() : "";
  }
  const imageScroll = els.imageViewerImage.closest(".image-viewer-scroll");
  if (imageScroll) imageScroll.hidden = isChordGrid;
  els.imageViewerDialog.classList.toggle("chord-only", imageViewer.mode === "chord" || imageViewer.mode === "rhythm" || isChordGrid);
  els.imageViewerDialog.classList.toggle("lick-only", imageViewer.mode === "lick");
  els.imageViewerDialog.classList.toggle("score-book-only", imageViewer.mode === "score-book");
  els.imageViewerDialog.classList.toggle("rhythm-only", imageViewer.mode === "rhythm");
  els.imageViewerDialog.classList.toggle("chord-grid-mode", isChordGrid);

  if (isChordGrid) {
    els.imageViewerImage.removeAttribute("src");
    els.imageViewerImage.removeAttribute("alt");
    els.imageViewerImage.removeAttribute("style");
    imageViewer.src = "";
    els.imageViewerTitle.textContent = imageViewer.title || "사용 코드";
    renderImageViewerMastery();
    renderImageViewerAudio();
    renderImageViewerResourceButtons();
    els.imageViewerZoomLabel.textContent = "";
    els.imageViewerCounter.textContent = `${imageViewer.items.length}개 코드`;
    els.imageViewerPrev.disabled = true;
    els.imageViewerNext.disabled = true;
    return;
  }

  if (imageViewer.src !== item.src) {
    imageViewer.src = item.src;
    els.imageViewerImage.removeAttribute("style");
    els.imageViewerImage.src = item.src;
  }
  els.imageViewerImage.alt = item.title;
  els.imageViewerTitle.textContent = item.title;
  renderImageViewerMastery();
  renderImageViewerAudio();
  renderImageViewerResourceButtons();
  fitImageViewerToScreen();
  renderImageMarkup();
  els.imageViewerZoomLabel.textContent = `${Math.round(imageViewer.zoom * 100)}%`;
  els.imageViewerCounter.textContent = `${imageViewer.index + 1} / ${imageViewer.items.length}`;
  els.imageViewerPrev.disabled = imageViewer.items.length < 2;
  els.imageViewerNext.disabled = imageViewer.items.length < 2;
}

function practiceTempoForBlock(block) {
  const rawTempo = String(block?.practice?.tempo ?? "").trim();
  const tempo = Number(rawTempo);
  if (!block || block.kind !== "practice" || !rawTempo || !Number.isFinite(tempo) || tempo <= 0) return 60;
  return Math.min(220, Math.max(40, tempo));
}

function syncImageViewerMetronomeTempo() {
  if (!["score", "score-book"].includes(imageViewer.mode)) return;
  const block = currentImageViewerBlock();
  const nextTempo = practiceTempoForBlock(block);
  if (metronome.tempo === nextTempo) return;
  metronome.tempo = nextTempo;
  metronome.beat = 0;
  metronome.bar = metronome.advanced ? -1 : 0;
  metronome.visibleBeat = 0;
  if (metronome.isPlaying) restartMetronome();
  renderMetronome();
}

function renderImageViewerChordGrid() {
  return imageViewer.items
    .map(
      (item, index) => `
        <article class="image-viewer-chord-card" draggable="true" data-viewer-chord-index="${index}" data-viewer-chord-file="${escapeHTML(item.chordFile || "")}">
          <button class="image-viewer-chord-open" type="button" data-open-viewer-chord="${index}">
            <strong>${escapeHTML(item.chordName || item.title || "코드")}</strong>
            <img src="${item.src}" alt="${escapeHTML(item.title || "코드표")}" loading="lazy" />
          </button>
          ${String(item.chordFile || "").startsWith("custom:") && !publicShareMode ? `<div class="image-viewer-chord-actions">
            <button type="button" data-edit-viewer-chord="${escapeHTML(item.chordFile)}">수정</button>
            <button class="danger" type="button" data-delete-viewer-chord="${escapeHTML(item.chordFile)}">삭제</button>
          </div>` : ""}
        </article>
      `,
    )
    .join("");
}

function restorePreviousImageViewer() {
  const previous = imageViewerStack.pop();
  if (!previous) return;
  imageViewer = { ...previous, items: [...previous.items], src: "" };
  updateImageViewer();
}

function captureImageViewerContext() {
  if (!els.imageViewerDialog?.open) return null;
  return {
    viewer: { ...imageViewer, items: imageViewer.items.map((item) => ({ ...item })) },
    stack: imageViewerStack.map((entry) => ({ ...entry, items: entry.items.map((item) => ({ ...item })) })),
  };
}

function restoreCapturedImageViewer(context) {
  if (!context || !els.imageViewerDialog?.open) return;
  imageViewerStack = context.stack.map((entry) => ({ ...entry, items: entry.items.map((item) => ({ ...item })) }));
  imageViewer = {
    ...context.viewer,
    items: context.viewer.items.map((item) => ({ ...item })),
    src: "",
  };
  updateImageViewer();
  if (imageViewer.mode === "chord-grid") refreshImageViewerChordGrid();
}

function currentImageViewerBlock() {
  const item = imageViewer.items[imageViewer.index];
  return item?.blockId ? getBlock(item.blockId) : null;
}

function renderImageViewerAudio() {
  if (!els.imageViewerAudio) return;
  const item = imageViewer.items[imageViewer.index];
  const audioLink = item?.audioLink || currentImageViewerBlock()?.audioLink || "";
  if (imageViewer.mode !== "score" || !audioLink) {
    els.imageViewerAudio.hidden = true;
    els.imageViewerAudio.removeAttribute("href");
    return;
  }
  els.imageViewerAudio.hidden = false;
  els.imageViewerAudio.href = audioLink;
}

function renderImageViewerResourceButtons() {
  const sourceBlock = currentImageViewerBlock();
  const item = imageViewer.items[imageViewer.index];
  const block = lessonResourceBlock(sourceBlock, item?.studentId, item?.lessonId);
  const hasScoreContext = imageViewer.mode === "score" && Boolean(block);
  const hasChords = hasScoreContext && normalizeChordNames(block.chords || []).some((name) => getChordByName(name));
  const hasRhythm = hasScoreContext && rhythmViewerItems(block).length > 0;
  if (els.imageViewerChords) els.imageViewerChords.hidden = !hasChords;
  if (els.imageViewerRhythm) els.imageViewerRhythm.hidden = !hasRhythm;
  if (els.imageViewerChordBuilder) els.imageViewerChordBuilder.hidden = publicShareMode || imageViewer.mode !== "score";
  const markupContext = imageViewerMarkupContext();
  if (els.imageViewerMarkup) els.imageViewerMarkup.hidden = publicShareMode || !markupContext;
  if (!markupContext && imageMarkup.active) setImageMarkupActive(false);
}

function imageViewerMarkupContext() {
  const item = imageViewer.items[imageViewer.index];
  if (!item || imageViewer.mode !== "score" || !item.studentId || !item.lessonId || !item.blockId) return null;
  const student = state.students.find((entry) => entry.id === item.studentId);
  const lesson = student?.lessons.find((entry) => entry.id === item.lessonId);
  if (!student || !lesson) return null;
  const scoreIndex = Number.isInteger(Number(item.scoreIndex)) ? Number(item.scoreIndex) : 0;
  return { item, student, lesson, blockId: item.blockId, scoreIndex };
}

function currentScoreMarkup(create = false) {
  const context = imageViewerMarkupContext();
  if (!context) return null;
  const lesson = context.lesson;
  if (!lesson.scoreMarkups || typeof lesson.scoreMarkups !== "object") {
    if (!create) return { actions: [] };
    lesson.scoreMarkups = {};
  }
  if (!lesson.scoreMarkups[context.blockId]) {
    if (!create) return { actions: [] };
    lesson.scoreMarkups[context.blockId] = {};
  }
  const key = String(context.scoreIndex);
  if (!lesson.scoreMarkups[context.blockId][key]) {
    if (!create) return { actions: [] };
    lesson.scoreMarkups[context.blockId][key] = { actions: [] };
  }
  const markup = lesson.scoreMarkups[context.blockId][key];
  if (!Array.isArray(markup.actions)) markup.actions = [];
  return markup;
}

function imageMarkupContextKey() {
  const context = imageViewerMarkupContext();
  return context ? `${context.student.id}:${context.lesson.id}:${context.blockId}:${context.scoreIndex}` : "";
}

function imageMarkupActionsSnapshot() {
  return structuredClone(ensureImageMarkupActions(currentScoreMarkup(false) || { actions: [] }).actions);
}

function resetImageMarkupHistory() {
  imageMarkup.historyKey = imageMarkupContextKey();
  imageMarkup.historyPast = [imageMarkupActionsSnapshot()];
  imageMarkup.historyFuture = [];
}

function commitImageMarkupHistory() {
  const key = imageMarkupContextKey();
  if (imageMarkup.historyKey !== key || !imageMarkup.historyPast.length) resetImageMarkupHistory();
  const snapshot = imageMarkupActionsSnapshot();
  const previous = imageMarkup.historyPast[imageMarkup.historyPast.length - 1] || [];
  if (JSON.stringify(previous) === JSON.stringify(snapshot)) return;
  imageMarkup.historyPast.push(snapshot);
  if (imageMarkup.historyPast.length > 80) imageMarkup.historyPast.shift();
  imageMarkup.historyFuture = [];
}

function restoreImageMarkupHistory(actions, message) {
  const markup = currentScoreMarkup(true);
  markup.actions = structuredClone(actions || []);
  imageMarkup.selectedId = "";
  imageMarkup.pendingDrawingId = "";
  imageMarkup.drawing = null;
  imageMarkup.interaction = null;
  renderImageMarkup();
  saveImageMarkup(message, { trackHistory: false });
}

function undoImageMarkup() {
  if (imageMarkup.historyKey !== imageMarkupContextKey() || !imageMarkup.historyPast.length) resetImageMarkupHistory();
  if (imageMarkup.historyPast.length < 2) return;
  const current = imageMarkup.historyPast.pop();
  imageMarkup.historyFuture.push(current);
  restoreImageMarkupHistory(imageMarkup.historyPast[imageMarkup.historyPast.length - 1], "필기를 되돌렸습니다.");
}

function redoImageMarkup() {
  if (imageMarkup.historyKey !== imageMarkupContextKey() || !imageMarkup.historyPast.length) resetImageMarkupHistory();
  const next = imageMarkup.historyFuture.pop();
  if (!next) return;
  imageMarkup.historyPast.push(structuredClone(next));
  restoreImageMarkupHistory(next, "필기를 다시 실행했습니다.");
}

function alignImageMarkupStampRows() {
  const markup = ensureImageMarkupActions(currentScoreMarkup(true));
  const stamps = markup.actions.filter((action) => action.type === "stamp");
  if (stamps.length < 2) return;
  const tolerance = 4.5;
  const rows = [];
  [...stamps].sort((a, b) => Number(a.y) - Number(b.y)).forEach((stamp) => {
    let row = rows.find((item) => Math.abs(item.center - Number(stamp.y)) <= tolerance);
    if (!row) {
      row = { center: Number(stamp.y), stamps: [] };
      rows.push(row);
    }
    row.stamps.push(stamp);
    row.center = row.stamps.reduce((sum, item) => sum + Number(item.y), 0) / row.stamps.length;
  });
  let changed = 0;
  rows.forEach((row) => {
    if (row.stamps.length < 2) return;
    const reference = [...row.stamps].sort((a, b) => Number(a.x) - Number(b.x))[0];
    row.stamps.forEach((stamp) => {
      if (Number(stamp.y) !== Number(reference.y)) changed += 1;
      stamp.y = Number(reference.y);
      stamp.updatedAt = nowIso();
    });
  });
  if (!changed) {
    showToast("정렬할 도장 높이 차이가 없습니다.");
    return;
  }
  renderImageMarkup();
  saveImageMarkup("도장 행을 정렬했습니다.");
}

function lessonBlockAssets(studentId, lessonId, blockId, create = false) {
  const student = state.students.find((entry) => entry.id === studentId);
  const lesson = student?.lessons.find((entry) => entry.id === lessonId);
  if (!student || !lesson || !blockId) return null;
  if (!lesson.blockAssets || typeof lesson.blockAssets !== "object") {
    if (!create) return null;
    lesson.blockAssets = {};
  }
  if (!lesson.blockAssets[blockId]) {
    if (!create) return null;
    lesson.blockAssets[blockId] = { chords: [], chordOrder: [], rhythms: [] };
  }
  const assets = lesson.blockAssets[blockId];
  assets.chords = normalizeChordNames(assets.chords || []);
  assets.chordOrder = normalizeChordNames(assets.chordOrder || []);
  assets.rhythms = normalizeRhythmIds(assets.rhythms || []);
  return { student, lesson, assets };
}

function lessonResourceBlock(block, studentId = "", lessonId = "") {
  if (!block) return null;
  const local = lessonBlockAssets(studentId, lessonId, block.id, false)?.assets;
  if (!local) return block;
  const chords = normalizeChordNames([...(block.chords || []), ...local.chords]);
  const orderedChords = normalizeChordNames(local.chordOrder || []).filter((name) => chords.includes(name));
  return {
    ...block,
    chords: [...orderedChords, ...chords.filter((name) => !orderedChords.includes(name))],
    rhythms: normalizeRhythmIds([...(block.rhythms || []), ...local.rhythms]),
  };
}

function currentImageViewerResourceBlock() {
  const item = imageViewer.items[imageViewer.index];
  return lessonResourceBlock(currentImageViewerBlock(), item?.studentId || "", item?.lessonId || "");
}

function setImageMarkupActive(active) {
  if (!active && imageMarkup.pendingDrawingId) finalizePendingImageMarkupDrawing();
  imageMarkup.active = Boolean(active && imageViewerMarkupContext() && !publicShareMode);
  imageMarkup.drawing = null;
  imageMarkup.pendingDrawingId = "";
  imageMarkup.interaction = null;
  imageMarkup.selectedId = "";
  if (imageMarkup.active) {
    setImageMarkupTool("select");
    resetImageMarkupHistory();
  }
  if (els.imageMarkupToolbar) els.imageMarkupToolbar.hidden = !imageMarkup.active;
  if (els.imageViewerMarkup) els.imageViewerMarkup.classList.toggle("active", imageMarkup.active);
  if (els.imageMarkupCanvas) els.imageMarkupCanvas.classList.toggle("editing", imageMarkup.active);
  renderImageMarkup();
}

function setImageMarkupTool(tool) {
  imageMarkup.tool = ["select", "text", "stamp"].includes(tool) ? tool : "pen";
  if (imageMarkup.tool !== "stamp") imageMarkup.stampPreview = null;
  els.imageMarkupSelect?.classList.toggle("active", imageMarkup.tool === "select");
  els.imageMarkupPen?.classList.toggle("active", imageMarkup.tool === "pen");
  els.imageMarkupText?.classList.toggle("active", imageMarkup.tool === "text");
  els.imageMarkupStampMajor?.classList.toggle("active", imageMarkup.tool === "stamp" && imageMarkup.stampKind === "major");
  els.imageMarkupStampMinor?.classList.toggle("active", imageMarkup.tool === "stamp" && imageMarkup.stampKind === "minor");
  els.imageMarkupStampDominant?.classList.toggle("active", imageMarkup.tool === "stamp" && imageMarkup.stampKind === "dominant");
  els.imageMarkupStampTwoFive?.classList.toggle("active", imageMarkup.tool === "stamp" && imageMarkup.stampKind === "twofive");
  els.imageMarkupStampMotion?.classList.toggle("active", imageMarkup.tool === "stamp" && imageMarkup.stampKind === "motion");
  els.imageMarkupChordStamps?.classList.toggle("active", imageMarkup.tool === "stamp" && imageMarkup.stampKind === "chord");
  els.imageMarkupCanvas?.classList.toggle("text-tool", imageMarkup.tool === "text");
  els.imageMarkupCanvas?.classList.toggle("stamp-tool", imageMarkup.tool === "stamp");
  els.imageMarkupCanvas?.classList.toggle("select-tool", imageMarkup.tool === "select");
  renderImageMarkupStampStatus();
}

const ROMAN_DEGREES = ["I", "II", "III", "IV", "V", "VI", "VII"];

function imageMarkupStampLabel(action = imageMarkup) {
  const degree = Math.max(1, Math.min(7, Number(action.degree ?? action.stampDegree) || 1));
  const kind = action.kind || action.stampKind || "major";
  if (kind === "chord") return imageMarkupChordForStamp(action)?.name || "코드";
  if (kind === "twofive") return "II–V";
  if (kind === "motion") return "V→I";
  const accidental = Math.max(-1, Math.min(1, Number(action.accidental ?? action.stampAccidental) || 0));
  const prefix = accidental < 0 ? "♭" : accidental > 0 ? "♯" : "";
  const roman = ROMAN_DEGREES[degree - 1];
  if (kind === "minor") return `${prefix}${roman.toLowerCase()}m`;
  if (kind === "dominant") return `${prefix}${roman}7`;
  return `${prefix}${roman}`;
}

function imageMarkupStampContent(action = imageMarkup) {
  const kind = action.kind || action.stampKind || "major";
  if (kind === "chord") {
    const chord = imageMarkupChordForStamp(action);
    return chord ? `<img src="${escapeHTML(chord.src)}" alt="${escapeHTML(chord.name)} 코드 도장" />` : `<span class="missing-chord-stamp">?</span>`;
  }
  if (kind === "twofive") return `<span class="analysis-relationship analysis-twofive" aria-label="2-5 관계"></span>`;
  if (kind === "motion") return `<span class="analysis-relationship analysis-motion" aria-label="5-1 도미넌트 모션"></span>`;
  return escapeHTML(imageMarkupStampLabel(action));
}

function renderImageMarkupStampStatus() {
  if (!els.imageMarkupStampStatus) return;
  const stampActive = imageMarkup.tool === "stamp";
  els.imageMarkupStampStatus.hidden = !stampActive;
  els.imageMarkupStampStatus.textContent = imageMarkupStampLabel();
  if (els.imageMarkupStampSizeWrap) els.imageMarkupStampSizeWrap.hidden = !stampActive;
  if (els.imageMarkupStampSize) els.imageMarkupStampSize.value = String(Math.round(imageMarkup.stampSize * 100));
  if (els.imageMarkupStampSizeLabel) els.imageMarkupStampSizeLabel.value = `${Math.round(imageMarkup.stampSize * 100)}%`;
}

function imageMarkupChordStampOptions() {
  const block = currentImageViewerResourceBlock();
  if (!block) return [];
  return normalizeChordNames(block.chords || [])
    .filter((name) => String(name).startsWith("custom:"))
    .map(getChordByName)
    .filter(Boolean);
}

function imageMarkupChordForStamp(action = imageMarkup) {
  if (action.chordSnapshot) return customChordEntry(action.chordSnapshot);
  const fileName = action.chordFile || action.stampChordFile || "";
  return fileName ? getChordByName(fileName) : null;
}

function renderImageMarkupChordStampList() {
  if (!els.imageMarkupChordStampList) return;
  const chords = imageMarkupChordStampOptions();
  const signature = chords.map((chord) => `${chord.fileName}:${chord.updatedAt || ""}`).join("|");
  if (els.imageMarkupChordStampList.dataset.signature === signature) return;
  els.imageMarkupChordStampList.dataset.signature = signature;
  els.imageMarkupChordStampList.innerHTML = chords.length
    ? chords.map((chord) => `<button class="${imageMarkup.stampKind === "chord" && imageMarkup.stampChordFile === chord.fileName ? "active" : ""}" type="button" data-markup-chord-stamp="${escapeHTML(chord.fileName)}" title="${escapeHTML(chord.name)} 코드 도장 선택">${escapeHTML(chord.name)}</button>`).join("")
    : `<span>이 실습 블럭에 그려둔 코드가 없습니다.</span>`;
}

function setImageMarkupStamp(kind, chordFile = "") {
  imageMarkup.stampKind = ["minor", "dominant", "twofive", "motion", "chord"].includes(kind) ? kind : "major";
  imageMarkup.stampChordFile = imageMarkup.stampKind === "chord" ? chordFile : "";
  if (els.imageMarkupChordStampList) els.imageMarkupChordStampList.dataset.signature = "";
  setImageMarkupTool("stamp");
}

function ensureImageMarkupActions(markup) {
  (markup?.actions || []).forEach((action) => {
    if (!action.id) action.id = uid("mark");
    if (action.type === "text") {
      if (!Number.isFinite(Number(action.scale))) action.scale = 1;
      if (!Number.isFinite(Number(action.width))) action.width = 10;
      if (!Number.isFinite(Number(action.height))) action.height = 4;
    }
    if (action.type === "stamp") {
      action.kind = ["minor", "dominant", "twofive", "motion", "chord"].includes(action.kind) ? action.kind : "major";
      action.degree = Math.max(1, Math.min(7, Number(action.degree) || 1));
      action.accidental = Math.max(-1, Math.min(1, Number(action.accidental) || 0));
      action.size = Math.max(0.4, Math.min(2.5, Number(action.size) || 1));
    }
    if (action.type === "drawing" && !Array.isArray(action.paths)) action.paths = [];
  });
  return markup;
}

function selectedImageMarkupAction() {
  const markup = ensureImageMarkupActions(currentScoreMarkup(false));
  return markup?.actions.find((action) => action.id === imageMarkup.selectedId) || null;
}

function deleteSelectedImageMarkup() {
  if (!imageMarkup.selectedId) return false;
  const markup = currentScoreMarkup(true);
  const nextActions = markup.actions.filter((action) => action.id !== imageMarkup.selectedId);
  if (nextActions.length === markup.actions.length) return false;
  markup.actions = nextActions;
  imageMarkup.selectedId = "";
  renderImageMarkup();
  saveImageMarkup("선택한 필기를 삭제했습니다.");
  return true;
}

function strokeBounds(action) {
  const points = action.type === "drawing" ? (action.paths || []).flat() : (action.points || []);
  const xs = points.map((point) => Number(point.x));
  const ys = points.map((point) => Number(point.y));
  if (!points.length) return { left: 0, top: 0, width: 20, height: 20 };
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  return {
    left,
    top,
    width: Math.max(20, Math.max(...xs) - left),
    height: Math.max(20, Math.max(...ys) - top),
  };
}

function finalizePendingImageMarkupDrawing() {
  if (!imageMarkup.pendingDrawingId) return false;
  const markup = currentScoreMarkup(true);
  const drawing = markup.actions.find((action) => action.id === imageMarkup.pendingDrawingId);
  imageMarkup.drawing = null;
  imageMarkup.pendingDrawingId = "";
  if (!drawing) return false;
  drawing.paths = (drawing.paths || []).filter((path) => Array.isArray(path) && path.length > 1);
  if (!drawing.paths.length) {
    markup.actions = markup.actions.filter((action) => action.id !== drawing.id);
    return false;
  }
  imageMarkup.selectedId = drawing.id;
  saveImageMarkup("펜 필기를 저장했습니다.");
  return true;
}

function renderImageMarkup() {
  if (!els.imageMarkupLayer || !els.imageMarkupTextLayer) return;
  const canvasWidth = els.imageMarkupCanvas?.clientWidth || 0;
  if (canvasWidth) els.imageMarkupCanvas.style.setProperty("--markup-base-font-size", `${Math.max(10, canvasWidth * 0.025)}px`);
  const markup = ensureImageMarkupActions(currentScoreMarkup(false) || { actions: [] });
  const strokes = markup.actions.filter((action) => (action.type === "stroke" && Array.isArray(action.points)) || (action.type === "drawing" && Array.isArray(action.paths)));
  const texts = markup.actions.filter((action) => action.type === "text" && action.text);
  const stamps = markup.actions.filter((action) => action.type === "stamp");
  els.imageMarkupLayer.innerHTML = strokes
    .map((stroke) => {
      const paths = stroke.type === "drawing" ? stroke.paths : [stroke.points];
      const id = escapeHTML(stroke.id);
      const selected = imageMarkup.active && stroke.id === imageMarkup.selectedId;
      const bounds = selected ? strokeBounds(stroke) : null;
      return `<g data-markup-action-id="${id}" class="image-markup-stroke${selected ? " selected" : ""}">
        ${paths.map((path) => {
          const points = path.map((point) => `${Number(point.x).toFixed(1)},${Number(point.y).toFixed(1)}`).join(" ");
          return `<polyline class="image-markup-stroke-hit" points="${points}" fill="none" stroke="transparent" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></polyline><polyline points="${points}" fill="none" stroke="#d82f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></polyline>`;
        }).join("")}
        ${selected ? `<rect class="image-markup-selection-box" x="${bounds.left}" y="${bounds.top}" width="${bounds.width}" height="${bounds.height}"></rect><circle class="image-markup-resize-handle" data-markup-resize-id="${id}" cx="${bounds.left + bounds.width}" cy="${bounds.top + bounds.height}" r="10"></circle>` : ""}
      </g>`;
    })
    .join("");
  els.imageMarkupTextLayer.innerHTML = texts
    .map((action) => {
      const selected = imageMarkup.active && action.id === imageMarkup.selectedId;
      const width = Math.max(2, Math.min(98 - Number(action.x || 0), Number(action.width) || 10));
      const height = Math.max(2, Math.min(98 - Number(action.y || 0), Number(action.height) || 4));
      return `<div class="image-markup-text${selected ? " selected" : ""}" data-markup-action-id="${escapeHTML(action.id)}" data-markup-text-id="${escapeHTML(action.id)}" title="클릭하여 글씨 수정" style="left:${Math.max(0, Math.min(100, action.x))}%;top:${Math.max(0, Math.min(100, action.y))}%;width:${width}%;height:${height}%;--markup-scale:${Math.max(0.5, Math.min(3, Number(action.scale) || 1))}">${escapeHTML(action.text)}${selected ? `<button class="image-markup-text-resize" data-markup-resize-id="${escapeHTML(action.id)}" type="button" title="크기 조절"></button>` : ""}</div>`;
    })
    .join("") + stamps.map((action) => {
      const selected = imageMarkup.active && action.id === imageMarkup.selectedId;
      return `<div class="image-markup-stamp stamp-${escapeHTML(action.kind || "major")}${selected ? " selected" : ""}" data-markup-action-id="${escapeHTML(action.id)}" data-markup-stamp-id="${escapeHTML(action.id)}" title="${escapeHTML(imageMarkupStampLabel(action))} 도장" style="left:${Math.max(0, Math.min(96, Number(action.x) || 0))}%;top:${Math.max(0, Math.min(96, Number(action.y) || 0))}%;--stamp-scale:${Math.max(0.4, Math.min(2.5, Number(action.size) || 1))}">${imageMarkupStampContent(action)}${selected ? `<button class="image-markup-stamp-resize" data-markup-resize-id="${escapeHTML(action.id)}" type="button" title="도장 크기 조절"></button>` : ""}</div>`;
    }).join("") + (imageMarkup.active && imageMarkup.tool === "stamp" && imageMarkup.stampPreview
      ? `<div class="image-markup-stamp stamp-${escapeHTML(imageMarkup.stampKind)} preview" aria-hidden="true" style="left:${imageMarkup.stampPreview.x}%;top:${imageMarkup.stampPreview.y}%;--stamp-scale:${imageMarkup.stampSize}">${imageMarkupStampContent()}</div>`
      : "");
  els.imageMarkupCanvas?.classList.toggle("has-markup", markup.actions.length > 0);
  if (els.imageMarkupDelete) els.imageMarkupDelete.disabled = !selectedImageMarkupAction();
  if (els.imageMarkupUndo) els.imageMarkupUndo.disabled = imageMarkup.historyPast.length < 2;
  if (els.imageMarkupRedo) els.imageMarkupRedo.disabled = !imageMarkup.historyFuture.length;
  if (els.imageMarkupAlignStamps) els.imageMarkupAlignStamps.disabled = stamps.length < 2;
  if (els.imageMarkupToolbar) els.imageMarkupToolbar.hidden = !imageMarkup.active;
  renderImageMarkupChordStampList();
}

function markupPoint(event) {
  const rect = els.imageMarkupCanvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1000, ((event.clientX - rect.left) / rect.width) * 1000)),
    y: Math.max(0, Math.min(1000, ((event.clientY - rect.top) / rect.height) * 1000)),
  };
}

function saveImageMarkup(message = "필기를 저장했습니다.", { trackHistory = true } = {}) {
  const context = imageViewerMarkupContext();
  if (!context) return;
  if (trackHistory) {
    commitImageMarkupHistory();
    if (imageMarkup.active) renderImageMarkup();
  }
  const markup = currentScoreMarkup(true);
  markup.updatedAt = nowIso();
  markup.revision = Math.max(0, Number(markup.revision) || 0) + 1;
  context.lesson.updatedAt = nowIso();
  saveStateInBackground({ mode: "overwrite" }, message);
}

function openImageMarkupTextEditor(action, position = null) {
  if (!action && !position) return;
  const actionId = action?.id || "";
  const wasEditing = Boolean(actionId);
  const originalAction = actionId ? structuredClone(action) : null;
  const rect = els.imageMarkupCanvas.getBoundingClientRect();
  const x = action ? Number(action.x) : position.x;
  const y = action ? Number(action.y) : position.y;
  const editor = document.createElement("textarea");
  editor.className = "image-markup-text-editor";
  editor.placeholder = "메모 입력";
  editor.autocomplete = "off";
  editor.setAttribute("autocorrect", "off");
  editor.setAttribute("autocapitalize", "off");
  editor.spellcheck = false;
  editor.style.left = `${x}%`;
  editor.style.top = `${y}%`;
  if (actionId) {
    editor.value = action.text || "";
    editor.style.fontSize = `calc(var(--markup-base-font-size, 15px) * ${Math.max(0.5, Math.min(3, Number(action.scale) || 1))})`;
  }
  els.imageMarkupTextLayer.append(editor);
  const fitEditorToText = () => {
    const maxWidth = Math.max(120, rect.width - (x / 100) * rect.width - 12);
    const measure = document.createElement("span");
    measure.className = "image-markup-text-measure";
    measure.style.fontSize = getComputedStyle(editor).fontSize;
    measure.textContent = editor.value || editor.placeholder;
    els.imageMarkupTextLayer.append(measure);
    const naturalWidth = measure.getBoundingClientRect().width + 14;
    measure.remove();
    editor.style.width = `${Math.min(maxWidth, Math.max(36, naturalWidth))}px`;
    editor.style.height = "1px";
    editor.style.height = `${Math.max(28, editor.scrollHeight + 3)}px`;
  };
  const syncEditorDraft = () => {
    fitEditorToText();
    if (!actionId) return;
    const currentAction = currentScoreMarkup(true).actions.find((entry) => entry.id === actionId);
    if (!currentAction) return;
    Object.assign(currentAction, {
      text: editor.value,
      width: Math.max(2, Math.min(98 - x, (editor.offsetWidth / rect.width) * 100)),
      height: Math.max(2, Math.min(98 - y, (editor.offsetHeight / rect.height) * 100)),
      updatedAt: nowIso(),
    });
  };
  syncEditorDraft();
  editor.addEventListener("input", syncEditorDraft);
  editor.focus();
  editor.setSelectionRange(editor.value.length, editor.value.length);
  let finished = false;
  const finish = (cancelled = false) => {
    if (finished) return;
    finished = true;
    if (cancelled) {
      if (actionId && originalAction) {
        const currentAction = currentScoreMarkup(true).actions.find((entry) => entry.id === actionId);
        if (currentAction) Object.assign(currentAction, originalAction);
      }
      editor.remove();
      renderImageMarkup();
      return;
    }
    const text = editor.value.trim();
    const width = Math.max(6, Math.min(96 - x, (editor.offsetWidth / rect.width) * 100));
    const height = Math.max(3, Math.min(96 - y, (editor.offsetHeight / rect.height) * 100));
    editor.remove();
    const markup = currentScoreMarkup(true);
    const currentAction = actionId ? markup.actions.find((entry) => entry.id === actionId) : null;
    if (actionId) {
      if (!text) markup.actions = markup.actions.filter((entry) => entry.id !== actionId);
      else if (currentAction) Object.assign(currentAction, { text, width, height, updatedAt: nowIso() });
    } else if (text) {
      action = { type: "text", id: uid("mark"), x, y, text, scale: 1, width, height, updatedAt: nowIso() };
      markup.actions.push(action);
    }
    imageMarkup.selectedId = text ? (actionId || action?.id || "") : "";
    setImageMarkupTool("select");
    renderImageMarkup();
    saveImageMarkup(wasEditing ? "텍스트 필기를 수정했습니다." : "텍스트 필기를 저장했습니다.");
  };
  editor.addEventListener("blur", () => finish(false), { once: true });
  editor.addEventListener("keydown", (keyEvent) => {
    if (keyEvent.key === "=" && !keyEvent.metaKey && !keyEvent.ctrlKey && !keyEvent.altKey) {
      keyEvent.preventDefault();
      editor.setRangeText("=", editor.selectionStart, editor.selectionEnd, "end");
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    if ((keyEvent.metaKey || keyEvent.ctrlKey) && keyEvent.key === "Enter") editor.blur();
    if (keyEvent.key === "Escape") {
      keyEvent.preventDefault();
      finish(true);
    }
  });
}

function addImageMarkupText(event) {
  const rect = els.imageMarkupCanvas.getBoundingClientRect();
  openImageMarkupTextEditor(null, {
    x: Math.max(0, Math.min(94, ((event.clientX - rect.left) / rect.width) * 100)),
    y: Math.max(0, Math.min(94, ((event.clientY - rect.top) / rect.height) * 100)),
  });
}

function openImageViewerChords() {
  const sourceBlock = currentImageViewerBlock();
  const item = imageViewer.items[imageViewer.index];
  const block = lessonResourceBlock(sourceBlock, item?.studentId, item?.lessonId);
  if (!block) return;
  const items = normalizeChordNames(block.chords || [])
    .map(getChordByName)
    .filter(Boolean)
    .map((chord) => ({
      src: chord.src,
      title: `${chord.name} 코드`,
      chordName: chord.name,
      chordFile: chord.fileName,
      blockId: item?.blockId || "",
      studentId: item?.studentId || "",
      lessonId: item?.lessonId || "",
    }));
  if (!items.length) return;
  openImageViewerItems(items, 0, { mode: "chord-grid", title: `${block.title} · 사용 코드`, pushCurrent: true });
}

function refreshImageViewerChordGrid() {
  if (imageViewer.mode !== "chord-grid") return;
  const context = imageViewer.items[0] || {};
  const block = lessonResourceBlock(getBlock(context.blockId || ""), context.studentId || "", context.lessonId || "");
  if (!block) return;
  imageViewer.items = normalizeChordNames(block.chords || [])
    .map(getChordByName)
    .filter(Boolean)
    .map((chord) => ({
      src: chord.src,
      title: `${chord.name} 코드`,
      chordName: chord.name,
      chordFile: chord.fileName,
      blockId: context.blockId || "",
      studentId: context.studentId || "",
      lessonId: context.lessonId || "",
    }));
  if (!imageViewer.items.length) {
    restorePreviousImageViewer();
    return;
  }
  imageViewer.index = Math.min(imageViewer.index, Math.max(0, imageViewer.items.length - 1));
  updateImageViewer();
}

function reorderImageViewerChords(fromIndex, toIndex) {
  if (imageViewer.mode !== "chord-grid" || fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return;
  const items = [...imageViewer.items];
  if (!items[fromIndex] || !items[toIndex]) return;
  const [moved] = items.splice(fromIndex, 1);
  items.splice(toIndex, 0, moved);
  imageViewer.items = items;
  const context = items[0] || {};
  const local = lessonBlockAssets(context.studentId || "", context.lessonId || "", context.blockId || "", true);
  if (!local) return;
  local.assets.chordOrder = items.map((entry) => entry.chordFile).filter(Boolean);
  local.lesson.updatedAt = nowIso();
  updateImageViewer();
  saveStateInBackground({ mode: "overwrite" }, "코드 순서를 저장했습니다.");
}

function rhythmViewerItems(block) {
  if (!block) return [];
  const rhythmPattern = /리듬|rhythm|beat|스트로크|strum|패턴|pattern/i;
  const attachedRhythms = normalizeRhythmIds(block.rhythms || [])
    .map(getRhythmById)
    .filter(Boolean)
    .map((rhythm) => ({
      rhythm,
      href: rhythmSvg(rhythm),
      label: `${rhythm.name} 리듬표`,
      type: "image",
    }));
  const resourceRhythms = normalizeResources(block)
    .filter((resource) => rhythmPattern.test(`${resourceLabel(resource)} ${resourceHref(resource)}`))
    .map((resource) => ({
      resource,
      href: resourceHref(resource),
      label: resourceLabel(resource),
      type: resourceType(resource),
    }))
    .filter((item) => item.href);
  return [...attachedRhythms, ...resourceRhythms];
}

function openImageViewerRhythm() {
  const sourceBlock = currentImageViewerBlock();
  const item = imageViewer.items[imageViewer.index];
  const block = lessonResourceBlock(sourceBlock, item?.studentId, item?.lessonId);
  const resources = rhythmViewerItems(block);
  if (!resources.length) return;
  const images = resources
    .filter((item) => item.type === "image")
    .map((item) => ({
      src: item.href,
      title: item.label || "리듬표",
    }));
  if (images.length) {
    openLearningResourceWindow(images, { title: `${block.title} · 사용 리듬`, kind: "rhythms" });
    return;
  }
  window.open(resources[0].href, "_blank", "noreferrer");
}

function imageViewerPracticeContext() {
  const item = imageViewer.items[imageViewer.index];
  const block = currentImageViewerBlock();
  const student = item?.studentId ? state.students.find((entry) => entry.id === item.studentId) : currentPracticeStudent();
  if (!item || imageViewer.mode !== "score" || publicShareMode || block?.kind !== "practice" || !student) return null;
  return { item, block, student };
}

function renderImageViewerMastery() {
  if (!els.imageViewerMastery) return;
  const context = imageViewerPracticeContext();
  if (!context) {
    els.imageViewerMastery.innerHTML = "";
    els.imageViewerMastery.hidden = true;
    return;
  }
  const level = masteryLevel(context.student, context.block.id);
  els.imageViewerMastery.hidden = false;
  els.imageViewerMastery.innerHTML = `
    <div class="viewer-mastery-buttons">
      ${[1, 2, 3, 4]
        .map(
          (item) => `
            <button class="${item === level ? "active" : ""} level-${item}" type="button" data-viewer-mastery-level="${item}">
              ${masteryLabel(item)}
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function fitImageViewerToScreen() {
  const image = els.imageViewerImage;
  if (imageViewer.mode === "chord") {
    image.removeAttribute("style");
    els.imageMarkupCanvas?.removeAttribute("style");
    return;
  }
  const scroller = image.closest(".image-viewer-scroll");
  if (!scroller || !image.naturalWidth || !image.naturalHeight) return;

  const availableWidth = Math.max(120, scroller.clientWidth - 4);
  const availableHeight = Math.max(120, scroller.clientHeight - 4);
  const fitScale = Math.min(availableWidth / image.naturalWidth, availableHeight / image.naturalHeight);
  const fittedWidth = Math.max(80, Math.floor(image.naturalWidth * fitScale * imageViewer.zoom));
  const fittedHeight = Math.max(80, Math.floor(image.naturalHeight * fitScale * imageViewer.zoom));
  els.imageMarkupCanvas.style.width = `${fittedWidth}px`;
  els.imageMarkupCanvas.style.height = `${fittedHeight}px`;
  image.style.width = `${fittedWidth}px`;
  image.style.height = `${fittedHeight}px`;
}

function changeImageViewerZoom(delta) {
  imageViewer.zoom = Math.min(2.5, Math.max(0.5, Math.round((imageViewer.zoom + delta) * 10) / 10));
  updateImageViewer();
}

function setImageViewerZoom(value) {
  imageViewer.zoom = Math.min(2.5, Math.max(0.5, Math.round(value * 100) / 100));
  updateImageViewer();
}

function zoomImageViewerFromPointer(event, delta) {
  if (!els.imageViewerDialog.open) return;
  event.preventDefault();
  setImageViewerZoom(imageViewer.zoom + delta);
}

function moveImageViewer(direction) {
  if (imageViewer.items.length < 2) return;
  imageViewer.index = (imageViewer.index + direction + imageViewer.items.length) % imageViewer.items.length;
  imageViewer.zoom = 1;
  imageMarkup.drawing = null;
  updateImageViewer();
}

function lessonRoomImageItems(student) {
  if (!student) return [];
  ensurePracticeProgress(student, student.lessons.flatMap((lesson) => lesson.blockIds));
  return [...student.lessons]
    .sort((a, b) => b.date.localeCompare(a.date))
    .flatMap((lesson) =>
      lesson.blockIds
        .map(getBlock)
        .filter((block) => block?.kind === "practice" && masteryLevel(student, block.id) < 4)
        .flatMap((block) =>
          normalizeScores(block)
            .map((resource, scoreIndex) => ({
              src: resourceHref(resource),
              title: block.title || resourceLabel(resource),
              blockId: block.id,
              studentId: student.id,
              lessonId: lesson.id,
              scoreIndex,
              audioLink: block.audioLink || "",
              lessonDate: lesson.date,
              mastery: masteryLevel(student, block.id),
            }))
            .filter((item) => item.src),
        ),
    );
}

function currentPracticeStudent() {
  if (currentView === "rooms") return getActiveStudent();
  const shareId = activeShareStudentId || activeStudentId;
  return state.students.find((student) => student.id === shareId) || getActiveStudent();
}

function openRandomPracticeScore() {
  const items = lessonRoomImageItems(currentPracticeStudent());
  if (!items.length) {
    showToast("점검할 잘침 전 실습 악보가 없습니다.");
    return;
  }
  const index = Math.floor(Math.random() * items.length);
  openImageViewerItems(items, index, { mode: "score" });
}

function openPracticeScoreByBlock(blockId) {
  const block = getBlock(blockId);
  if (!block) return;
  const student = currentPracticeStudent();
  const lesson = [...(student?.lessons || [])].sort((a, b) => b.date.localeCompare(a.date)).find((entry) => entry.blockIds.includes(block.id));
  const items = normalizeScores(block)
    .map((resource, scoreIndex) => ({
      src: resourceHref(resource),
      title: block.title || resourceLabel(resource),
      blockId: block.id,
      studentId: student?.id || "",
      lessonId: lesson?.id || "",
      scoreIndex,
      audioLink: block.audioLink || "",
    }))
    .filter((item) => item.src);
  if (!items.length) {
    showToast("이 실습곡에 볼 수 있는 이미지 악보가 없습니다.");
    return;
  }
  openImageViewerItems(items, 0, { mode: "score" });
}

function openChordViewer(chordName, fileName = "", sourceButton = null) {
  const chord = chordDictionary().find((item) => item.fileName === fileName) || getChordByName(chordName);
  if (!chord) {
    showToast("코드표를 찾을 수 없습니다.");
    return;
  }
  const scope = sourceButton?.closest(".used-chord-grid");
  const buttons = scope ? [...scope.querySelectorAll("[data-view-chord]")] : [];
  const items = buttons
    .map((button) => chordDictionary().find((item) => item.fileName === button.dataset.viewChordFile) || getChordByName(button.dataset.viewChord))
    .filter(Boolean)
    .map((item) => ({ src: item.src, title: `${item.name} 코드`, chordName: item.name }));
  const index = Math.max(0, buttons.indexOf(sourceButton));
  if (sourceButton?.closest("#roomsView, #shareView, .lesson-resource-chips")) {
    const learningItems = items.length ? items : [{ src: chord.src, title: `${chord.name} 코드`, chordName: chord.name }];
    openLearningResourceWindow(learningItems, { title: "사용 코드", kind: "chords" });
    return;
  }
  imageViewerStack = [];
  openImageViewerItems(items.length ? items : [{ src: chord.src, title: `${chord.name} 코드`, chordName: chord.name }], index, { mode: "chord" });
}

function switchView(view) {
  if (publicShareMode && view !== "share" && view !== "chords") return;
  const enteringLessonRoom = (view === "rooms" || view === "share") && currentView !== view;
  currentView = view;
  if (view === "share") activeShareStudentId = activeStudentId;
  if (enteringLessonRoom) {
    metronome.tempo = 60;
    metronome.beat = 0;
    metronome.bar = metronome.advanced ? -1 : 0;
    metronome.visibleBeat = 0;
    if (metronome.isPlaying) restartMetronome();
  }

  const titles = {
    library: "블럭 보관소",
    rooms: "레슨룸",
    progress: "진도표",
    schedule: "레슨 시간표",
    chords: "코드사전",
    rhythms: "리듬 사전",
    licks: "릭 사전",
    copies: "카피 사전",
    practiceTools: "실습 도구",
    share: "공유 화면",
  };

  els.navItems.forEach((item) => item.classList.toggle("active", item.dataset.view === view));
  Object.entries(els.views).forEach(([key, node]) => node.classList.toggle("active", key === view));
  els.viewTitle.textContent = titles[view];
  render();
}

function render() {
  if (!els.quickLessonDate.value) els.quickLessonDate.value = today();
  if (!els.lessonDate.value) els.lessonDate.value = today();
  els.resourceLibraryUrl.value = state.resourceLibraryUrl || "";
  renderMetronome();
  renderTagFilter();
  renderLibrary();
  renderRoomChoices();
  renderRooms();
  renderProgress();
  renderSchedule();
  renderChordDictionary();
  renderRhythmDictionary();
  renderLickDictionary();
  renderCopyDictionary();
  renderFretboardTrainer();
  renderDiatonicPractice();
  renderTheoryWorkbooks();
  renderPracticeToolWorkspace();
  renderScalePractice();
  renderShare();
}

const PRACTICE_TOOL_INFO = {
  fretboard: { label: "기타 지판 음 찾기", tag: "지판" },
  diatonic: { label: "다이어토닉 코드 실습", tag: "다이어토닉" },
  scale: { label: "스케일 그리기", tag: "스케일" },
};

function renderPracticeToolWorkspace() {
  if (!els.practiceToolPicker) return;
  els.practiceToolPicker.hidden = Boolean(activePracticeTool);
  if (els.practiceToolSavebar) els.practiceToolSavebar.hidden = !activePracticeTool;
  document.querySelectorAll("[data-practice-tool-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.practiceToolPanel !== activePracticeTool;
  });
  if (els.practiceToolStudent) {
    const selected = els.practiceToolStudent.value || activeStudentId || state.students[0]?.id || "";
    els.practiceToolStudent.innerHTML = state.students
      .map((student) => `<option value="${escapeHTML(student.id)}" ${student.id === selected ? "selected" : ""}>${escapeHTML(student.name)}</option>`)
      .join("");
  }
  if (els.practiceToolDate && !els.practiceToolDate.value) els.practiceToolDate.value = today();
}

function fretboardTrainerKey(stringIndex, fret) {
  return `${stringIndex}:${fret}`;
}

function renderFretboardTrainer() {
  if (!els.fretboardTrainer) return;
  const displayStrings = GUITAR_STRINGS.map((string, index) => ({ ...string, index })).reverse();
  els.fretboardTrainer.innerHTML = `
    <div class="fretboard-trainer-open-label">개방현</div>
    <div class="fretboard-trainer-corner">줄</div>
    ${[1, 2, 3, 4, 5].map((label) => `<div class="fretboard-trainer-fret-label">${label}</div>`).join("")}
    ${displayStrings
      .map((string) => {
        const openKey = fretboardTrainerKey(string.index, 0);
        const openNote = noteAt(string.index, 0);
        const openRevealed = visibleFretboardNotes.has(openKey);
        return `
        <button
          class="fretboard-trainer-cell open-string ${openRevealed ? "revealed" : ""}"
          type="button"
          data-fretboard-note="${openKey}"
          aria-label="${escapeHTML(string.label)}번줄 개방현 음 ${openRevealed ? openNote : "확인하기"}"
          aria-pressed="${openRevealed ? "true" : "false"}"
        >
          <span>${openRevealed ? escapeHTML(openNote) : ""}</span>
        </button>
        <div class="fretboard-trainer-string-label">
          <strong>${escapeHTML(string.label)}</strong>
        </div>
        ${[1, 2, 3, 4, 5]
          .map((fret) => {
            const key = fretboardTrainerKey(string.index, fret);
            const note = noteAt(string.index, fret);
            const revealed = visibleFretboardNotes.has(key);
            return `
              <button
                class="fretboard-trainer-cell ${revealed ? "revealed" : ""}"
                type="button"
                data-fretboard-note="${key}"
                aria-label="${escapeHTML(string.label)}번줄 ${fret}프렛 음 ${revealed ? note : "확인하기"}"
                aria-pressed="${revealed ? "true" : "false"}"
              >
                <span>${revealed ? escapeHTML(note) : ""}</span>
              </button>
            `;
          })
          .join("")}
      `;
      })
      .join("")}
  `;
}

function setAllFretboardNotes(visible) {
  visibleFretboardNotes = new Set();
  if (visible) {
    GUITAR_STRINGS.forEach((_, stringIndex) => {
      [0, 1, 2, 3, 4, 5].forEach((fret) => visibleFretboardNotes.add(fretboardTrainerKey(stringIndex, fret)));
    });
  }
  renderFretboardTrainer();
}

function notePitchClass(note) {
  const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[String(note || "")[0]];
  if (!Number.isFinite(base)) return 0;
  const accidental = String(note || "").slice(1);
  return (base + (accidental === "#" ? 1 : accidental === "b" ? -1 : 0) + 12) % 12;
}

function practiceToolStudent() {
  return state.students.find((student) => student.id === els.practiceToolStudent?.value)
    || getActiveStudent()
    || state.students[0];
}

function theoryToolStudent() {
  return state.students.find((student) => student.id === activeTheoryStudentId)
    || getActiveStudent()
    || state.students[0];
}

function studentDiatonicRows(student, type = activeDiatonicType) {
  const config = DIATONIC_TYPES[type] || DIATONIC_TYPES.major;
  if (!student) return Object.fromEntries(config.keys.map((key) => [key, { scale: Array(8).fill(""), chords: Array(8).fill("") }]));
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  return student.theoryPractice.diatonic.tables[type];
}

function diatonicTableMarkup(student, context) {
  const type = DIATONIC_TYPES[activeDiatonicType] ? activeDiatonicType : "major";
  const config = DIATONIC_TYPES[type];
  const rows = studentDiatonicRows(student, type);
  const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "I"];
  const functions = DIATONIC_FUNCTIONS[type] || DIATONIC_FUNCTIONS.major;
  const showFunctions = context === "theory" && showTheoryDiatonicFunctions;
  return `
    <div class="diatonic-type-tabs" role="tablist" aria-label="다이어토닉 스케일 종류">
      ${Object.entries(DIATONIC_TYPES).map(([value, item]) => `<button type="button" class="${value === type ? "active" : ""}" data-diatonic-type="${value}" role="tab" aria-selected="${value === type}">${item.label}</button>`).join("")}
    </div>
    <table class="diatonic-practice-table diatonic-workbook-table" data-diatonic-context="${context}" data-diatonic-table-type="${type}" data-student-id="${escapeHTML(student?.id || "")}">
      <thead>
        <tr><th colspan="9">${config.description}</th></tr>
        <tr><th colspan="9">다이어토닉 코드(Diatonic Chords) : 해당 스케일 상에서 사용 가능한 코드 모음</th></tr>
        <tr class="diatonic-degree-row"><th scope="col">Key</th>${numerals.map((item, index) => `<th scope="col" class="${showFunctions ? `function-${functions[index].toLowerCase()}` : ""}"><span>${item}</span>${showFunctions ? `<small>(${functions[index]})</small>` : ""}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${config.keys.map((key) => `
          <tr class="diatonic-scale-row">
            <th scope="row" rowspan="2">${escapeHTML(key)} key</th>
            ${rows[key].scale.map((value, index) => `<td><input data-diatonic-key="${escapeHTML(key)}" data-diatonic-row="scale" data-diatonic-index="${index}" value="${escapeHTML(value)}" aria-label="${escapeHTML(key)} key ${numerals[index]} 스케일" autocomplete="off" /></td>`).join("")}
          </tr>
          <tr class="diatonic-chord-row">
            ${rows[key].chords.map((value, index) => `<td><input data-diatonic-key="${escapeHTML(key)}" data-diatonic-row="chords" data-diatonic-index="${index}" value="${escapeHTML(value)}" aria-label="${escapeHTML(key)} key ${numerals[index]} 코드" autocomplete="off" /></td>`).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>
    ${context === "theory" ? '<div class="diatonic-scroll-spacer" aria-hidden="true"></div>' : ""}
  `;
}

function renderDiatonicPractice() {
  const practiceStudent = practiceToolStudent();
  ensureTheoryPracticeBaseline(practiceStudent);
  if (els.diatonicPracticeTable) els.diatonicPracticeTable.innerHTML = diatonicTableMarkup(practiceStudent, "practice");
  const theoryStudent = theoryToolStudent();
  ensureTheoryPracticeBaseline(theoryStudent);
  if (els.theoryDiatonicTable) els.theoryDiatonicTable.innerHTML = diatonicTableMarkup(theoryStudent, "theory");
  const functionToggle = document.querySelector("[data-toggle-diatonic-functions]");
  if (functionToggle) {
    functionToggle.classList.toggle("active", showTheoryDiatonicFunctions);
    functionToggle.setAttribute("aria-pressed", showTheoryDiatonicFunctions ? "true" : "false");
  }
}

function theoryPianoMarkup() {
  return `<div class="theory-piano" aria-hidden="true">
    ${Array.from({ length: 7 }, (_, index) => `<span class="white-key" style="--key:${index}"></span>`).join("")}
    ${[0, 1, 3, 4, 5].map((index) => `<span class="black-key" style="--key:${index}"></span>`).join("")}
  </div>`;
}

function theoryInput(value, path, label) {
  return `<input data-theory-input="${escapeHTML(path)}" value="${escapeHTML(value)}" aria-label="${escapeHTML(label)}" autocomplete="off" />`;
}

function theoryPitchClass(value) {
  const note = String(value || "").trim().toUpperCase().replaceAll("♯", "#").replaceAll("♭", "B");
  return ({ C: 0, "C#": 1, DB: 1, D: 2, "D#": 3, EB: 3, E: 4, FB: 4, "E#": 5, F: 5, "F#": 6, GB: 6, G: 7, "G#": 8, AB: 8, A: 9, "A#": 10, BB: 10, B: 11, CB: 11 })[note];
}

const THEORY_NOTE_NAMES_SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const THEORY_NATURAL_PITCHES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const THEORY_NOTE_LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const THEORY_DIATONIC_ANSWERS = {
  major: { intervals: [0, 2, 4, 5, 7, 9, 11, 12], qualities: ["", "m", "m", "", "", "m", "dim", ""] },
  naturalMinor: { intervals: [0, 2, 3, 5, 7, 8, 10, 12], qualities: ["m", "dim", "", "m", "m", "", "", "m"] },
  harmonicMinor: { intervals: [0, 2, 3, 5, 7, 8, 11, 12], qualities: ["m", "dim", "aug", "m", "", "", "dim", "m"] },
  melodicMinor: { intervals: [0, 2, 3, 5, 7, 9, 11, 12], qualities: ["m", "m", "aug", "", "", "dim", "dim", "m"] },
};
const THEORY_DIATONIC_SEVENTH_QUALITIES = {
  major: ["M7", "m7", "m7", "M7", "7", "m7", "m7(b5)", "M7"],
  naturalMinor: ["m7", "m7(b5)", "M7", "m7", "m7", "M7", "7", "m7"],
  harmonicMinor: ["mM7", "m7(b5)", "M7(#5)", "m7", "7", "M7", "dim7", "mM7"],
  melodicMinor: ["mM7", "m7", "M7(#5)", "7", "7", "m7(b5)", "m7(b5)", "mM7"],
};

function theoryKeyRoot(key) {
  return String(key || "").match(/[A-G](?:#|b)?/)?.[0] || "C";
}

function theorySpellScale(root, intervals) {
  const rootPitch = theoryPitchClass(root);
  const rootLetterIndex = THEORY_NOTE_LETTERS.indexOf(root[0]);
  if (!Number.isInteger(rootPitch) || rootLetterIndex < 0) return [];
  return intervals.map((interval, index) => {
    const letter = THEORY_NOTE_LETTERS[(rootLetterIndex + index) % 7];
    const targetPitch = (rootPitch + interval) % 12;
    const difference = (targetPitch - THEORY_NATURAL_PITCHES[letter] + 12) % 12;
    const accidental = difference === 0 ? "" : difference === 1 ? "#" : difference === 11 ? "b" : difference === 2 ? "##" : difference === 10 ? "bb" : "";
    return `${letter}${accidental}`;
  });
}

function fillEmptyTheoryValues(target, answers) {
  answers.forEach((answer, index) => {
    if (!String(target[index] || "").trim()) target[index] = answer;
  });
}

function diatonicAnswers(type, key) {
  const answer = THEORY_DIATONIC_ANSWERS[type];
  const scale = theorySpellScale(theoryKeyRoot(key), answer.intervals);
  return {
    scale,
    chords: scale.map((note, index) => `${note}${answer.qualities[index]}`),
  };
}

function fillDiatonicSection(section) {
  if (publicShareMode || !["scale", "chords"].includes(section)) return;
  const student = theoryToolStudent();
  if (!student) return;
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  const type = DIATONIC_TYPES[activeDiatonicType] ? activeDiatonicType : "major";
  const rows = student.theoryPractice.diatonic.tables[type];
  DIATONIC_TYPES[type].keys.forEach((key) => {
    rows[key][section] = [...diatonicAnswers(type, key)[section]];
  });
  renderDiatonicPractice();
  renderTheoryWorkbooks();
  persistTheoryPractice(student);
}

function fillDiatonicSevenths() {
  if (publicShareMode) return;
  const student = theoryToolStudent();
  if (!student) return;
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  const type = DIATONIC_TYPES[activeDiatonicType] ? activeDiatonicType : "major";
  const rows = student.theoryPractice.diatonic.tables[type];
  const qualities = THEORY_DIATONIC_SEVENTH_QUALITIES[type];
  DIATONIC_TYPES[type].keys.forEach((key) => {
    const scale = theorySpellScale(theoryKeyRoot(key), THEORY_DIATONIC_ANSWERS[type].intervals);
    rows[key].chords = scale.map((note, index) => `${note}${qualities[index]}`);
  });
  renderDiatonicPractice();
  renderTheoryWorkbooks();
  persistTheoryPractice(student);
}

function clearDiatonicSection(section) {
  if (publicShareMode || !["scale", "chords"].includes(section)) return;
  const student = theoryToolStudent();
  if (!student) return;
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  const type = DIATONIC_TYPES[activeDiatonicType] ? activeDiatonicType : "major";
  Object.values(student.theoryPractice.diatonic.tables[type]).forEach((row) => {
    row[section] = Array(8).fill("");
  });
  renderDiatonicPractice();
  renderTheoryWorkbooks();
  persistTheoryPractice(student);
}

function clearAllDiatonicSections() {
  if (publicShareMode) return;
  const student = theoryToolStudent();
  if (!student) return;
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  const type = DIATONIC_TYPES[activeDiatonicType] ? activeDiatonicType : "major";
  Object.values(student.theoryPractice.diatonic.tables[type]).forEach((row) => {
    row.scale = Array(8).fill("");
    row.chords = Array(8).fill("");
  });
  renderDiatonicPractice();
  renderTheoryWorkbooks();
  persistTheoryPractice(student);
}

function fillCurrentTheoryAnswers() {
  if (publicShareMode || !["fretboard", "triads", "sevenths"].includes(activeTheoryTool)) return;
  const student = theoryToolStudent();
  if (!student) return;
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  const practice = student.theoryPractice;

  if (activeTheoryTool === "fretboard") {
    const openPitches = [4, 11, 7, 2, 9, 4];
    openPitches.forEach((openPitch, stringIndex) => {
      Array.from({ length: 13 }, (_, fret) => {
        const index = stringIndex * 13 + fret;
        practice.fretboard.cells[index] = THEORY_NOTE_NAMES_SHARP[(openPitch + fret) % 12];
      });
    });
    fillEmptyTheoryValues(practice.fretboard.scaleNames, ["C", "D", "E", "F", "G", "A", "B"]);
  }

  if (activeTheoryTool === "triads") {
    THEORY_TRIAD_CHORDS.forEach((chord) => {
      const root = chord.replace(/m$/, "");
      const rootPitch = theoryPitchClass(root);
      const intervals = chord.endsWith("m") ? [0, 3, 7] : [0, 4, 7];
      fillEmptyTheoryValues(practice.triads.rows[chord], intervals.map((interval) => THEORY_NOTE_NAMES_SHARP[(rootPitch + interval) % 12]));
    });
  }

  if (activeTheoryTool === "sevenths") {
    const seventhIntervals = (chord) => chord.endsWith("mM7") ? [0, 3, 7, 11]
      : chord.endsWith("m7") ? [0, 3, 7, 10]
        : chord.endsWith("M7") ? [0, 4, 7, 11]
          : [0, 4, 7, 10];
    THEORY_SEVENTH_CHORDS.forEach((chord) => {
      const root = chord.match(/^[A-G](?:#|b)?/)?.[0] || "C";
      const rootPitch = theoryPitchClass(root);
      fillEmptyTheoryValues(practice.sevenths.rows[chord], seventhIntervals(chord).map((interval) => THEORY_NOTE_NAMES_SHARP[(rootPitch + interval) % 12]));
    });
  }

  renderDiatonicPractice();
  renderTheoryWorkbooks();
  persistTheoryPractice(student);
}

const FRETBOARD_HIGHLIGHT_TYPES = [
  { key: "major", label: "Major Scale", intervals: [0, 2, 4, 5, 7, 9, 11] },
  { key: "minor", label: "Minor Scale", intervals: [0, 2, 3, 5, 7, 8, 10] },
  { key: "major-pentatonic", label: "Major Pentatonic", intervals: [0, 2, 4, 7, 9] },
  { key: "minor-pentatonic", label: "Minor Pentatonic", intervals: [0, 3, 5, 7, 10] },
  { key: "triad", label: "Triad" },
  { key: "seventh", label: "7th" },
];

function fretboardHighlightPitchClasses(type, key) {
  const chord = String(key || "");
  const root = chord.match(/^[A-G](?:#|b)?/)?.[0] || "";
  const rootPitch = theoryPitchClass(root);
  if (!Number.isInteger(rootPitch)) return new Set();
  const definition = FRETBOARD_HIGHLIGHT_TYPES.find((item) => item.key === type);
  let intervals = definition?.intervals || [];
  if (type === "triad") {
    if (chord.endsWith("m(b5)")) intervals = [0, 3, 6];
    else if (chord.endsWith("(#5)")) intervals = [0, 4, 8];
    else if (chord.endsWith("m")) intervals = [0, 3, 7];
    else intervals = [0, 4, 7];
  }
  if (type === "seventh") {
    if (chord.endsWith("m7(b5)")) intervals = [0, 3, 6, 10];
    else if (chord.endsWith("dim7")) intervals = [0, 3, 6, 9];
    else if (chord.endsWith("aug7")) intervals = [0, 4, 8, 10];
    else if (chord.endsWith("mM7")) intervals = [0, 3, 7, 11];
    else if (chord.endsWith("m7")) intervals = [0, 3, 7, 10];
    else if (chord.endsWith("M7")) intervals = [0, 4, 7, 11];
    else intervals = [0, 4, 7, 10];
    intervals = intervals.filter((interval) => {
      if (activeFretboardSeventhOmissions.has("root") && interval === 0) return false;
      if (activeFretboardSeventhOmissions.has("third") && (interval === 3 || interval === 4)) return false;
      if (activeFretboardSeventhOmissions.has("fifth") && [6, 7, 8].includes(interval)) return false;
      return true;
    });
  }
  return new Set(intervals.map((interval) => (rootPitch + interval) % 12));
}

function updateFretboardHighlightClasses() {
  const tones = fretboardHighlightPitchClasses(activeFretboardHighlightType, activeFretboardHighlightKey);
  const root = String(activeFretboardHighlightKey || "").match(/^[A-G](?:#|b)?/)?.[0] || "";
  const rootPitch = theoryPitchClass(root);
  document.querySelectorAll("[data-fretboard-note-cell]").forEach((cell) => {
    const pitch = theoryPitchClass(cell.querySelector("input")?.value);
    cell.classList.toggle("is-scale-tone", tones.has(pitch));
    cell.classList.toggle("is-scale-root", tones.has(pitch) && pitch === rootPitch);
  });
  els.theoryFretboardScalePicker?.querySelectorAll("[data-fretboard-highlight-type]").forEach((button) => {
    const active = button.dataset.fretboardHighlightType === activeFretboardHighlightType;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
  els.theoryFretboardScalePicker?.querySelectorAll("[data-fretboard-highlight-key]").forEach((button) => {
    const active = button.dataset.fretboardHighlightKey === activeFretboardHighlightKey;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
  els.theoryFretboardScalePicker?.querySelectorAll("[data-fretboard-highlight-filter]").forEach((button) => {
    const active = activeFretboardSeventhOmissions.has(button.dataset.fretboardHighlightFilter);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function renderFretboardScalePicker() {
  if (!els.theoryFretboardScalePicker) return;
  const definition = FRETBOARD_HIGHLIGHT_TYPES.find((item) => item.key === activeFretboardHighlightType);
  const keyRows = activeFretboardHighlightType === "triad"
    ? [
        THEORY_TRIAD_ROOTS,
        THEORY_TRIAD_ROOTS.map((root) => `${root}m`),
        THEORY_TRIAD_ROOTS.map((root) => `${root}m(b5)`),
        THEORY_TRIAD_ROOTS.map((root) => `${root}(#5)`),
      ]
    : activeFretboardHighlightType === "seventh"
      ? [
          THEORY_MAJOR_SEVENTH_CHORDS,
          THEORY_DOMINANT_SEVENTH_CHORDS,
          THEORY_MINOR_SEVENTH_CHORDS,
          THEORY_MINOR_MAJOR_SEVENTH_CHORDS,
          THEORY_TRIAD_ROOTS.map((root) => `${root}dim7`),
          THEORY_TRIAD_ROOTS.map((root) => `${root}aug7`),
          THEORY_TRIAD_ROOTS.map((root) => `${root}m7(b5)`),
        ]
      : [THEORY_TRIAD_ROOTS];
  const keys = keyRows.flat();
  els.theoryFretboardScalePicker.innerHTML = `
    <div class="theory-highlight-type-tabs">
      ${FRETBOARD_HIGHLIGHT_TYPES.map((item) => `<button class="theory-highlight-type ${item.key === activeFretboardHighlightType ? "active" : ""}" type="button" data-fretboard-highlight-type="${escapeHTML(item.key)}" aria-pressed="${item.key === activeFretboardHighlightType ? "true" : "false"}">${escapeHTML(item.label)}</button>`).join("")}
    </div>
    ${definition ? `<div class="${activeFretboardHighlightType === "seventh" ? "theory-highlight-chord-controls" : ""}">
      ${activeFretboardHighlightType === "seventh" ? `<div class="theory-highlight-filter-panel" aria-label="7th 구성음 필터">
        ${[["root", "no R"], ["third", "no 3"], ["fifth", "no 5"]].map(([value, label]) => `<button class="theory-highlight-filter ${activeFretboardSeventhOmissions.has(value) ? "active" : ""}" type="button" data-fretboard-highlight-filter="${value}" aria-pressed="${activeFretboardSeventhOmissions.has(value) ? "true" : "false"}">${label}</button>`).join("")}
      </div>` : ""}
      <div class="theory-highlight-key-panel ${["triad", "seventh"].includes(activeFretboardHighlightType) ? "is-chord" : ""}" aria-label="${escapeHTML(definition.label)} 키 선택">
        ${keys.map((key) => `<button class="theory-highlight-key ${key === activeFretboardHighlightKey ? "active" : ""}" type="button" data-fretboard-highlight-key="${escapeHTML(key)}" aria-pressed="${key === activeFretboardHighlightKey ? "true" : "false"}" title="${escapeHTML(key)} ${escapeHTML(definition.label)}">${escapeHTML(key)}</button>`).join("")}
      </div>
    </div>` : ""}`;
}

function renderTheoryWorkbooks() {
  const student = theoryToolStudent();
  if (!student) return;
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  ensureTheoryPracticeBaseline(student);
  const practice = student.theoryPractice;
  renderFretboardScalePicker();
  if (els.theoryFretboardWorkbook) {
    const frets = theoryFretAll
      ? Array.from({ length: 12 }, (_, index) => index + 1)
      : Array.from({ length: 5 }, (_, index) => theoryFretStart + index);
    const fretRangeLabel = theoryFretAll ? "1–12프렛" : `${theoryFretStart}–${theoryFretStart + 4}프렛`;
    els.theoryFretboardWorkbook.innerHTML = `
      <div class="theory-workbook-card theory-fretboard-workbook ${theoryFretAll ? "show-all-frets" : ""}" style="--visible-frets:${frets.length}">
        <div class="theory-fretboard-heading">
          <h4>기타 지판 음계</h4>
          <span>${fretRangeLabel}</span>
        </div>
        <div class="theory-fretboard-board">
          <div class="theory-fretboard-fret-labels">${frets.map((fret) => `<span>${fret}fr</span>`).join("")}</div>
          <div class="theory-fretboard-strings">
            ${Array.from({ length: 6 }, (_, stringIndex) => {
              const stringNumber = stringIndex + 1;
              const hidden = hiddenTheoryFretboardStrings.has(stringNumber);
              return `
              <button class="theory-fretboard-visibility ${hidden ? "is-hidden" : ""}" type="button" data-theory-string-visibility="${stringNumber}" aria-pressed="${hidden ? "true" : "false"}" aria-label="${stringNumber}번 줄 ${hidden ? "보이기" : "가리기"}" title="${stringNumber}번 줄 ${hidden ? "보이기" : "가리기"}"><span class="theory-eye-icon" aria-hidden="true"></span></button>
              <div class="theory-fretboard-string-label"><strong>${stringIndex + 1}</strong></div>
              <div class="theory-fretboard-open-note ${hidden ? "is-string-hidden" : ""}" data-fretboard-note-cell>${theoryInput(practice.fretboard.cells[stringIndex * 13], `fretboard.cells.${stringIndex * 13}`, `${stringIndex + 1}번 줄 개방현`)}</div>
              <div class="theory-fretboard-string-row ${hidden ? "is-string-hidden" : ""}">
                ${frets.map((fret) => `<div class="theory-fretboard-note" data-fretboard-note-cell>${theoryInput(practice.fretboard.cells[stringIndex * 13 + fret], `fretboard.cells.${stringIndex * 13 + fret}`, `${stringIndex + 1}번 줄 ${fret}프렛`)}</div>`).join("")}
              </div>
            `}).join("")}
          </div>
        </div>
        <div class="theory-fretboard-controls">
          <button class="icon-button" type="button" data-theory-fret-shift="-1" ${theoryFretAll || theoryFretStart <= 1 ? "disabled" : ""} title="이전 프렛">←</button>
          <span>${fretRangeLabel}</span>
          <button class="icon-button" type="button" data-theory-fret-shift="1" ${theoryFretAll || theoryFretStart >= 8 ? "disabled" : ""} title="다음 프렛">→</button>
          <button class="secondary-button theory-all-frets-button ${theoryFretAll ? "active" : ""}" type="button" data-theory-fret-all aria-pressed="${theoryFretAll ? "true" : "false"}">${theoryFretAll ? "5프렛 보기" : "전체 프렛 보기"}</button>
        </div>
      </div>`;
    updateFretboardHighlightClasses();
  }
  if (els.theoryTriadWorkbook) {
    const triadColumn = (title, chords) => `
      <section class="theory-triad-column">
        <h4>${title}</h4>
        ${chords.map((chord) => `<div class="theory-chord-row"><strong>${chord}</strong>${practice.triads.rows[chord].map((value, index) => theoryInput(value, `triads.rows.${chord}.${index}`, `${chord} 구성음 ${index + 1}`)).join("<span>−</span>")}</div>`).join("")}
      </section>`;
    els.theoryTriadWorkbook.innerHTML = `<div class="theory-workbook-card">${theoryPianoMarkup()}<p class="theory-formula">Major 코드 (5+4) / Minor 코드 (4+5)</p><div class="theory-chord-exercise-grid triads">${triadColumn("Major", THEORY_TRIAD_MAJOR_CHORDS)}${triadColumn("Minor", THEORY_TRIAD_MINOR_CHORDS)}</div></div>`;
  }
  if (els.theorySeventhWorkbook) {
    const seventhColumn = (title, chords) => `<section class="theory-seventh-column"><h4>${title}</h4>${chords.map((chord) => `<div class="theory-chord-row"><strong>${chord}</strong>${practice.sevenths.rows[chord].map((value, index) => theoryInput(value, `sevenths.rows.${chord}.${index}`, `${chord} 구성음 ${index + 1}`)).join("<span>−</span>")}</div>`).join("")}</section>`;
    els.theorySeventhWorkbook.innerHTML = `<div class="theory-workbook-card seventh-workbook">${theoryPianoMarkup()}<div class="theory-chord-exercise-grid sevenths">${seventhColumn("Major M7", THEORY_MAJOR_SEVENTH_CHORDS)}${seventhColumn("Dominant 7", THEORY_DOMINANT_SEVENTH_CHORDS)}${seventhColumn("Minor m7", THEORY_MINOR_SEVENTH_CHORDS)}${seventhColumn("Minor mM7", THEORY_MINOR_MAJOR_SEVENTH_CHORDS)}</div></div>`;
  }
  renderTheoryToolMenu();
  document.querySelectorAll("[data-theory-tool]").forEach((button) => button.classList.toggle("active", button.dataset.theoryTool === activeTheoryTool));
  document.querySelectorAll("[data-theory-tool-panel]").forEach((panel) => { panel.hidden = panel.dataset.theoryToolPanel !== activeTheoryTool; });
  if (els.fillTheoryAnswers) els.fillTheoryAnswers.hidden = publicShareMode || !["fretboard", "triads", "sevenths"].includes(activeTheoryTool);
  if (els.theoryDiatonicAnswerActions) els.theoryDiatonicAnswerActions.hidden = publicShareMode;
}

function setTheoryPracticeValue(student, path, value) {
  if (!student) return;
  student.theoryPractice = normalizeTheoryPractice(student.theoryPractice);
  const parts = path.split(".");
  let target = student.theoryPractice;
  for (let index = 0; index < parts.length - 1; index += 1) target = target?.[parts[index]];
  if (target) target[parts.at(-1)] = value;
}

function clearTheoryWorkbook(type, student = theoryToolStudent()) {
  if (!student) return;
  const normalized = normalizeTheoryPractice(student.theoryPractice);
  const empty = normalizeTheoryPractice();
  if (type === "fretboard") normalized.fretboard = empty.fretboard;
  if (type === "triads") normalized.triads = empty.triads;
  if (type === "sevenths") normalized.sevenths = empty.sevenths;
  student.theoryPractice = normalized;
  renderTheoryWorkbooks();
}

function clearDiatonicPractice(student = practiceToolStudent()) {
  if (!student) return;
  const normalized = normalizeTheoryPractice(student.theoryPractice);
  normalized.diatonic = normalizeTheoryPractice().diatonic;
  student.theoryPractice = normalized;
  renderDiatonicPractice();
}

const SCALE_STAFF_STEPS = [
  "C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5",
  "D5", "E5", "F5", "G5", "A5", "B5", "C6", "D6",
];

function scaleSignatureOptions() {
  return [
    { value: "none", label: "없음" },
    ...Array.from({ length: 7 }, (_, index) => ({ value: `sharp-${index + 1}`, label: `♯ ${index + 1}개` })),
    ...Array.from({ length: 7 }, (_, index) => ({ value: `flat-${index + 1}`, label: `♭ ${index + 1}개` })),
  ];
}

function scaleNoteLabel(note) {
  if (!note) return "";
  const base = SCALE_STAFF_STEPS[note.step] || "";
  const letter = base.replace(/\d/g, "");
  const mark = note.accidental === "sharp" ? "#" : note.accidental === "flat" ? "b" : "";
  return `${letter}${mark}`;
}

function scaleSignatureMarks(signature) {
  if (!signature || signature === "none") return [];
  const [kind, countText] = signature.split("-");
  const count = Math.max(0, Math.min(7, Number(countText || 0)));
  const sharpSteps = [10, 7, 11, 8, 5, 9, 6];
  const flatSteps = [6, 9, 5, 8, 4, 7, 3];
  const steps = kind === "flat" ? flatSteps : sharpSteps;
  return steps.slice(0, count).map((step, index) => ({
    symbol: kind === "flat" ? "♭" : "♯",
    step,
    x: 126 + index * 15,
  }));
}

function scaleStaffSvg({ interactive = true } = {}) {
  const width = 1040;
  const height = 330;
  const staffLeft = 82;
  const staffRight = 1000;
  const noteStart = 260;
  const noteGap = 92;
  const stepY = (step) => 238 - step * 10;
  const lines = Array.from({ length: 5 }, (_, index) => {
    const y = stepY(2 + index * 2);
    return `<line x1="${staffLeft}" y1="${y}" x2="${staffRight}" y2="${y}" stroke="#6f4a33" stroke-width="2" />`;
  }).join("");
  const signatures = scaleSignatureMarks(scalePractice.signature)
    .map((mark) => `<text x="${mark.x}" y="${stepY(mark.step) + 9}" font-size="30" font-family="serif" fill="#3d2a1e">${mark.symbol}</text>`)
    .join("");
  const notes = scalePractice.notes
    .map((note, index) => {
      const x = noteStart + index * noteGap;
      const y = stepY(note.step);
      const accidental = note.accidental === "sharp" ? "♯" : note.accidental === "flat" ? "♭" : "";
      const ledger = note.step < 2
        ? `<line x1="${x - 21}" y1="${stepY(0)}" x2="${x + 21}" y2="${stepY(0)}" stroke="#6f4a33" stroke-width="2" />`
        : note.step > 10
          ? Array.from({ length: Math.floor((note.step - 10 + 1) / 2) }, (_, ledgerIndex) => {
              const ledgerStep = 12 + ledgerIndex * 2;
              return `<line x1="${x - 21}" y1="${stepY(ledgerStep)}" x2="${x + 21}" y2="${stepY(ledgerStep)}" stroke="#6f4a33" stroke-width="2" />`;
            }).join("")
          : "";
      return `
        ${ledger}
        ${accidental ? `<text x="${x - 29}" y="${y + 9}" font-size="25" font-family="serif" fill="#2f241d">${accidental}</text>` : ""}
        <ellipse cx="${x}" cy="${y}" rx="14" ry="10" fill="#fffaf4" stroke="#241a14" stroke-width="4" transform="rotate(-14 ${x} ${y})" />
        <text x="${x}" y="286" text-anchor="middle" font-size="17" font-weight="800" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#765640">${escapeHTML(scaleNoteLabel(note))}</text>
      `;
    })
    .join("");
  const nextIndex = scalePractice.notes.length;
  const candidates = interactive && nextIndex < 8
    ? SCALE_STAFF_STEPS.map((_, step) => {
        const x = noteStart + nextIndex * noteGap;
        const y = stepY(step);
        return `
          <g class="scale-note-candidate">
            <rect class="scale-note-hit" x="${x - 24}" y="${y - 4.5}" width="48" height="9" rx="4" data-scale-note-step="${step}" />
            <ellipse class="scale-note-preview" cx="${x}" cy="${y}" rx="14" ry="10" transform="rotate(-14 ${x} ${y})" />
          </g>
        `;
      }).join("")
    : "";
  const title = `${scalePractice.key} ${scalePractice.type === "major" ? "Major" : scalePractice.type === "harmonic-minor" ? "Harmonic Minor" : "Natural Minor"}`;
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHTML(title)} 스케일 오선지">
      <rect width="100%" height="100%" rx="18" fill="#fffaf4" />
      <text x="28" y="35" font-size="18" font-weight="900" font-family="'Gmarket Sans','Pretendard',sans-serif" fill="#5a3927">${escapeHTML(title)}</text>
      ${lines}
      <text x="88" y="224" font-size="108" font-family="serif" fill="#302119">𝄞</text>
      ${signatures}
      ${notes}
      ${candidates}
      <line x1="${staffRight}" y1="${stepY(10)}" x2="${staffRight}" y2="${stepY(2)}" stroke="#6f4a33" stroke-width="2" />
    </svg>
  `;
}

function renderScalePractice() {
  if (!els.scaleStaffEditor) return;
  els.scalePracticeKey.innerHTML = NOTE_NAMES.map((note) => `<option value="${note}" ${scalePractice.key === note ? "selected" : ""}>${note}</option>`).join("");
  els.scalePracticeType.value = scalePractice.type;
  els.scalePracticeSignature.innerHTML = scaleSignatureOptions()
    .map((option) => `<option value="${option.value}" ${scalePractice.signature === option.value ? "selected" : ""}>${option.label}</option>`)
    .join("");
  els.scaleAccidentalTabs.querySelectorAll("[data-scale-accidental]").forEach((button) => {
    button.classList.toggle("active", button.dataset.scaleAccidental === scalePractice.accidental);
  });
  els.scalePracticeProgress.textContent = `${scalePractice.notes.length} / 8`;
  els.undoScalePracticeNote.disabled = !scalePractice.notes.length;
  els.clearScalePractice.disabled = !scalePractice.notes.length;
  els.scaleStaffEditor.innerHTML = scaleStaffSvg();
}

function scaleStaffDataUrl() {
  const svg = scaleStaffSvg({ interactive: false });
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function practiceToolResultSummary(tool) {
  if (tool === "fretboard") {
    const positions = [...visibleFretboardNotes]
      .map((key) => {
        const [stringIndex, fret] = key.split(":").map(Number);
        return `${GUITAR_STRINGS[stringIndex]?.label || "?"}번줄 ${fret ? `${fret}프렛` : "개방현"} ${noteAt(stringIndex, fret)}`;
      })
      .sort();
    return positions.length ? `확인한 음: ${positions.join(", ")}` : "지판에서 아직 표시한 음이 없습니다.";
  }
  if (tool === "diatonic") {
    const config = DIATONIC_TYPES[activeDiatonicType] || DIATONIC_TYPES.major;
    const rows = studentDiatonicRows(practiceToolStudent(), activeDiatonicType);
    const completed = Object.values(rows).reduce((count, values) => count + values.scale.filter(Boolean).length + values.chords.filter(Boolean).length, 0);
    return `${config.label} 다이어토닉 표 입력 ${completed} / ${config.keys.length * 16}칸`;
  }
  return `${scalePractice.key} ${scalePractice.type === "major" ? "Major" : scalePractice.type === "harmonic-minor" ? "Harmonic Minor" : "Natural Minor"}\n그린 음: ${scalePractice.notes.map(scaleNoteLabel).join(" - ") || "없음"}`;
}

function savePracticeToolResult() {
  const tool = activePracticeTool;
  const info = PRACTICE_TOOL_INFO[tool];
  const student = state.students.find((item) => item.id === els.practiceToolStudent?.value);
  const date = els.practiceToolDate?.value || today();
  if (!info || !student) {
    showToast("저장할 학생을 선택해주세요.");
    return;
  }
  if (tool === "scale" && scalePractice.notes.length !== 8) {
    showToast("스케일 음 8개를 모두 그려주세요.");
    return;
  }
  const image = tool === "scale"
    ? [{ name: `${scalePractice.key}-${scalePractice.type}-scale.svg`, data: scaleStaffDataUrl() }]
    : [];
  const block = {
    id: uid("blk"),
    kind: "blank",
    title: `${formatDate(date)} ${student.name} - ${info.label}`,
    summary: practiceToolResultSummary(tool),
    tags: ["실습도구", info.tag],
    studentId: student.id,
    lessonDate: date,
    chords: [],
    rhythms: [],
    scores: [],
    resources: image,
    updatedAt: nowIso(),
  };
  state.blocks = [block, ...state.blocks];
  upsertLesson(student, date, [block.id]);
  render();
  saveStateInBackground({}, `${student.name}의 ${formatDate(date)} 일지에 ${info.label} 결과를 저장했습니다.`);
}

function meterBeatCount() {
  return metronome.meter === "6/8" ? 6 : 4;
}

function renderMetronome() {
  document.querySelectorAll("[data-metronome]").forEach((root) => {
    root.querySelectorAll("[data-tempo-slider]").forEach((input) => {
      input.value = metronome.tempo;
    });
    root.querySelectorAll("[data-tempo-input]").forEach((input) => {
      if (document.activeElement !== input) input.value = metronome.tempo;
    });
    root.querySelectorAll("[data-meter]").forEach((button) => {
      button.classList.toggle("active", button.dataset.meter === metronome.meter);
    });
    root.querySelectorAll("[data-metronome-toggle]").forEach((button) => {
      button.textContent = metronome.isPlaying ? "정지" : "재생";
      button.classList.toggle("playing", metronome.isPlaying);
    });
    root.querySelectorAll("[data-advanced-metronome]").forEach((input) => {
      input.checked = metronome.advanced;
    });
    root.querySelectorAll("[data-backbeat-metronome]").forEach((input) => {
      input.checked = metronome.backbeat;
    });
    root.querySelectorAll("[data-beat-dots]").forEach((beatDots) => {
      beatDots.innerHTML = Array.from({ length: meterBeatCount() }, (_, index) => {
        const active = metronome.isPlaying && index === metronome.visibleBeat;
        const downbeat = index === 0;
        const muted = (metronome.advanced || metronome.backbeat) && !shouldPlayMetronomeClick(index);
        return `<span class="${active ? "active" : ""} ${downbeat ? "downbeat" : ""} ${muted ? "muted" : ""}"></span>`;
      }).join("");
    });
    root.querySelectorAll("[data-beat-label]").forEach((beatLabel) => {
      beatLabel.textContent = metronome.isPlaying ? `${metronome.visibleBeat + 1} / ${meterBeatCount()}` : "준비";
    });
  });
}

function setTempo(value) {
  const nextTempo = Math.min(220, Math.max(40, Number(value) || 60));
  metronome.tempo = nextTempo;
  if (metronome.isPlaying) restartMetronome();
  renderMetronome();
}

function setMeter(value) {
  metronome.meter = value;
  metronome.beat = 0;
  metronome.bar = metronome.advanced ? -1 : 0;
  metronome.visibleBeat = 0;
  if (metronome.isPlaying) restartMetronome();
  renderMetronome();
}

function setAdvancedMetronome(enabled) {
  metronome.advanced = enabled;
  if (enabled) metronome.backbeat = false;
  metronome.beat = 0;
  metronome.bar = enabled ? -1 : 0;
  metronome.visibleBeat = 0;
  renderMetronome();
}

function setBackbeatMetronome(enabled) {
  metronome.backbeat = enabled;
  if (enabled) metronome.advanced = false;
  metronome.beat = 0;
  metronome.bar = 0;
  metronome.visibleBeat = 0;
  renderMetronome();
}

function shouldPlayMetronomeClick(beat) {
  if (metronome.backbeat) return beat === 1 || beat === 3;
  if (!metronome.advanced) return true;
  if (metronome.bar < 0) return true;
  const pattern = ADVANCED_METRONOME_PATTERN_4_4[metronome.bar % ADVANCED_METRONOME_PATTERN_4_4.length];
  if (metronome.meter === "6/8") return beat === 0 || (beat === 3 && pattern[2]);
  return Boolean(pattern[beat]);
}

function isMetronomeDownbeat(beat) {
  if (metronome.backbeat) return false;
  return beat === 0 || (metronome.advanced && metronome.bar < 0);
}

function playClick(isDownbeat) {
  if (!metronome.audioContext) return;
  const now = metronome.audioContext.currentTime;
  const oscillator = metronome.audioContext.createOscillator();
  const gain = metronome.audioContext.createGain();
  oscillator.type = "square";
  oscillator.frequency.value = isDownbeat ? 1320 : 880;
  gain.gain.setValueAtTime(isDownbeat ? 0.22 : 0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
  oscillator.connect(gain);
  gain.connect(metronome.audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.06);
}

function createAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) throw new Error("AudioContext is not supported.");
  return new AudioContextClass();
}

function unlockAudioContext() {
  if (!metronome.audioContext) return;
  const now = metronome.audioContext.currentTime;
  const oscillator = metronome.audioContext.createOscillator();
  const gain = metronome.audioContext.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  oscillator.connect(gain);
  gain.connect(metronome.audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.01);
}

function tickMetronome() {
  const beat = metronome.beat;
  metronome.visibleBeat = beat;
  if (shouldPlayMetronomeClick(beat)) playClick(isMetronomeDownbeat(beat));
  renderMetronome();
  metronome.beat = (beat + 1) % meterBeatCount();
  if (metronome.beat === 0) {
    metronome.bar = metronome.bar < 0 ? 0 : (metronome.bar + 1) % ADVANCED_METRONOME_PATTERN_4_4.length;
  }
}

async function startMetronome() {
  if (!metronome.audioContext) {
    metronome.audioContext = createAudioContext();
  }
  if (metronome.audioContext.state === "suspended") {
    await metronome.audioContext.resume();
  }
  unlockAudioContext();
  metronome.isPlaying = true;
  metronome.beat = 0;
  metronome.bar = metronome.advanced ? -1 : 0;
  metronome.visibleBeat = 0;
  tickMetronome();
  metronome.timer = window.setInterval(tickMetronome, 60000 / metronome.tempo);
  renderMetronome();
}

function stopMetronome() {
  window.clearInterval(metronome.timer);
  metronome.timer = null;
  metronome.isPlaying = false;
  metronome.beat = 0;
  metronome.bar = metronome.advanced ? -1 : 0;
  metronome.visibleBeat = 0;
  renderMetronome();
}

function restartMetronome() {
  if (!metronome.isPlaying) return;
  window.clearInterval(metronome.timer);
  metronome.timer = window.setInterval(tickMetronome, 60000 / metronome.tempo);
}

function renderTagFilter() {
  const selected = els.tagFilter.value || "all";
  const tags = [...new Set(state.blocks.flatMap((block) => block.tags).filter((tag) => !isCurriculumSkillTag(tag)))].sort();
  els.tagFilter.innerHTML = [
    `<option value="all">기타 태그 전체</option>`,
    ...tags.map((tag) => `<option value="${tag}">${tag}</option>`),
  ].join("");
  els.tagFilter.value = tags.includes(selected) ? selected : "all";
}

function parseTags(value) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFC")
    .replace(/\s+/g, "")
    .toLowerCase();
}

function normalizeChordSearch(value) {
  return String(value || "")
    .replace(/♯/g, "#")
    .replace(/＃/g, "#")
    .replace(/\.png$/i, "")
    .replace(/\s+/g, "")
    .toLowerCase();
}

function chordSearchAliases(chord) {
  const fileBase = String(chord.fileName || "").split("/").pop()?.replace(/\.[^.]+$/, "") || "";
  return [
    chord.name,
    chord.fileName,
    fileBase,
    chordNameFromFile(chord.fileName || ""),
  ].map(normalizeChordSearch);
}

function findChord(value) {
  const raw = String(value || "").trim().replace(/♯/g, "#").replace(/＃/g, "#");
  const normalized = normalizeChordSearch(raw);
  return chordDictionary().find((chord) => chord.fileName === raw || chordSearchAliases(chord).includes(normalized));
}

function normalizeChordName(value) {
  const raw = String(value || "").trim().replace(/♯/g, "#").replace(/＃/g, "#");
  const match = findChord(raw);
  return match?.fileName || raw;
}

function normalizeChordNames(value) {
  const items = Array.isArray(value) ? value : String(value || "").split(",");
  return [...new Set(items.map(normalizeChordName).filter(Boolean))];
}

function getChordByName(name) {
  return findChord(name);
}

function allCurriculumSkills() {
  return CURRICULUM_AREAS.flatMap((area) => area.skills);
}

function isCurriculumSkillTag(tag) {
  return LEGACY_CURRICULUM_SKILLS.has(String(tag || "").trim()) || Boolean(curriculumSkillByValue(tag));
}

function nonCurriculumTags(tags = []) {
  return tags.filter((tag) => !isCurriculumSkillTag(tag));
}

function selectedBlockCurriculum() {
  const result = emptyCurriculum();
  editingCurriculumSkills.forEach((id) => {
    const area = CURRICULUM_AREAS.find((entry) => entry.skills.some((item) => item.id === id));
    if (area) result[area.key].push(id);
  });
  return result;
}

function renderPracticeSkillFields() {
  if (!els.practiceSkillFields) return;
  const activeArea = CURRICULUM_AREAS.find((area) => area.key === activeBlockCurriculumArea) || CURRICULUM_AREAS[0];
  const query = normalizeSkillText(blockCurriculumSearch);
  const selectedItems = allCurriculumSkills().filter((item) => editingCurriculumSkills.has(item.id));
  const groups = activeArea.groups
    .map((item) => ({ ...item, skills: item.skills.filter((entry) => !query || normalizeSkillText(`${item.label} ${entry.label}`).includes(query)) }))
    .filter((item) => item.skills.length);
  const hasOpenGroupInArea = [...openBlockCurriculumGroups].some((key) => key.startsWith(`${activeArea.key}:`));
  els.practiceSkillFields.innerHTML = `
    <div class="curriculum-editor-head">
      <div>
        <strong>학습 영역</strong>
        <span>이 블럭에서 실제로 다루는 항목만 체크하세요.</span>
      </div>
      <span class="count-pill">${editingCurriculumSkills.size}</span>
    </div>
    <div class="curriculum-editor-tools">
      <div class="curriculum-area-tabs">
        ${CURRICULUM_AREAS.map((area) => `<button class="${area.key === activeArea.key ? "active" : ""}" type="button" data-block-curriculum-area="${area.key}">${area.label}<b>${area.skills.filter((item) => editingCurriculumSkills.has(item.id)).length}</b></button>`).join("")}
      </div>
      <input id="curriculumSkillSearch" type="search" value="${escapeHTML(blockCurriculumSearch)}" placeholder="현재 영역에서 항목 검색" aria-label="학습 항목 검색" />
    </div>
    <div class="curriculum-selected-list">
      ${selectedItems.length ? selectedItems.map((item) => `<button type="button" data-remove-block-curriculum="${escapeHTML(item.id)}">${escapeHTML(item.label)} <span>×</span></button>`).join("") : `<span>아직 선택한 항목이 없습니다.</span>`}
    </div>
    <div class="curriculum-editor-groups">
      ${groups.length ? groups.map((item, index) => {
        const groupKey = `${activeArea.key}:${item.label}`;
        const isOpen = query || openBlockCurriculumGroups.has(groupKey) || (!hasOpenGroupInArea && index === 0);
        return `
        <details data-block-curriculum-group="${escapeHTML(groupKey)}" ${isOpen ? "open" : ""}>
          <summary>${escapeHTML(item.label)} <span>${item.skills.filter((entry) => editingCurriculumSkills.has(entry.id)).length}/${item.skills.length}</span></summary>
          <div class="practice-skill-options">
            ${item.skills.map((entry) => `<label class="${editingCurriculumSkills.has(entry.id) ? "checked" : ""}"><input type="checkbox" data-practice-skill value="${escapeHTML(entry.id)}" ${editingCurriculumSkills.has(entry.id) ? "checked" : ""} />${escapeHTML(entry.label)}</label>`).join("")}
          </div>
        </details>
      `;}).join("") : `<div class="empty">검색 결과가 없습니다.</div>`}
    </div>
  `;
}

function filteredBlocks() {
  const query = els.librarySearch.value.trim().toLowerCase();
  const tag = els.tagFilter.value;
  return state.blocks.filter((block) => {
    const practice = normalizePractice(block.practice);
    const haystack = [
      block.title,
      block.summary,
      practice.rightHand,
      practice.leftHand,
      practice.technique,
      practice.categories.join(" "),
      normalizeScores(block).map(resourceLabel).join(" "),
      normalizeResources(block).map(resourceLabel).join(" "),
      blockKindLabel(block.kind),
      [...blockSkillSet(block)].map((id) => curriculumSkillByValue(id)?.label || "").join(" "),
      ...block.tags,
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesTag = tag === "all" || block.tags.includes(tag);
    const matchesKind = activeKindFilter === "all" || block.kind === activeKindFilter;
    const skillSet = blockSkillSet(block);
    const matchesCurriculum =
      !libraryCurriculumFilters.size ||
      [...libraryCurriculumFilters].every((skillId) => skillSet.has(skillId));
    return matchesQuery && matchesTag && matchesKind && matchesCurriculum;
  });
}

function curriculumSkillBlockCount(skillId) {
  return state.blocks.filter((block) => blockSkillSet(block).has(skillId)).length;
}

function renderCurriculumFinder() {
  if (!els.curriculumFinder || !els.curriculumFinderResult) return;
  els.curriculumFinder.innerHTML = CURRICULUM_AREAS.map(
    (area) => `
      <section class="curriculum-finder-group" data-curriculum-area="${area.key}">
        <div class="curriculum-finder-group-title">
          <strong>${escapeHTML(area.label)}</strong>
          <span>${escapeHTML(area.description)}</span>
        </div>
        <div class="curriculum-finder-skills">
          ${area.groups.map((item, index) => `<details ${index === 0 ? "open" : ""}><summary>${escapeHTML(item.label)}</summary><div>${item.skills.map((entry) => {
            const count = curriculumSkillBlockCount(entry.id);
            const active = libraryCurriculumFilters.has(entry.id);
            return `<button class="curriculum-filter-chip ${active ? "active" : ""}" type="button" data-library-curriculum-filter="${escapeHTML(entry.id)}" aria-pressed="${active}"><span>${escapeHTML(entry.label)}</span><b>${count}</b></button>`;
          }).join("")}</div></details>`).join("")}
        </div>
      </section>
    `,
  ).join("");

  const selected = [...libraryCurriculumFilters].map((id) => curriculumSkillByValue(id)?.label || id);
  const resultCount = filteredBlocks().length;
  els.curriculumFinderResult.innerHTML = selected.length
    ? `
        <div class="curriculum-filter-selection">
          <span><b>${selected.map(escapeHTML).join(" + ")}</b> 모두 포함</span>
          <strong>${resultCount}개 블럭</strong>
          <button class="secondary-button mini-button" type="button" data-clear-library-curriculum>초기화</button>
        </div>
      `
    : `<span>항목을 선택해 보세요</span>`;
}

function normalizeSkillText(value) {
  return String(value || "")
    .replace(/\s+/g, "")
    .toLowerCase();
}

function blockSkillSet(block) {
  const curriculum = Number(block.curriculumVersion) >= 2 ? normalizeCurriculum(block.curriculum) : migrateBlockCurriculum(block);
  return new Set(CURRICULUM_AREAS.flatMap((area) => curriculum[area.key] || []));
}

function analyzeCurriculumBlocks(blocks, { student = null, weighted = false } = {}) {
  const curriculumBlocks = blocks.filter((block) => block && blockSkillSet(block).size);
  const areaRows = CURRICULUM_AREAS.map((area) => ({
    ...area,
    score: 0,
    count: 0,
    skills: area.skills.map((item) => ({ id: item.id, label: item.label, score: 0, count: 0, blocks: [] })),
  }));

  curriculumBlocks.forEach((block) => {
    const skillSet = blockSkillSet(block);
    const weight = weighted && student && block.kind === "practice" ? masteryLevel(student, block.id) : 1;
    areaRows.forEach((area) => {
      area.skills.forEach((skill) => {
        if (!skillSet.has(skill.id)) return;
        skill.score += weight;
        skill.count += 1;
        skill.blocks.push(block);
        area.score += weight;
        area.count += 1;
      });
    });
  });

  const maxAreaScore = Math.max(1, ...areaRows.map((area) => area.score));
  const maxSkillScore = Math.max(1, ...areaRows.flatMap((area) => area.skills.map((skill) => skill.score)));
  areaRows.forEach((area) => {
    area.percent = Math.round((area.score / maxAreaScore) * 100);
    area.skills.forEach((skill) => {
      skill.percent = Math.round((skill.score / maxSkillScore) * 100);
    });
  });

  const weakSkills = areaRows
    .flatMap((area) => area.skills.map((skill) => ({ ...skill, area: area.label })))
    .sort((a, b) => a.score - b.score || a.label.localeCompare(b.label))
    .slice(0, 5);

  const strongSkills = areaRows
    .flatMap((area) => area.skills.map((skill) => ({ ...skill, area: area.label })))
    .filter((skill) => skill.score > 0)
    .sort((a, b) => b.score - a.score || a.label.localeCompare(b.label))
    .slice(0, 5);

  return {
    practiceBlocks: curriculumBlocks,
    areaRows,
    weakSkills,
    strongSkills,
  };
}

function curriculumSkillScoreMap(analysis) {
  return new Map(analysis.areaRows.flatMap((area) => area.skills.map((skill) => [skill.label, skill.score])));
}

function averageSkillScore(scoreMap, labels) {
  if (!labels.length) return 0;
  return labels.reduce((sum, label) => sum + (scoreMap.get(label) || 0), 0) / labels.length;
}

function curriculumRadarAxes(analysis) {
  const rows = analysis.areaRows.map((area) => ({ label: area.label, score: area.score }));
  const maxScore = Math.max(1, ...rows.map((row) => row.score));
  return rows.map((row) => ({ ...row, percent: Math.round((row.score / maxScore) * 100) }));
}

function radarPoint(index, total, radius) {
  const angle = -Math.PI / 2 + (Math.PI * 2 * index) / total;
  return {
    x: 50 + Math.cos(angle) * radius,
    y: 50 + Math.sin(angle) * radius,
  };
}

function renderCurriculumRadar(analysis) {
  const axes = curriculumRadarAxes(analysis);
  const polygon = axes
    .map((axis, index) => {
      const point = radarPoint(index, axes.length, 8 + axis.percent * 0.32);
      return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
    })
    .join(" ");
  const grid = [40, 30, 20].map((radius) => {
    const points = axes.map((_, index) => {
      const point = radarPoint(index, axes.length, radius);
      return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
    });
    return `<polygon points="${points.join(" ")}" />`;
  });
  return `
    <section class="curriculum-radar-card">
      <svg class="curriculum-radar" viewBox="0 0 100 100" role="img" aria-label="커리큘럼 4영역 지도">
        <g class="radar-grid">${grid.join("")}</g>
        <polygon class="radar-shape" points="${polygon}" />
        ${axes
          .map((_, index) => {
            const end = radarPoint(index, axes.length, 40);
            return `<line class="radar-axis" x1="50" y1="50" x2="${end.x.toFixed(1)}" y2="${end.y.toFixed(1)}" />`;
          })
          .join("")}
      </svg>
      <div class="radar-axis-list">
        ${axes.map((axis) => `<span><b>${axis.label}</b>${axis.percent}%</span>`).join("")}
      </div>
    </section>
  `;
}

function renderCurriculumMap(analysis, { mode = "library" } = {}) {
  const isStudent = mode === "student";
  const areaUnit = isStudent ? "점" : "태그";
  const skillUnit = isStudent ? "점" : "곡";
  return `
    ${renderCurriculumRadar(analysis)}
    <section class="curriculum-summary">
      ${analysis.areaRows
        .map(
          (area) => `
            <article class="curriculum-area-card">
              <div>
                <strong>${area.label}</strong>
                <span>${area.description}</span>
              </div>
              <div class="skill-gauge-track" aria-label="${area.label} ${area.percent}%">
                <span style="width: ${area.percent}%"></span>
              </div>
              <small>${area.score}${areaUnit}</small>
            </article>
          `,
        )
        .join("")}
    </section>
    <section class="curriculum-skill-grid">
      ${analysis.areaRows
        .map(
          (area) => `
            <article class="curriculum-skill-card">
              <h3>${area.label}</h3>
              ${area.skills
                .map(
                  (skill) => `
                    <div class="curriculum-skill-row ${skill.score ? "" : "is-empty"}">
                      <div>
                        <strong>${skill.label}</strong>
                        <span>${skill.score}${skillUnit}</span>
                      </div>
                      <div class="skill-gauge-track" aria-label="${skill.label} ${skill.percent}%">
                        <span style="width: ${skill.percent}%"></span>
                      </div>
                    </div>
                  `,
                )
                .join("")}
            </article>
          `,
        )
        .join("")}
    </section>
    <section class="curriculum-recommendations">
      <article>
        <h3>${isStudent ? "다음 점검 후보" : "보완하면 좋은 자료"}</h3>
        ${renderCurriculumSkillList(analysis.weakSkills, skillUnit)}
      </article>
      <article>
        <h3>${isStudent ? "많이 쌓인 영역" : "충분히 있는 자료"}</h3>
        ${renderCurriculumSkillList(analysis.strongSkills, skillUnit)}
      </article>
    </section>
  `;
}

function renderCurriculumSkillList(skills, unit) {
  if (!skills.length) return `<div class="empty">아직 분석할 실습곡 태그가 없습니다.</div>`;
  return `
    <div class="curriculum-chip-list">
      ${skills
        .map(
          (skill) => `
            <span class="${skill.score ? "" : "is-empty"}">
              ${skill.area} · ${skill.label}
              <b>${skill.score}${unit}</b>
            </span>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderLibrary() {
  els.blockKindTabs.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.kindFilter === activeKindFilter);
  });

  renderCurriculumFinder();
  renderBulkCurriculumPanel();
  renderLibraryInsight();
  renderScoreBookControls();
  const blocks = filteredBlocks();
  els.materialCount.textContent = blocks.length;

  if (!blocks.length) {
    els.materialGrid.innerHTML = `<div class="empty">조건에 맞는 블럭이 없습니다.</div>`;
    return;
  }

  const grouped = activeKindFilter === "practice" ? renderPracticeCategoryGroups(blocks) : renderKindGroups(blocks);

  els.materialGrid.innerHTML = grouped;
}

function selectedPracticeBlockCount() {
  return [...selectedBlockIds].map(getBlock).filter((block) => block?.kind === "practice").length;
}

function updateBulkCurriculumSelectedCount() {
  document.querySelectorAll("[data-selected-practice-count]").forEach((node) => {
    node.textContent = selectedPracticeBlockCount();
  });
  if (els.addSelectedToScoreBook) {
    els.addSelectedToScoreBook.disabled = !scoreBookDictionary().length || !selectedPracticeBlockCount();
  }
}

function renderBulkCurriculumPanel() {
  els.bulkCurriculumPanel.innerHTML = `
    <div class="bulk-curriculum-head">
      <div>
        <strong>선택 블럭 일괄 분류</strong>
        <span>먼저 학습 항목을 고른 뒤, 적용할 블럭을 여러 개 선택해 한 번에 연결할 수 있습니다.</span>
      </div>
      <div class="bulk-curriculum-status">
        <span>선택 블럭 <b data-selected-practice-count>${selectedPracticeBlockCount()}</b></span>
        <span>체크 항목 <b data-selected-skill-count>${selectedCurriculumSkills.size}</b></span>
      </div>
    </div>
    <div class="bulk-curriculum-search"><input type="search" data-bulk-curriculum-search value="${escapeHTML(bulkCurriculumSearch)}" placeholder="전체 학습 항목 검색" /></div>
    <section class="bulk-practice-metadata">
      <fieldset><legend>분류</legend>${PRACTICE_CATEGORIES.map((item) => `<label><input type="checkbox" data-bulk-category value="${escapeHTML(item)}" />${escapeHTML(item)}</label>`).join("")}</fieldset>
      <fieldset><legend>장르</legend>${PRACTICE_GENRES.map((item) => `<label><input type="checkbox" data-bulk-genre value="${escapeHTML(item)}" />${escapeHTML(item)}</label>`).join("")}</fieldset>
      <label class="bulk-tempo-field"><span>템포</span><input type="number" min="1" max="400" inputmode="numeric" data-bulk-tempo placeholder="BPM" /></label>
      <button class="secondary-button" type="button" data-apply-bulk-metadata>분류 · 장르 · 템포 적용</button>
    </section>
    <div class="bulk-curriculum-grid">
      ${CURRICULUM_AREAS.map(
        (area) => {
          const query = normalizeSkillText(bulkCurriculumSearch);
          const groups = area.groups.map((item) => ({ ...item, skills: item.skills.filter((entry) => !query || normalizeSkillText(`${item.label} ${entry.label}`).includes(query)) })).filter((item) => item.skills.length);
          return `
          <fieldset>
            <legend>${area.label} <b>${area.skills.filter((item) => selectedCurriculumSkills.has(item.id)).length}</b></legend>
            ${groups.map((item, index) => `<details ${query || index === 0 ? "open" : ""}><summary>${escapeHTML(item.label)}</summary><div class="bulk-skill-list">${item.skills.map((entry) => `<label class="${selectedCurriculumSkills.has(entry.id) ? "checked" : ""}"><input type="checkbox" data-bulk-curriculum-skill="${escapeHTML(entry.id)}" ${selectedCurriculumSkills.has(entry.id) ? "checked" : ""} />${escapeHTML(entry.label)}</label>`).join("")}</div></details>`).join("") || `<span class="empty-inline">검색 결과 없음</span>`}
          </fieldset>
        `;
        },
      ).join("")}
    </div>
    <div class="bulk-curriculum-actions">
      <button class="secondary-button" type="button" data-select-visible-practice-blocks>보이는 블럭 선택</button>
      <button class="secondary-button" type="button" data-clear-bulk-curriculum>체크 해제</button>
      <button class="secondary-button danger-text" type="button" data-remove-bulk-curriculum>선택 블럭에서 제거</button>
      <button class="primary-button" type="button" data-apply-bulk-curriculum>선택 블럭에 적용</button>
    </div>
  `;
}

function applyBulkPracticeMetadata() {
  const selectedIds = [...selectedBlockIds].filter((id) => getBlock(id)?.kind === "practice");
  if (!selectedIds.length) {
    showToast("먼저 실습 블럭을 선택하세요.");
    return;
  }
  const categories = [...els.bulkCurriculumPanel.querySelectorAll("[data-bulk-category]:checked")].map((input) => input.value);
  const genres = [...els.bulkCurriculumPanel.querySelectorAll("[data-bulk-genre]:checked")].map((input) => input.value);
  const tempo = String(els.bulkCurriculumPanel.querySelector("[data-bulk-tempo]")?.value || "").trim();
  if (!categories.length && !genres.length && !tempo) {
    showToast("적용할 분류, 장르 또는 템포를 입력하세요.");
    return;
  }
  const selectedSet = new Set(selectedIds);
  state.blocks = state.blocks.map((block) => {
    if (!selectedSet.has(block.id)) return block;
    const practice = normalizePractice(block.practice);
    return {
      ...block,
      practice: {
        ...practice,
        categories: categories.length ? categories : practice.categories,
        genres: genres.length ? genres : practice.genres,
        tempo: tempo || practice.tempo,
      },
      updatedAt: nowIso(),
    };
  });
  render();
  saveStateInBackground({}, `${selectedIds.length}개 실습 블럭의 정보를 일괄 저장했습니다.`);
}

function renderLibraryInsight() {
  const analysis = analyzeCurriculumBlocks(state.blocks);
  els.libraryInsight.innerHTML = `
    <div class="curriculum-map-head">
      <div>
        <strong>자료 진단</strong>
        <span>블럭에 연결한 학습 항목을 기준으로 자료 분포를 봅니다.</span>
      </div>
      <span class="count-pill">${analysis.practiceBlocks.length}</span>
    </div>
    ${renderCurriculumMap(analysis)}
  `;
}

function filteredChords() {
  const query = normalizeChordSearch(els.chordSearch?.value || "");
  return chordDictionary().filter((chord) => {
    const matchesLibrary = chordBelongsToLibrary(chord);
    const matchesStudent = activeChordLibrary !== "mine" || chordBelongsToActiveStudent(chord);
    const matchesCategory = activeChordCategory === "all" || chord.category === activeChordCategory;
    const matchesQuery = !query || normalizeChordSearch(chord.name).includes(query) || normalizeChordSearch(chord.fileName).includes(query);
    return matchesLibrary && matchesStudent && matchesCategory && matchesQuery;
  });
}

function renderChordDictionary() {
  if (!els.chordGrid) return;
  renderChordStudentFilter();
  const chords = filteredChords();
  renderChordLibraryTabs();
  renderChordCategoryTabs();
  els.chordGrid.innerHTML = chords.length ? renderChordCards(chords) : `<div class="empty">찾는 코드가 없습니다.</div>`;
  if (els.openChordBuilder) els.openChordBuilder.hidden = publicShareMode;
  document.querySelectorAll("[data-share-back-button]").forEach((button) => {
    button.hidden = !publicShareMode;
  });
}

function renderChordStudentFilter() {
  if (!els.chordStudentFilter) return;
  const shouldShow = !publicShareMode && activeChordLibrary === "mine";
  els.chordStudentFilter.hidden = !shouldShow;
  if (!shouldShow) return;
  if (!activeChordStudentFilter || !state.students.some((student) => student.id === activeChordStudentFilter)) {
    activeChordStudentFilter = activeStudentId || state.students[0]?.id || "";
  }
  els.chordStudentFilter.innerHTML = state.students
    .map((student) => `<option value="${escapeHTML(student.id)}" ${student.id === activeChordStudentFilter ? "selected" : ""}>${escapeHTML(student.name)}</option>`)
    .join("");
}

function renderChordLibraryTabs() {
  if (!els.chordLibraryTabs) return;
  const chords = chordDictionary();
  const libraries = [
    { key: "mine", label: "나의 코드" },
    { key: "dictionary", label: "코드 사전" },
  ];
  els.chordLibraryTabs.innerHTML = libraries
    .map((library) => {
      const count = chords.filter((chord) => chordBelongsToLibrary(chord, library.key) && (library.key !== "mine" || chordBelongsToActiveStudent(chord))).length;
      return `
        <button class="${activeChordLibrary === library.key ? "active" : ""}" type="button" data-chord-library="${library.key}">
          ${escapeHTML(library.label)} <span>${count}</span>
        </button>
      `;
    })
    .join("");
}

function renderChordCategoryTabs() {
  if (!els.chordCategoryTabs) return;
  const chords = chordDictionary().filter((chord) => chordBelongsToLibrary(chord) && (activeChordLibrary !== "mine" || chordBelongsToActiveStudent(chord)));
  els.chordCategoryTabs.innerHTML = CHORD_CATEGORY_TABS.map((tab) => {
    const count = tab.key === "all" ? chords.length : chords.filter((chord) => chord.category === tab.key).length;
    return `
      <button class="${activeChordCategory === tab.key ? "active" : ""}" type="button" data-chord-category="${tab.key}">
        ${escapeHTML(tab.label)} <span>${count}</span>
      </button>
    `;
  }).join("");
}

function renderChordCards(chords, { compact = false } = {}) {
  return chords
    .map(
      (chord) => `
        <article class="chord-card ${compact ? "compact" : ""}">
          <button class="chord-card-main" type="button" data-view-chord="${escapeHTML(chord.name)}" data-view-chord-file="${escapeHTML(chord.fileName)}">
            <strong>${escapeHTML(chord.name)}</strong>
            <span class="chord-category-badge">${escapeHTML(chordDisplayCategoryLabel(chord))}</span>
            <img src="${chord.src}" alt="${escapeHTML(chord.name)} 코드표" loading="lazy" />
          </button>
          ${
            !publicShareMode && chord.fileName?.startsWith("custom:")
              ? `
                <div class="chord-card-actions">
                  <button class="chord-edit-button" type="button" data-edit-custom-chord="${escapeHTML(chord.fileName)}">편집</button>
                  <button class="chord-delete-button" type="button" data-delete-custom-chord="${escapeHTML(chord.fileName)}">삭제</button>
                </div>
              `
              : ""
          }
        </article>
      `,
    )
    .join("");
}

function filteredRhythms() {
  const query = normalizeText(els.rhythmSearch?.value || "");
  return rhythmDictionary().filter((rhythm) => {
    const matchesCategory = activeRhythmCategory === "all" || rhythm.category === activeRhythmCategory;
    const haystack = normalizeText(`${rhythm.name} ${rhythmCategoryLabel(rhythm.category)} ${rhythm.meter} ${rhythm.unit}`);
    return matchesCategory && (!query || haystack.includes(query));
  });
}

function renderRhythmDictionary() {
  if (!els.rhythmGrid) return;
  renderRhythmCategoryTabs();
  const rhythms = filteredRhythms();
  els.rhythmGrid.innerHTML = rhythms.length
    ? rhythms
        .map(
          (rhythm) => `
            <article class="rhythm-card">
              <button class="rhythm-card-main" type="button" data-view-rhythm="${escapeHTML(rhythm.id)}">
                <strong>${escapeHTML(rhythm.name)}</strong>
                <span class="chord-category-badge">${escapeHTML(rhythmCategoryLabel(rhythm.category))} · ${escapeHTML(rhythm.meter)} · ${escapeHTML(String(rhythm.unit))}분</span>
                <img src="${rhythmSvg(rhythm)}" alt="${escapeHTML(rhythm.name)} 리듬표" loading="lazy" />
              </button>
              <div class="chord-card-actions">
                <button class="chord-edit-button" type="button" data-edit-rhythm="${escapeHTML(rhythm.id)}">편집</button>
                <button class="chord-delete-button" type="button" data-delete-rhythm="${escapeHTML(rhythm.id)}">삭제</button>
              </div>
            </article>
          `,
        )
        .join("")
    : `<div class="empty">저장된 리듬표가 없습니다.</div>`;
}

function renderRhythmCategoryTabs() {
  if (!els.rhythmCategoryTabs) return;
  const rhythms = rhythmDictionary();
  els.rhythmCategoryTabs.innerHTML = RHYTHM_CATEGORY_TABS.map((tab) => {
    const count = tab.key === "all" ? rhythms.length : rhythms.filter((rhythm) => rhythm.category === tab.key).length;
    return `
      <button class="${activeRhythmCategory === tab.key ? "active" : ""}" type="button" data-rhythm-category="${tab.key}">
        ${escapeHTML(tab.label)} <span>${count}</span>
      </button>
    `;
  }).join("");
}

function renderRhythmBuilderCategorySelect() {
  if (!els.rhythmBuilderCategory) return;
  els.rhythmBuilderCategory.innerHTML = RHYTHM_CATEGORY_TABS.filter((tab) => tab.key !== "all")
    .map((tab) => `<option value="${escapeHTML(tab.key)}" ${rhythmBuilder.category === tab.key ? "selected" : ""}>${escapeHTML(tab.label)}</option>`)
    .join("");
}

function openRhythmBuilder(options = {}) {
  stopRhythmPlayback();
  const editRhythm = options.editRhythm ? normalizeCustomRhythm(options.editRhythm) : null;
  rhythmBuilder = {
    id: editRhythm?.id || "",
    name: editRhythm?.name || "",
    category: editRhythm?.category || (activeRhythmCategory !== "all" ? activeRhythmCategory : "strum"),
    meter: editRhythm?.meter || "4/4",
    unit: editRhythm?.unit || 16,
    bars: editRhythm?.bars || 1,
    cells: editRhythm?.cells ? structuredClone(editRhythm.cells) : [],
    blockId: options.blockId || "",
    lessonId: options.lessonId || "",
    studentId: options.studentId || editRhythm?.studentId || "",
    attachToLesson: Boolean(options.attachToLesson),
    viewerContext: captureImageViewerContext(),
  };
  if (!RHYTHM_CATEGORY_TABS.some((tab) => tab.key === rhythmBuilder.category && tab.key !== "all")) rhythmBuilder.category = "strum";
  rhythmBuilder.cells = normalizeRhythmCells(rhythmBuilder.cells, rhythmSlotCount(rhythmBuilder.meter, rhythmBuilder.unit, rhythmBuilder.bars));
  els.rhythmBuilderName.value = rhythmBuilder.name;
  els.rhythmBuilderMeter.value = rhythmBuilder.meter;
  els.rhythmBuilderUnit.value = String(rhythmBuilder.unit);
  els.rhythmBuilderBars.value = String(rhythmBuilder.bars);
  renderRhythmBuilderCategorySelect();
  renderRhythmBuilder();
  syncRhythmPlaybackControls();
  els.rhythmBuilderDialog.showModal();
}

function renderRhythmBuilder() {
  if (!els.rhythmBuilderBoard) return;
  const count = rhythmSlotCount(rhythmBuilder.meter, rhythmBuilder.unit, rhythmBuilder.bars);
  rhythmBuilder.cells = normalizeRhythmCells(rhythmBuilder.cells, count);
  const unitLabel = `${rhythmBuilder.unit}분`;
  const preview = normalizeCustomRhythm({
    id: rhythmBuilder.id || "preview",
    name: rhythmBuilder.name || "리듬",
    category: rhythmBuilder.category,
    meter: rhythmBuilder.meter,
    unit: rhythmBuilder.unit,
    bars: rhythmBuilder.bars,
    cells: rhythmBuilder.cells,
  });
  const width = Math.max(720, count * 42 + 190);
  const height = 226;
  const left = 136;
  const right = width - 70;
  const step = (right - left) / Math.max(1, count - 1);
  const noteY = 70;
  const accentY = noteY - 18;
  const circleY = noteY + 34;
  const arrowY = noteY + 70;
  const codeChangeY = noteY + 104;
  const isFinger = rhythmBuilder.category === "finger";
  els.rhythmBuilderBoard.innerHTML = `
    <div class="rhythm-measure-meta">
      <strong>${escapeHTML(rhythmBuilder.meter)} · ${rhythmBuilder.bars}마디</strong>
      <span>${escapeHTML(unitLabel)} 기준 · 마디당 ${count / rhythmBuilder.bars}칸</span>
      ${isFinger ? "" : `<span class="rhythm-code-change-guide"><i>C</i> 코드 체인지</span>`}
    </div>
    <div class="rhythm-editor-canvas" style="--rhythm-aspect: ${width} / ${height};">
      <img src="${rhythmSvg(preview, { showTitle: false })}" alt="리듬 음표 미리보기" />
      ${rhythmBuilder.cells
        .map((cell, index) => {
          const x = ((left + index * step) / width) * 100;
          const markY = (circleY / height) * 100;
          const strokeY = (arrowY / height) * 100;
          const codeChangeTop = (codeChangeY / height) * 100;
          const accentTop = (accentY / height) * 100;
          return isFinger ? `
            <div class="rhythm-overlay-fingers" data-rhythm-slot="${index}" style="left:${x}%; top:${markY}%;" aria-label="${index + 1}번째 핑거링">
              ${[1, 2, 3, 4].map((finger) => `
                <button class="${cell.fingers?.includes(finger) ? "active" : ""}" type="button"
                  data-rhythm-finger="${index}:${finger}" aria-pressed="${cell.fingers?.includes(finger) ? "true" : "false"}">${finger}</button>
              `).join("")}
              <button class="rhythm-finger-mute ${cell.mute ? "active" : ""}" type="button"
                data-rhythm-mute="${index}" aria-pressed="${cell.mute ? "true" : "false"}">X</button>
            </div>
          ` : `
            <button
              class="rhythm-overlay-accent ${cell.accent ? "active" : ""}"
              type="button"
              style="left:${x}%; top:${accentTop}%;"
              data-rhythm-accent="${index}"
              aria-label="${index + 1}번째 악센트 바꾸기"
              aria-pressed="${cell.accent ? "true" : "false"}"
            ></button>
            <button
              class="rhythm-overlay-hit ${cell.hit === "circle" ? "is-circle" : "is-line"}"
              type="button"
              style="left:${x}%; top:${markY}%;"
              data-rhythm-hit="${index}"
              data-rhythm-slot="${index}"
              aria-label="${index + 1}번째 O 또는 대시 바꾸기"
            ></button>
            <button
              class="rhythm-overlay-stroke ${cell.stroke === "down" ? "is-down" : cell.stroke === "up" ? "is-up" : "is-none"}"
              type="button"
              style="left:${x}%; top:${strokeY}%;"
              data-rhythm-stroke="${index}"
              aria-label="${index + 1}번째 다운 업 바꾸기"
            ></button>
            <button
              class="rhythm-overlay-code-change ${cell.codeChange ? "active" : ""}"
              type="button"
              style="left:${x}%; top:${codeChangeTop}%;"
              data-rhythm-code-change="${index}"
              aria-label="${index + 1}번째 코드 체인지 표시"
              aria-pressed="${cell.codeChange ? "true" : "false"}"
            ></button>
          `;
        })
        .join("")}
    </div>
  `;
}

function rhythmPlaybackTempo() {
  const value = Number(els.rhythmPlaybackTempo?.value || rhythmPlayback.tempo || 90);
  return Math.min(220, Math.max(40, Number.isFinite(value) ? value : 90));
}

function syncRhythmPlaybackControls(value = rhythmPlayback.tempo) {
  rhythmPlayback.tempo = Math.min(220, Math.max(40, Number(value) || 90));
  if (els.rhythmPlaybackTempo) els.rhythmPlaybackTempo.value = String(rhythmPlayback.tempo);
  if (els.rhythmPlaybackTempoRange) els.rhythmPlaybackTempoRange.value = String(rhythmPlayback.tempo);
  if (els.toggleRhythmPlayback) els.toggleRhythmPlayback.textContent = rhythmPlayback.playing ? "정지" : "재생";
}

function rhythmCellSounds(cell) {
  if (rhythmBuilder.category === "finger") return Boolean(cell?.mute || cell?.fingers?.length);
  return cell?.hit === "circle";
}

function playRhythmClick(cell) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!rhythmPlayback.audioContext) rhythmPlayback.audioContext = new AudioContextClass();
  const context = rhythmPlayback.audioContext;
  if (context.state === "suspended") context.resume();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(cell?.accent ? 760 : 520, now);
  oscillator.frequency.exponentialRampToValueAtTime(cell?.accent ? 470 : 320, now + 0.07);
  gain.gain.setValueAtTime(cell?.accent ? 0.34 : 0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.12);
}

function playRhythmMetronomeClick(isDownbeat, delaySeconds = 0) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!rhythmPlayback.audioContext) rhythmPlayback.audioContext = new AudioContextClass();
  const context = rhythmPlayback.audioContext;
  if (context.state === "suspended") context.resume();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime + Math.max(0, delaySeconds);
  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(isDownbeat ? 1320 : 880, now);
  gain.gain.setValueAtTime(isDownbeat ? 0.22 : 0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.06);
}

function rhythmPlaybackBeatInfo(index) {
  const [beats, denominator] = String(rhythmBuilder.meter || "4/4").split("/").map(Number);
  const safeBeats = Number.isFinite(beats) && beats > 0 ? beats : 4;
  const safeDenominator = Number.isFinite(denominator) && denominator > 0 ? denominator : 4;
  const subdivisionsPerBeat = rhythmBuilder.unit / safeDenominator;
  if (subdivisionsPerBeat < 1) {
    const beatsPerSlot = Math.max(1, Math.round(1 / subdivisionsPerBeat));
    const beatAtSlot = index * beatsPerSlot;
    return {
      clicks: Array.from({ length: beatsPerSlot }, (_, offset) => ({
        isDownbeat: (beatAtSlot + offset) % safeBeats === 0,
        offsetRatio: offset / beatsPerSlot,
      })),
      denominator: safeDenominator,
    };
  }
  const safeSubdivisions = Math.max(1, Math.round(subdivisionsPerBeat));
  const slotsPerBar = safeBeats * safeSubdivisions;
  const indexInBar = index % slotsPerBar;
  return {
    clicks: indexInBar % safeSubdivisions === 0 ? [{ isDownbeat: indexInBar === 0, offsetRatio: 0 }] : [],
    denominator: safeDenominator,
  };
}

function highlightRhythmPlaybackSlot(index = -1) {
  els.rhythmBuilderBoard?.querySelectorAll("[data-rhythm-slot]").forEach((element) => {
    element.classList.toggle("is-playing", Number(element.dataset.rhythmSlot) === index);
  });
}

function rhythmPlaybackStep() {
  if (!rhythmPlayback.playing || !rhythmBuilder.cells.length) return;
  const index = rhythmPlayback.index % rhythmBuilder.cells.length;
  const cell = rhythmBuilder.cells[index];
  const beat = rhythmPlaybackBeatInfo(index);
  const slotMs = (60000 / rhythmPlaybackTempo()) * (beat.denominator / rhythmBuilder.unit);
  highlightRhythmPlaybackSlot(index);
  beat.clicks.forEach((click) => playRhythmMetronomeClick(click.isDownbeat, (slotMs / 1000) * click.offsetRatio));
  if (rhythmCellSounds(cell)) playRhythmClick(cell);
  rhythmPlayback.index = (index + 1) % rhythmBuilder.cells.length;
  rhythmPlayback.timer = window.setTimeout(rhythmPlaybackStep, slotMs);
}

function startRhythmPlayback() {
  if (!rhythmBuilder.cells.length) return;
  rhythmPlayback.tempo = rhythmPlaybackTempo();
  rhythmPlayback.playing = true;
  rhythmPlayback.index = 0;
  syncRhythmPlaybackControls();
  rhythmPlaybackStep();
}

function stopRhythmPlayback() {
  rhythmPlayback.playing = false;
  rhythmPlayback.index = 0;
  window.clearTimeout(rhythmPlayback.timer);
  rhythmPlayback.timer = null;
  highlightRhythmPlaybackSlot(-1);
  syncRhythmPlaybackControls();
}

function toggleRhythmPlayback() {
  if (rhythmPlayback.playing) stopRhythmPlayback();
  else startRhythmPlayback();
}

function syncRhythmBuilderOptions() {
  stopRhythmPlayback();
  rhythmBuilder.meter = els.rhythmBuilderMeter.value;
  rhythmBuilder.unit = Number(els.rhythmBuilderUnit.value);
  rhythmBuilder.bars = Number(els.rhythmBuilderBars.value) === 2 ? 2 : 1;
  rhythmBuilder.category = els.rhythmBuilderCategory.value;
  rhythmBuilder.cells = normalizeRhythmCells(rhythmBuilder.cells, rhythmSlotCount(rhythmBuilder.meter, rhythmBuilder.unit, rhythmBuilder.bars));
  renderRhythmBuilder();
}

function toggleRhythmHit(index) {
  const cell = rhythmBuilder.cells[index];
  if (!cell) return;
  cell.hit = cell.hit === "circle" ? "line" : "circle";
  cell.strokeManual = false;
  cell.stroke = cell.hit === "circle" ? (index % 2 === 0 ? "down" : "up") : "none";
  renderRhythmBuilder();
}

function toggleRhythmStroke(index) {
  const cell = rhythmBuilder.cells[index];
  if (!cell) return;
  cell.stroke = cell.stroke === "down" ? "up" : cell.stroke === "up" ? "none" : "down";
  cell.strokeManual = true;
  renderRhythmBuilder();
}

function toggleRhythmAccent(index) {
  const cell = rhythmBuilder.cells[index];
  if (!cell) return;
  cell.accent = !cell.accent;
  renderRhythmBuilder();
}

function toggleRhythmCodeChange(index) {
  const cell = rhythmBuilder.cells[index];
  if (!cell) return;
  cell.codeChange = !cell.codeChange;
  renderRhythmBuilder();
}

function toggleRhythmFinger(index, finger) {
  const cell = rhythmBuilder.cells[index];
  if (!cell || finger < 1 || finger > 4) return;
  const fingers = new Set(cell.fingers || []);
  if (fingers.has(finger)) fingers.delete(finger);
  else {
    fingers.add(finger);
    cell.mute = false;
  }
  cell.fingers = [...fingers].sort();
  renderRhythmBuilder();
}

function toggleRhythmMute(index) {
  const cell = rhythmBuilder.cells[index];
  if (!cell) return;
  cell.mute = !cell.mute;
  if (cell.mute) cell.fingers = [];
  renderRhythmBuilder();
}

function openRhythmViewer(rhythmId) {
  const rhythm = rhythmDictionary().find((item) => item.id === rhythmId);
  if (!rhythm) {
    showToast("리듬표를 찾을 수 없습니다.");
    return;
  }
  openImageViewerItems([{ src: rhythmSvg(rhythm), title: `${rhythm.name} 리듬표` }], 0, { mode: "rhythm" });
}

function saveCustomRhythmFromBuilder() {
  const name = els.rhythmBuilderName.value.trim();
  if (!name) {
    showToast("리듬 이름을 입력해주세요.");
    return;
  }
  const rhythm = normalizeCustomRhythm({
    id: rhythmBuilder.id || uid("rhythm"),
    name,
    category: els.rhythmBuilderCategory.value || rhythmBuilder.category || "custom",
    meter: els.rhythmBuilderMeter.value || rhythmBuilder.meter,
    unit: Number(els.rhythmBuilderUnit.value || rhythmBuilder.unit),
    bars: Number(els.rhythmBuilderBars.value) === 2 ? 2 : 1,
    cells: rhythmBuilder.cells,
    studentId: rhythmBuilder.studentId,
    updatedAt: nowIso(),
  });
  state.customRhythms = [
    rhythm,
    ...(state.customRhythms || []).filter((item) => item.id !== rhythm.id),
  ];
  if (rhythmBuilder.attachToLesson) {
    const block = ensurePendingBlankBlock();
    block.rhythms = normalizeRhythmIds([...(block.rhythms || []), rhythm.id]);
    block.updatedAt = nowIso();
    pendingBlockIds.add(block.id);
  }
  if (rhythmBuilder.blockId === "__editing__") {
    editingBlockRhythmIds = normalizeRhythmIds([...editingBlockRhythmIds, rhythm.id]);
    renderBlockAssetLists();
  } else if (rhythmBuilder.blockId && rhythmBuilder.lessonId && rhythmBuilder.studentId) {
    const local = lessonBlockAssets(rhythmBuilder.studentId, rhythmBuilder.lessonId, rhythmBuilder.blockId, true);
    local.assets.rhythms = normalizeRhythmIds([...local.assets.rhythms, rhythm.id]);
    local.lesson.updatedAt = nowIso();
  } else if (rhythmBuilder.blockId) {
    const sourceBlock = getBlock(rhythmBuilder.blockId);
    if (sourceBlock) {
      sourceBlock.rhythms = normalizeRhythmIds([...(sourceBlock.rhythms || []), rhythm.id]);
      sourceBlock.updatedAt = nowIso();
    }
  }
  activeRhythmCategory = rhythm.category;
  els.rhythmBuilderDialog.close();
  render();
  if (els.rhythmPickerDialog?.open) renderRhythmPickerGrid();
  saveStateInBackground({}, `${rhythm.name} 리듬표를 저장했습니다.`);
}

function editCustomRhythm(rhythmId) {
  const rhythm = rhythmDictionary().find((item) => item.id === rhythmId);
  if (!rhythm) {
    showToast("편집할 리듬표를 찾을 수 없습니다.");
    return;
  }
  openRhythmBuilder({ editRhythm: rhythm });
}

function deleteCustomRhythm(rhythmId) {
  const rhythm = rhythmDictionary().find((item) => item.id === rhythmId);
  if (!rhythm) {
    showToast("삭제할 리듬표를 찾을 수 없습니다.");
    return;
  }
  if (!window.confirm(`${rhythm.name} 리듬표를 삭제할까요?`)) return;
  state.customRhythms = (state.customRhythms || []).filter((item) => item.id !== rhythm.id);
  state.blocks = state.blocks.map((block) => ({
    ...block,
    rhythms: normalizeRhythmIds(block.rhythms || []).filter((id) => id !== rhythm.id),
    updatedAt: nowIso(),
  }));
  selectedRhythmIds = selectedRhythmIds.filter((id) => id !== rhythm.id);
  render();
  if (els.rhythmPickerDialog?.open) renderRhythmPickerGrid();
  saveStateInBackground({}, `${rhythm.name} 리듬표를 삭제했습니다.`);
}

function lickBoardMarkup(lick, { editable = false, compact = false } = {}) {
  const normalized = normalizeCustomLick(lick);
  const noteMap = new Map(normalized.notes.map((note) => [`${note.slot}:${note.string}`, note]));
  const measureMarkup = Array.from({ length: normalized.bars }, (_, barIndex) => {
    const cells = Array.from({ length: 6 }, (_, stringIndex) => {
      const string = stringIndex + 1;
      return Array.from({ length: LICK_SLOTS_PER_BAR }, (_, localSlot) => {
        const slot = barIndex * LICK_SLOTS_PER_BAR + localSlot;
        const note = noteMap.get(`${slot}:${string}`);
        const selected = editable && note?.id === lickBuilder.selectedNoteId;
        const durationClass = note ? ` duration-${note.duration}` : "";
        return `
          <button class="lick-tab-cell${note ? " has-note" : ""}${selected ? " selected" : ""}${durationClass}" type="button"
            ${editable ? `data-lick-slot="${slot}" data-lick-string="${string}"` : "disabled"}
            aria-label="${barIndex + 1}마디 ${localSlot + 1}번째 위치 ${string}번 줄${note ? ` ${note.fret}프렛` : ""}">
            ${note ? `<span class="lick-fret-number" data-lick-note-id="${escapeHTML(note.id)}">${note.fret}</span>` : ""}
          </button>
        `;
      }).join("");
    }).join("");
    return `
      <section class="lick-measure${compact ? " compact" : ""}" aria-label="${barIndex + 1}마디">
        <span class="lick-measure-number">${barIndex + 1}</span>
        <span class="lick-tab-label">TAB</span>
        <div class="lick-tab-grid">${cells}</div>
      </section>
    `;
  }).join("");
  return `<div class="lick-score${editable ? " is-editable" : ""}${compact ? " is-compact" : ""}">${measureMarkup}</div>`;
}

function renderLickDictionary() {
  if (!els.lickGrid) return;
  const query = String(els.lickSearch?.value || "").trim().toLowerCase();
  const allLicks = lickDictionary();
  if (els.lickCategoryTabs) {
    els.lickCategoryTabs.innerHTML = LICK_CATEGORY_TABS.map((tab) => {
      const count = tab.key === "all" ? allLicks.length : allLicks.filter((lick) => lick.category === tab.key).length;
      return `<button class="${activeLickCategory === tab.key ? "active" : ""}" type="button" data-lick-category="${tab.key}">${escapeHTML(tab.label)} <span>${count}</span></button>`;
    }).join("");
  }
  const licks = allLicks.filter((lick) => {
    const matchesCategory = activeLickCategory === "all" || lick.category === activeLickCategory;
    return matchesCategory && (!query || lick.name.toLowerCase().includes(query) || String(lick.order).includes(query));
  });
  els.lickGrid.innerHTML = licks.length
    ? licks.map((lick) => `
        <article class="lick-card">
          <button class="lick-card-main" type="button" data-view-lick="${escapeHTML(lick.id)}">
            <span class="lick-card-heading"><strong>Blues Lick ${lick.order}</strong><small>블루스</small></span>
            <span class="lick-image-frame"><img src="${escapeHTML(lick.src)}" alt="Blues Lick ${lick.order} 악보" loading="lazy" /></span>
          </button>
        </article>
      `).join("")
    : `<div class="empty">조건에 맞는 릭이 없습니다.</div>`;
}

function openLickBuilder(lick = null) {
  const source = lick ? normalizeCustomLick(lick) : null;
  lickBuilder = {
    id: source?.id || "",
    name: source?.name || "",
    bars: source?.bars || 1,
    duration: 8,
    notes: source ? structuredClone(source.notes) : [],
    selectedNoteId: "",
  };
  els.lickBuilderName.value = lickBuilder.name;
  els.lickBuilderBars.value = String(lickBuilder.bars);
  renderLickBuilder();
  els.lickBuilderDialog.showModal();
}

function renderLickBuilder() {
  if (!els.lickBuilderBoard) return;
  lickBuilder.notes = normalizeLickNotes(lickBuilder.notes, lickBuilder.bars);
  document.querySelectorAll("[data-lick-duration]").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.lickDuration) === lickBuilder.duration);
  });
  els.deleteLickNote.disabled = !lickBuilder.selectedNoteId;
  els.lickBuilderBoard.innerHTML = lickBoardMarkup({
    id: lickBuilder.id || "preview",
    name: lickBuilder.name || "릭",
    bars: lickBuilder.bars,
    notes: lickBuilder.notes,
  }, { editable: true });
}

function beginLickFretInput(cell) {
  const slot = Number(cell.dataset.lickSlot);
  const string = Number(cell.dataset.lickString);
  const existing = lickBuilder.notes.find((note) => note.slot === slot && note.string === string);
  lickBuilder.selectedNoteId = existing?.id || "";
  els.deleteLickNote.disabled = !existing;
  cell.querySelector(".lick-fret-input")?.remove();
  const input = document.createElement("input");
  input.className = "lick-fret-input";
  input.type = "number";
  input.inputMode = "numeric";
  input.min = "0";
  input.max = "24";
  input.value = existing ? String(existing.fret) : "";
  cell.append(input);
  input.focus();
  input.select();
  let cancelled = false;
  const commit = () => {
    if (cancelled || !input.isConnected) return;
    const raw = input.value.trim();
    if (raw !== "") {
      const fret = Math.min(24, Math.max(0, Number(raw) || 0));
      if (existing) {
        existing.fret = fret;
        existing.duration = lickBuilder.duration;
        lickBuilder.selectedNoteId = existing.id;
      } else {
        const note = { id: uid("lick-note"), slot, string, fret, duration: lickBuilder.duration };
        lickBuilder.notes.push(note);
        lickBuilder.selectedNoteId = note.id;
      }
    }
    renderLickBuilder();
  };
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      input.blur();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      cancelled = true;
      renderLickBuilder();
    }
  });
  input.addEventListener("blur", commit, { once: true });
}

function deleteSelectedLickNote() {
  if (!lickBuilder.selectedNoteId) return;
  lickBuilder.notes = lickBuilder.notes.filter((note) => note.id !== lickBuilder.selectedNoteId);
  lickBuilder.selectedNoteId = "";
  renderLickBuilder();
}

function saveCustomLick() {
  const lick = normalizeCustomLick({
    id: lickBuilder.id || uid("lick"),
    name: els.lickBuilderName.value,
    bars: lickBuilder.bars,
    notes: lickBuilder.notes,
    updatedAt: nowIso(),
  });
  state.customLicks = [lick, ...(state.customLicks || []).filter((item) => item.id !== lick.id)];
  els.lickBuilderDialog.close();
  renderLickDictionary();
  saveStateInBackground({}, `${lick.name} 릭을 저장했습니다.`);
}

function openLickViewer(lickId) {
  const lick = getLickById(lickId);
  if (!lick) return;
  const visibleLicks = lickDictionary().filter((item) => activeLickCategory === "all" || item.category === activeLickCategory);
  const items = visibleLicks.map((item) => ({
    src: item.src,
    title: `Blues Lick ${item.order}`,
    lickId: item.id,
  }));
  const index = Math.max(0, visibleLicks.findIndex((item) => item.id === lick.id));
  imageViewerStack = [];
  openImageViewerItems(items, index, { mode: "lick" });
}

function deleteCustomLick(lickId) {
  const lick = getLickById(lickId);
  if (!lick || !window.confirm(`${lick.name} 릭을 삭제할까요?`)) return;
  state.customLicks = (state.customLicks || []).filter((item) => item.id !== lick.id);
  if (els.lickViewerDialog?.open) els.lickViewerDialog.close();
  renderLickDictionary();
  saveStateInBackground({}, `${lick.name} 릭을 삭제했습니다.`);
}

function ensurePendingBlankBlock() {
  const date = els.lessonDate?.value || today();
  const student = getActiveStudent();
  const studentName = student?.name || "학생";
  const existing = [...pendingBlockIds].map(getBlock).find((block) => block?.kind === "blank" && block.lessonDate === date && block.studentId === student?.id);
  if (existing) return existing;
  const block = {
    id: uid("blk"),
    kind: "blank",
    title: `${formatDate(date)} ${studentName} 만들기 블럭`,
    summary: "이 날짜에 그린 코드와 리듬을 모아둔 블럭입니다.",
    tags: ["만들기"],
    lessonDate: date,
    studentId: student?.id || "",
    chords: [],
    rhythms: [],
    scores: [],
    resources: [],
    updatedAt: nowIso(),
  };
  state.blocks = [block, ...state.blocks];
  return block;
}

function renderBlockChordDictionary(block, { editable = false } = {}) {
  const chordNames = normalizeChordNames(block.chords || []);
  if (!chordNames.length && !editable) return "";

  const foundChords = chordNames.map(getChordByName).filter(Boolean);
  const missingChords = chordNames.filter((name) => !getChordByName(name));
  return `
    <details class="used-chord-panel">
      <summary>
        <span>사용 코드 ${chordNames.length}개</span>
        ${editable ? `<button class="secondary-button mini-button" type="button" data-open-chord-picker="${block.id}">코드표 추가</button>` : ""}
      </summary>
      <div class="used-chord-grid">
        ${chordNames.length ? "" : `<span class="empty-inline">아직 연결된 코드표가 없습니다.</span>`}
        ${foundChords.length ? renderChordCards(foundChords, { compact: true }) : ""}
        ${missingChords.map((name) => `<span class="missing-chord">${escapeHTML(name)}</span>`).join("")}
      </div>
    </details>
  `;
}

function renderBlockRhythmDictionary(block, { editable = false, studentId = "", lessonId = "" } = {}) {
  const rhythmIds = normalizeRhythmIds(block.rhythms || []);
  if (!rhythmIds.length && !editable) return "";
  const rhythms = rhythmIds.map(getRhythmById).filter(Boolean);
  const missing = rhythmIds.filter((id) => !getRhythmById(id));
  return `
    <details class="used-chord-panel">
      <summary>
        <span>사용 리듬 ${rhythmIds.length}개</span>
        ${editable ? `<button class="secondary-button mini-button" type="button" data-open-rhythm-picker="${block.id}">리듬표 추가</button>` : ""}
      </summary>
      <div class="used-rhythm-grid">
        ${rhythmIds.length ? "" : `<span class="empty-inline">아직 연결된 리듬표가 없습니다.</span>`}
        ${rhythms
          .map(
            (rhythm) => `
              <article class="linked-rhythm-card">
                <button class="rhythm-card compact" type="button" data-view-rhythm="${escapeHTML(rhythm.id)}">
                  <strong>${escapeHTML(rhythm.name)}</strong>
                  <img src="${rhythmSvg(rhythm)}" alt="${escapeHTML(rhythm.name)} 리듬표" loading="lazy" />
                </button>
                ${editable ? `<div class="linked-rhythm-actions">
                  <button type="button" data-edit-rhythm="${escapeHTML(rhythm.id)}">수정</button>
                  <button class="danger-text" type="button" data-detach-block-rhythm="${escapeHTML(rhythm.id)}" data-block-id="${escapeHTML(block.id)}" data-student-id="${escapeHTML(studentId)}" data-lesson-id="${escapeHTML(lessonId)}">삭제</button>
                </div>` : ""}
              </article>
            `,
          )
          .join("")}
        ${missing.map(() => `<span class="missing-chord">리듬표를 불러오지 못했습니다.</span>`).join("")}
      </div>
    </details>
  `;
}

function renderBlockCopyLinks(block) {
  const ids = normalizeCopyLinkIds(block.copyLinkIds || []);
  const items = ids.map(getCopyLink).filter(Boolean);
  if (!items.length) return "";
  return `<details class="used-chord-panel copy-link-panel">
    <summary><span>카피 ${items.length}개</span></summary>
    <div class="copy-resource-list">
      ${items.map((item) => `<div>
        <a class="audio-button copy-resource-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">카피 · ${escapeHTML(item.name)}</a>
        ${item.content ? `<div class="copy-resource-description">${escapeHTML(item.content)}</div>` : ""}
      </div>`).join("")}
    </div>
  </details>`;
}

function filteredPickerChords() {
  const query = normalizeChordSearch(els.chordPickerSearch?.value || "");
  const chords = chordDictionary();
  if (!query) return chords;
  return chords.filter((chord) => normalizeChordSearch(chord.name).includes(query) || normalizeChordSearch(chord.fileName).includes(query));
}

function renderChordPickerGrid() {
  if (!els.chordPickerGrid) return;
  const chords = filteredPickerChords();
  const selectedChordSet = new Set(selectedChordNames);
  els.chordPickerGrid.innerHTML = chords.length
    ? chords
        .map(
          (chord) => `
            <button class="chord-card picker-card ${selectedChordSet.has(chord.fileName) ? "selected" : ""}" type="button" data-picker-chord="${escapeHTML(chord.fileName)}">
              <strong>${escapeHTML(chord.name)}</strong>
              <img src="${chord.src}" alt="${escapeHTML(chord.name)} 코드표" loading="lazy" />
              <span>${escapeHTML(chordDisplayCategoryLabel(chord))} · ${selectedChordSet.has(chord.fileName) ? "선택됨" : "선택"}</span>
            </button>
          `,
        )
        .join("")
    : `<div class="empty">찾는 코드가 없습니다.</div>`;
  renderSelectedChordOrder();
}

function renderSelectedChordOrder() {
  if (!els.selectedChordOrder) return;
  if (!selectedChordNames.length) {
    els.selectedChordOrder.innerHTML = `<span class="empty-inline">선택한 코드가 없습니다.</span>`;
    return;
  }
  els.selectedChordOrder.innerHTML = selectedChordNames
    .map((name, index) => {
      const chord = getChordByName(name);
      const label = chord?.name || name;
      return `
        <span class="selected-chord-pill" draggable="true" data-selected-chord="${escapeHTML(name)}" data-selected-chord-index="${index}">
          <span class="drag-handle" aria-hidden="true">↕</span>
          <b>${escapeHTML(label)}</b>
          <button class="icon-button tiny-button" type="button" data-remove-selected-chord="${escapeHTML(name)}" aria-label="${escapeHTML(label)} 제거">×</button>
        </span>
      `;
    })
    .join("");
}

function openChordPicker(blockId) {
  const block = blockId === "__editing__" ? null : getBlock(blockId);
  if (blockId !== "__editing__" && !block) return;
  els.chordPickerBlockId.value = blockId;
  els.chordPickerSearch.value = "";
  const chordNames = blockId === "__editing__" ? editingBlockChordNames : block.chords || [];
  selectedChordNames = normalizeChordNames(chordNames).map((name) => getChordByName(name)?.fileName || name);
  renderChordPickerGrid();
  els.chordPickerDialog.showModal();
}

function saveChordPickerSelection() {
  if (els.chordPickerBlockId.value === "__editing__") {
    editingBlockChordNames = [...selectedChordNames];
    renderBlockAssetLists();
    els.chordPickerDialog.close();
    return;
  }
  const block = getBlock(els.chordPickerBlockId.value);
  if (!block) return;
  block.chords = [...selectedChordNames];
  block.updatedAt = nowIso();
  els.chordPickerDialog.close();
  render();
  saveStateInBackground({}, "코드표를 연결했습니다.");
}

function filteredPickerRhythms() {
  const query = normalizeText(els.rhythmPickerSearch?.value || "");
  return rhythmDictionary().filter((rhythm) => {
    const haystack = normalizeText(`${rhythm.name} ${rhythmCategoryLabel(rhythm.category)} ${rhythm.meter} ${rhythm.unit}`);
    return !query || haystack.includes(query);
  });
}

function renderRhythmPickerGrid() {
  if (!els.rhythmPickerGrid) return;
  const rhythms = filteredPickerRhythms();
  const selectedSet = new Set(selectedRhythmIds);
  els.rhythmPickerGrid.innerHTML = rhythms.length
    ? rhythms
        .map(
          (rhythm) => `
            <article class="rhythm-picker-item">
              <button class="rhythm-card picker-card ${selectedSet.has(rhythm.id) ? "selected" : ""}" type="button" data-picker-rhythm="${escapeHTML(rhythm.id)}">
                <strong>${escapeHTML(rhythm.name)}</strong>
                <img src="${rhythmSvg(rhythm)}" alt="${escapeHTML(rhythm.name)} 리듬표" loading="lazy" />
                <span>${escapeHTML(rhythmCategoryLabel(rhythm.category))} · ${selectedSet.has(rhythm.id) ? "선택됨" : "선택"}</span>
              </button>
              <div class="rhythm-picker-actions">
                <button type="button" data-edit-rhythm="${escapeHTML(rhythm.id)}">수정</button>
                <button class="danger" type="button" data-delete-rhythm="${escapeHTML(rhythm.id)}">삭제</button>
              </div>
            </article>
          `,
        )
        .join("")
    : `<div class="empty">찾는 리듬표가 없습니다.</div>`;
  renderSelectedRhythmOrder();
}

function renderSelectedRhythmOrder() {
  if (!els.selectedRhythmOrder) return;
  if (!selectedRhythmIds.length) {
    els.selectedRhythmOrder.innerHTML = `<span class="empty-inline">선택한 리듬표가 없습니다.</span>`;
    return;
  }
  els.selectedRhythmOrder.innerHTML = selectedRhythmIds
    .map((id) => {
      const rhythm = getRhythmById(id);
      const label = rhythm?.name || id;
      return `
        <span class="selected-chord-pill">
          <b>${escapeHTML(label)}</b>
          <button class="icon-button tiny-button" type="button" data-remove-selected-rhythm="${escapeHTML(id)}" aria-label="${escapeHTML(label)} 제거">×</button>
        </span>
      `;
    })
    .join("");
}

function openRhythmPicker(blockId) {
  const block = blockId === "__editing__" ? null : getBlock(blockId);
  if (blockId !== "__editing__" && !block) return;
  els.rhythmPickerBlockId.value = blockId;
  els.rhythmPickerSearch.value = "";
  selectedRhythmIds = normalizeRhythmIds(blockId === "__editing__" ? editingBlockRhythmIds : block.rhythms || []);
  renderRhythmPickerGrid();
  els.rhythmPickerDialog.showModal();
}

function saveRhythmPickerSelection() {
  if (els.rhythmPickerBlockId.value === "__editing__") {
    editingBlockRhythmIds = [...selectedRhythmIds];
    renderBlockAssetLists();
    els.rhythmPickerDialog.close();
    return;
  }
  const block = getBlock(els.rhythmPickerBlockId.value);
  if (!block) return;
  block.rhythms = [...selectedRhythmIds];
  block.updatedAt = nowIso();
  els.rhythmPickerDialog.close();
  render();
  saveStateInBackground({}, "리듬표를 연결했습니다.");
}

function detachRhythmFromBlock(button) {
  const rhythmId = button.dataset.detachBlockRhythm;
  const blockId = button.dataset.blockId;
  const studentId = button.dataset.studentId || "";
  const lessonId = button.dataset.lessonId || "";
  const rhythm = getRhythmById(rhythmId);
  const local = studentId && lessonId ? lessonBlockAssets(studentId, lessonId, blockId, false) : null;
  let changed = false;
  if (local?.assets.rhythms.includes(rhythmId)) {
    local.assets.rhythms = local.assets.rhythms.filter((id) => id !== rhythmId);
    local.lesson.updatedAt = nowIso();
    changed = true;
  } else {
    const block = getBlock(blockId);
    if (block?.rhythms?.includes(rhythmId)) {
      block.rhythms = normalizeRhythmIds(block.rhythms).filter((id) => id !== rhythmId);
      block.updatedAt = nowIso();
      changed = true;
    }
  }
  if (!changed) return;
  render();
  if (els.blockViewerDialog?.open && els.blockViewerDialog.dataset.blockId === blockId) {
    const block = getBlock(blockId);
    if (block) els.blockViewerContent.innerHTML = renderBlockViewerContent(block);
  }
  saveStateInBackground({ mode: "overwrite" }, `${rhythm?.name || "리듬표"}를 블럭에서 삭제했습니다.`);
}

function reorderSelectedChord(fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return;
  if (fromIndex >= selectedChordNames.length || toIndex >= selectedChordNames.length) return;
  const next = [...selectedChordNames];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  selectedChordNames = next;
}

function imageViewerStudentId() {
  const item = imageViewer.items[imageViewer.index];
  return item?.studentId || currentPracticeStudent()?.id || "";
}

function chordBuilderStudentId() {
  if (publicShareMode) return activeShareStudentId || state.students[0]?.id || "";
  if (els.imageViewerDialog?.open && imageViewer.mode === "score") return imageViewerStudentId();
  if (currentView === "chords" && activeChordLibrary === "mine") return activeChordStudentId();
  if (currentView === "rooms" || currentView === "progress") return activeStudentId || "";
  return "";
}

function openChordBuilder(options = {}) {
  if (publicShareMode) {
    showToast("코드 그리기는 관리자 화면에서만 사용할 수 있습니다.");
    return;
  }
  const editChord = options.editChord ? normalizeCustomChord(options.editChord) : null;
  chordBuilder = {
    id: editChord?.id || "",
    baseFret: editChord?.baseFret || 1,
    positions: editChord?.positions ? structuredClone(editChord.positions) : [],
    openStrings: editChord?.openStrings ? structuredClone(editChord.openStrings) : [],
    showNotes: true,
    rootMode: false,
    studentId: options.studentId ?? editChord?.studentId ?? chordBuilderStudentId(),
    blockId: options.blockId ?? (els.imageViewerDialog?.open && imageViewer.mode === "score" ? currentImageViewerBlock()?.id || "" : ""),
    lessonId: options.lessonId ?? (els.imageViewerDialog?.open && imageViewer.mode === "score" ? imageViewer.items[imageViewer.index]?.lessonId || "" : ""),
    attachToLesson: Boolean(options.attachToLesson),
    category: editChord?.category || options.category || "custom",
    tones: editChord?.tones || "",
    viewerContext: captureImageViewerContext(),
  };
  els.chordBuilderName.value = editChord?.name || "";
  els.chordBuilderTones.value = editChord?.tones || "";
  renderChordBuilderCategorySelect();
  renderChordBuilder();
  els.chordBuilderDialog.showModal();
}

function renderChordBuilderCategorySelect() {
  if (!els.chordBuilderCategory) return;
  const categories = CHORD_CATEGORY_TABS.filter((tab) => !["all"].includes(tab.key));
  els.chordBuilderCategory.innerHTML = categories
    .map((tab) => `<option value="${escapeHTML(tab.key)}" ${chordBuilder.category === tab.key ? "selected" : ""}>${escapeHTML(tab.label)}</option>`)
    .join("");
}

function openCustomChordEditor(fileName) {
  const chord = chordDictionary().find((item) => item.fileName === fileName);
  if (!chord || !fileName.startsWith("custom:")) {
    showToast("편집할 커스텀 코드표를 찾을 수 없습니다.");
    return;
  }
  openChordBuilder({ editChord: chord });
}

function deleteCustomChord(fileName) {
  const chord = chordDictionary().find((item) => item.fileName === fileName);
  if (!chord || !fileName.startsWith("custom:")) {
    showToast("삭제할 커스텀 코드표를 찾을 수 없습니다.");
    return;
  }
  if (!window.confirm(`${chord.name} 코드표를 삭제할까요?`)) return;
  state.customChords = (state.customChords || []).filter((item) => item.id !== chord.id);
  state.blocks = state.blocks.map((block) =>
    ({
      ...block,
      chords: normalizeChordNames(block.chords || []).filter((name) => name !== fileName),
      updatedAt: nowIso(),
    }),
  );
  state.students.forEach((student) => {
    (student.lessons || []).forEach((lesson) => {
      Object.values(lesson.blockAssets || {}).forEach((assets) => {
        assets.chords = normalizeChordNames(assets.chords || []).filter((name) => name !== fileName);
        assets.chordOrder = normalizeChordNames(assets.chordOrder || []).filter((name) => name !== fileName);
      });
    });
  });
  render();
  refreshImageViewerChordGrid();
  saveStateInBackground({}, `${chord.name} 코드표를 삭제했습니다.`);
}

function renderChordBuilder() {
  if (!els.chordBuilderBoard) return;
  const baseFret = Math.max(1, Number(chordBuilder.baseFret || 1));
  els.chordBuilderFretLabel.textContent = `${baseFret}-${baseFret + 3}프렛`;
  els.chordBuilderPrevFret.disabled = baseFret <= 1;
  const positionMap = new Map(chordBuilder.positions.map((position) => [`${position.string}:${position.fret}`, position]));
  const openMap = openStringEntryMap(chordBuilder.openStrings);
  const displayStrings = GUITAR_STRINGS.map((string, index) => ({ ...string, index })).reverse();
  const fretLabels = [0, 1, 2, 3].map((index) => `<span class="chord-builder-fret-label">${baseFret + index}</span>`).join("");
  const stringLabels = displayStrings.map((string) => `<span>${string.label}</span>`).join("");
  const openButtons = displayStrings
    .map((string) => {
      const openEntry = openMap.get(string.index);
      const isOpen = Boolean(openEntry);
      return `
        <button class="chord-builder-open-string ${isOpen ? "active" : ""} ${openEntry?.root ? "root" : ""}" type="button" data-chord-open-string="${string.index}" aria-label="${string.label} 개방현 ${string.note}">
          <b>${escapeHTML(string.note)}</b>
          <span>${isOpen ? `0${openEntry?.root ? " R" : ""}` : "X"}</span>
        </button>
      `;
    })
    .join("");
  const cells = displayStrings
    .map((string) =>
      [0, 1, 2, 3].map((col) => {
        const fret = baseFret + col;
        const key = `${string.index}:${fret}`;
        const position = positionMap.get(key);
        const note = noteAt(string.index, fret);
        return `
          <button
            class="chord-builder-cell ${position ? "active" : ""} ${position?.root ? "root" : ""}"
            type="button"
            data-chord-string="${string.index}"
            data-chord-fret="${fret}"
            aria-label="${string.label} ${fret}프렛 ${note}"
          >
            <span class="note-label ${chordBuilder.showNotes ? "" : "hidden"}">${escapeHTML(note)}</span>
            ${position ? `<span class="finger-dot">${position.root ? "R" : ""}</span>` : ""}
          </button>
        `;
      }).join(""),
    )
    .join("");
  els.chordBuilderBoard.innerHTML = `
    <div class="chord-builder-fret-labels">${fretLabels}</div>
    <div class="chord-builder-string-labels">${stringLabels}</div>
    <div class="chord-builder-open-strings">${openButtons}</div>
    <div class="chord-builder-grid">${cells}</div>
  `;
}

function toggleChordBuilderPosition(stringIndex, fret) {
  const index = chordBuilder.positions.findIndex((position) => position.string === stringIndex && position.fret === fret);
  if (index >= 0) {
    if (!chordBuilder.positions[index].root) {
      chordBuilder.positions[index].root = true;
    } else {
      chordBuilder.positions.splice(index, 1);
    }
  } else {
    chordBuilder.positions.push({ string: stringIndex, fret, root: false });
    chordBuilder.openStrings = normalizeOpenStringEntries(chordBuilder.openStrings).filter((item) => item.string !== stringIndex);
  }
  renderChordBuilder();
}

function toggleChordBuilderOpenString(stringIndex) {
  const openEntries = normalizeOpenStringEntries(chordBuilder.openStrings);
  const index = openEntries.findIndex((entry) => entry.string === stringIndex);
  if (index < 0) {
    openEntries.push({ string: stringIndex, root: false });
    chordBuilder.positions = chordBuilder.positions.filter((position) => position.string !== stringIndex);
  } else if (!openEntries[index].root) {
    openEntries[index].root = true;
  } else {
    openEntries.splice(index, 1);
  }
  chordBuilder.openStrings = openEntries;
  renderChordBuilder();
}

function saveCustomChordFromBuilder() {
  const name = els.chordBuilderName.value.trim();
  if (!name) {
    showToast("코드 이름을 입력해주세요.");
    return;
  }
  if (!chordBuilder.positions.length && !chordBuilder.openStrings.length) {
    showToast("지판 운지나 개방현을 하나 이상 찍어주세요.");
    return;
  }
  const chord = normalizeCustomChord({
    id: chordBuilder.id || uid("chord"),
    name,
    tones: els.chordBuilderTones?.value.trim() || "",
    category: els.chordBuilderCategory?.value || chordBuilder.category || "custom",
    baseFret: chordBuilder.baseFret,
    openStrings: chordBuilder.openStrings,
    positions: chordBuilder.positions,
    studentId: chordBuilder.studentId,
    updatedAt: nowIso(),
  });
  state.customChords = [
    chord,
    ...(state.customChords || []).filter((item) => item.id !== chord.id),
  ];
  if (chordBuilder.attachToLesson) {
    const block = ensurePendingBlankBlock();
    block.chords = normalizeChordNames([...(block.chords || []), `custom:${chord.id}`]);
    block.updatedAt = nowIso();
    pendingBlockIds.add(block.id);
  }
  if (chordBuilder.blockId === "__editing__") {
    editingBlockChordNames = normalizeChordNames([...editingBlockChordNames, `custom:${chord.id}`]);
    renderBlockAssetLists();
  }
  const local = chordBuilder.blockId && chordBuilder.lessonId && chordBuilder.studentId
    ? lessonBlockAssets(chordBuilder.studentId, chordBuilder.lessonId, chordBuilder.blockId, true)
    : null;
  if (local) {
    local.assets.chords = normalizeChordNames([...local.assets.chords, `custom:${chord.id}`]);
    local.lesson.updatedAt = nowIso();
  } else {
    const sourceBlock = chordBuilder.blockId ? getBlock(chordBuilder.blockId) : null;
    if (sourceBlock) {
    sourceBlock.chords = normalizeChordNames([...(sourceBlock.chords || []), `custom:${chord.id}`]);
    sourceBlock.updatedAt = nowIso();
    }
  }
  activeChordLibrary = "mine";
  activeChordCategory = chord.category || "custom";
  els.chordBuilderDialog.close();
  render();
  saveCustomChord(chord);
}

async function saveCustomChord(chord) {
  if (publicShareMode) {
    try {
      const response = await fetch(SERVER_CUSTOM_CHORD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomId: chord.studentId, chord }),
      });
      if (!response.ok) throw new Error(await response.text());
      showToast(`${chord.name} 코드표를 저장했습니다.`);
    } catch (error) {
      console.error(error);
      showToast("코드표 저장에 실패했습니다.");
    }
    return;
  }
  saveStateInBackground({}, `${chord.name} 코드표를 저장했습니다.`);
}

function renderKindGroups(blocks) {
  return ["theory", "practice", "blank"]
    .map((kind) => {
      const group = blocks.filter((block) => block.kind === kind);
      if (!group.length) return "";
      return renderBlockGroup(`${blockKindLabel(kind)} 블럭 모음`, group);
    })
    .join("");
}

function renderPracticeCategoryGroups(blocks) {
  const practiceBlocks = blocks.filter((block) => block.kind === "practice");
  return PRACTICE_CATEGORIES
    .map((category) => {
      const group = practiceBlocks.filter((block) => {
        const blockCategories = normalizePractice(block.practice).categories;
        if (category === "그외") return !blockCategories.length || blockCategories.includes(category);
        return blockCategories.includes(category);
      });
      if (!group.length) return "";
      return renderBlockGroup(`${category} 블럭 모음`, group);
    })
    .join("");
}

function renderBlockGroup(title, blocks) {
  return `
    <section class="block-section">
      <div class="block-section-head">
        <h3>${escapeHTML(title)}</h3>
      </div>
      <div class="material-grid inner-grid">
        ${blocks.map(renderBlockCard).join("")}
      </div>
    </section>
  `;
}

function renderBlockCard(block) {
  return `
    <article class="material-card block-card compact-block-card ${blockKindClass(block.kind)}" data-library-block-id="${escapeHTML(block.id)}">
      <label class="block-select-control icon-only">
        <input type="checkbox" data-block-check="${block.id}" ${selectedBlockIds.has(block.id) ? "checked" : ""} aria-label="${escapeHTML(block.title)} 선택" />
      </label>
      <button class="block-title-button" type="button" data-edit-block="${block.id}">
        <span class="block-title-text">${escapeHTML(block.title)}</span>
      </button>
    </article>
  `;
}

function selectionRectangle(startX, startY, currentX, currentY) {
  return {
    left: Math.min(startX, currentX),
    top: Math.min(startY, currentY),
    right: Math.max(startX, currentX),
    bottom: Math.max(startY, currentY),
  };
}

function rectanglesIntersect(a, b) {
  return a.left <= b.right && a.right >= b.left && a.top <= b.bottom && a.bottom >= b.top;
}

function beginLibraryDragSelection(event) {
  if (event.button !== 0 || currentView !== "library" || !els.materialGrid?.contains(event.target)) return;
  if (event.target.closest("input, button, a, label")) return;
  const marquee = document.createElement("div");
  marquee.className = "library-selection-marquee";
  document.body.append(marquee);
  libraryDragSelection = {
    startX: event.clientX,
    startY: event.clientY,
    currentX: event.clientX,
    currentY: event.clientY,
    moved: false,
    marquee,
    mode: event.metaKey || event.ctrlKey ? "toggle" : event.shiftKey ? "add" : "replace",
    initialSelection: new Set(selectedBlockIds),
  };
  event.preventDefault();
}

function updateLibraryDragSelection(event) {
  if (!libraryDragSelection) return;
  const selection = libraryDragSelection;
  selection.currentX = event.clientX;
  selection.currentY = event.clientY;
  selection.moved ||= Math.hypot(selection.currentX - selection.startX, selection.currentY - selection.startY) > 5;
  if (!selection.moved) return;
  const rect = selectionRectangle(selection.startX, selection.startY, selection.currentX, selection.currentY);
  Object.assign(selection.marquee.style, {
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.right - rect.left}px`,
    height: `${rect.bottom - rect.top}px`,
  });
  els.materialGrid.querySelectorAll("[data-library-block-id]").forEach((card) => {
    card.classList.toggle("drag-selected", rectanglesIntersect(rect, card.getBoundingClientRect()));
  });
}

function finishLibraryDragSelection() {
  if (!libraryDragSelection) return;
  const selection = libraryDragSelection;
  if (selection.moved) {
    const rect = selectionRectangle(selection.startX, selection.startY, selection.currentX, selection.currentY);
    const hits = new Set();
    els.materialGrid.querySelectorAll("[data-library-block-id]").forEach((card) => {
      if (rectanglesIntersect(rect, card.getBoundingClientRect())) hits.add(card.dataset.libraryBlockId);
    });
    if (selection.mode === "replace") selectedBlockIds = hits;
    else if (selection.mode === "add") selectedBlockIds = new Set([...selection.initialSelection, ...hits]);
    else {
      selectedBlockIds = new Set(selection.initialSelection);
      hits.forEach((id) => {
        if (selectedBlockIds.has(id)) selectedBlockIds.delete(id);
        else selectedBlockIds.add(id);
      });
    }
    suppressLibraryClickUntil = Date.now() + 250;
    renderLibrary();
  }
  selection.marquee.remove();
  libraryDragSelection = null;
}

function renderBlockViewerContent(block) {
  return `
    ${renderPracticeMeta(block)}
    ${block.summary ? `<p>${escapeHTML(block.summary)}</p>` : `<p class="empty-inline">설명이 없습니다.</p>`}
    ${renderPracticeDetails(block)}
    <div class="tag-row">${block.tags.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("") || `<span class="empty-inline">태그 없음</span>`}</div>
    ${renderBlockChordDictionary(block, { editable: true })}
    ${renderBlockRhythmDictionary(block, { editable: true })}
    ${renderBlockCopyLinks(block)}
    ${renderScoreResources(block, "compact")}
    ${renderResources(block, "compact")}
  `;
}

function openLibraryBlockViewer(blockId) {
  const block = getBlock(blockId);
  if (!block || !els.blockViewerDialog) return;
  els.blockViewerDialog.dataset.blockId = block.id;
  els.blockViewerKind.textContent = blockKindLabel(block.kind);
  els.blockViewerTitle.textContent = block.title;
  els.blockViewerContent.innerHTML = renderBlockViewerContent(block);
  els.blockViewerDialog.showModal();
}

function closeLibraryBlockViewer() {
  els.blockViewerDialog?.close();
}

function renderPracticeCategoryText(block) {
  if (block.kind !== "practice") return "";
  const categories = normalizePractice(block.practice).categories;
  if (!categories.length) return "";
  return `<span class="material-meta">${categories.map(escapeHTML).join(" · ")}</span>`;
}

function renderRoomChoices() {
  if (!state.students.length) {
    els.quickRoomList.innerHTML = `<div class="empty">학생을 먼저 추가하세요.</div>`;
    return;
  }

  els.quickRoomList.innerHTML = state.students
    .map((student) => {
      const blockCount = uniqueLessonBlocks(student).length;
      return `
        <button class="chip-button" type="button" data-assign-room="${student.id}">
          <span>${student.name}</span>
          <small>${blockCount}개</small>
        </button>
      `;
    })
    .join("");
}

function renderRooms() {
  if (!state.students.length) {
    els.roomTabs.innerHTML = "";
    els.activeStudentName.textContent = "학생 없음";
    els.activeStudentLevel.textContent = "Student";
    els.deleteStudent.disabled = true;
    els.lessonList.innerHTML = `<div class="empty">학생을 추가하면 레슨룸이 만들어집니다.</div>`;
    return;
  }

  if (!getActiveStudent()) activeStudentId = state.students[0].id;
  const student = getActiveStudent();

  els.roomTabs.innerHTML = state.students
    .map(
      (item) => `
        <button type="button" class="student-tab ${item.id === student.id ? "active" : ""}" draggable="true" data-student-tab="${item.id}" data-draggable-student="${item.id}" aria-label="${escapeHTML(item.name)} 학생 선택 및 순서 이동">
          <span class="student-tab-masked" aria-hidden="true">${escapeHTML(`${[...String(item.name || "학생")][0] || "학"}OO`)}</span>
          <span class="student-tab-full" aria-hidden="true">${escapeHTML(item.name)}</span>
        </button>
      `,
    )
    .join("");

  els.activeStudentName.textContent = `${student.name}'s 레슨룸`;
  els.activeStudentLevel.textContent = student.level || "Student";
  els.deleteStudent.disabled = false;
  renderLessonPicker();
  renderLessonList(student);
}

function studentAutomaticCurriculum(student) {
  const blocksBySkill = new Map(allCurriculumSkills().map((item) => [item.id, []]));
  uniqueLessonBlocks(student).forEach((block) => {
    blockSkillSet(block).forEach((skillId) => {
      if (!blocksBySkill.has(skillId)) blocksBySkill.set(skillId, []);
      blocksBySkill.get(skillId).push(block);
    });
  });
  return blocksBySkill;
}

function studentAutomaticCurriculumLevels(student) {
  const automatic = studentAutomaticCurriculum(student);
  return new Map([...automatic.entries()].map(([skillId, blocks]) => [skillId, blocks.reduce((level, block) => Math.max(level, block.kind === "practice" ? masteryLevel(student, block.id) : 1), 0)]));
}

function renderCurriculumLevelButtons(skillId, level) {
  return `
    <div class="curriculum-level-buttons" aria-label="${escapeHTML(curriculumSkillByValue(skillId)?.label || skillId)} 실력">
      ${[1, 2, 3, 4].map((item) => `<button class="level-${item} ${level === item ? "active" : ""}" type="button" data-student-curriculum-level="${escapeHTML(skillId)}" data-level="${item}">${item === 1 ? "✓ " : ""}${masteryLabel(item)}</button>`).join("")}
      ${level ? `<button class="clear" type="button" data-student-curriculum-level="${escapeHTML(skillId)}" data-level="0" title="진도 지우기">×</button>` : ""}
    </div>
  `;
}

function renderCurriculumSkillTree(student) {
  const levels = studentCurriculumLevels(student);
  return `
    <section class="curriculum-skill-tree" data-skill-tree-view="${activeSkillTreeView}" aria-label="직접 확인 기반 4방향 마인드맵">
      <div class="skill-tree-view-tabs" aria-label="진도 트리 영역 선택">
        ${[
          ["all", "전체"],
          ...CURRICULUM_AREAS.map((area) => [area.key, area.label]),
        ].map(([key, label]) => `<button class="${activeSkillTreeView === key ? "active" : ""}" type="button" data-skill-tree-view="${key}">${label}</button>`).join("")}
      </div>
      <button class="skill-tree-fullscreen-toggle" type="button" data-toggle-skill-tree-fullscreen aria-label="진도 트리 크게 보기">
        <span aria-hidden="true">⛶</span><b>크게 보기</b>
      </button>
      <div class="skill-tree-canvas">
        <svg class="skill-tree-edges" aria-hidden="true"></svg>
        <div class="skill-tree-center" data-tree-node="student" data-tree-kind="center"><b>${escapeHTML(student.name)}</b><span>기타 여정</span></div>
        ${CURRICULUM_AREAS.map((area) => {
          const areaLevel = area.skills.reduce((highest, item) => Math.max(highest, Number(levels[item.id]) || 0), 0);
          return `
          <div class="skill-tree-area-node area-${area.key} level-${areaLevel}" data-tree-node="area-${area.key}" data-tree-parent="student" data-tree-area="${area.key}" data-tree-kind="area">
            <strong>${area.label}</strong><span>${area.skills.filter((item) => levels[item.id]).length}/${area.skills.length}</span>
          </div>
          ${area.groups.map((group, groupIndex) => {
            const groupKey = `${area.key}-${groupIndex}`;
            const learned = group.skills.filter((item) => levels[item.id]).length;
            const groupLevel = group.skills.reduce((highest, item) => Math.max(highest, Number(levels[item.id]) || 0), 0);
            return `
              <div class="skill-tree-group area-${area.key} level-${groupLevel}"
                data-tree-node="group-${groupKey}" data-tree-parent="area-${area.key}" data-tree-area="${area.key}" data-tree-kind="group"
                data-skill-tree-group="${groupKey}">
                <b>${escapeHTML(group.label)}</b><span>${learned}/${group.skills.length}</span>
              </div>
              ${group.skills.map((entry, skillIndex) => {
                const level = Number(levels[entry.id]) || 0;
                return `<span class="skill-tree-node area-${area.key} level-${level}"
                  data-tree-node="skill-${escapeHTML(entry.id)}" data-tree-parent="group-${groupKey}" data-tree-area="${area.key}" data-tree-kind="skill"
                  data-tree-group="${groupKey}" data-tree-skill-index="${skillIndex}"
                  data-tooltip="${escapeHTML(`${entry.label} · ${level ? masteryLabel(level) : "아직 배우지 않음"}`)}">${escapeHTML(entry.label)}${level === 4 ? `<i aria-hidden="true"></i>` : ""}</span>`;
              }).join("")}
            `;
          }).join("")}
        `}).join("")}
      </div>
    </section>
  `;
}

function drawCurriculumSkillTree() {
  const root = document.querySelector(".curriculum-skill-tree");
  const canvas = root?.querySelector(".skill-tree-canvas");
  const svg = canvas?.querySelector(".skill-tree-edges");
  if (!root || !canvas || !svg) return;

  const focusedArea = activeSkillTreeView === "all" ? null : CURRICULUM_AREAS.find((area) => area.key === activeSkillTreeView);
  const width = focusedArea ? 1320 : 1680;
  const height = focusedArea ? 900 : 1240;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const center = { x: width / 2, y: height / 2 };
  const baseAngles = {
    left: Math.PI,
    right: 0,
    theory: -Math.PI / 2,
    technique: Math.PI / 2,
  };
  const areaRadius = 184;
  const groupRadius = 398;
  const positions = new Map();
  const fixed = new Set(["student"]);
  const place = (node, x, y) => {
    if (!node) return;
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    positions.set(node.dataset.treeNode, { node, x, y });
  };

  const studentNode = canvas.querySelector('[data-tree-node="student"]');
  studentNode.hidden = Boolean(focusedArea);
  if (!focusedArea) place(studentNode, center.x, center.y);
  CURRICULUM_AREAS.forEach((area, areaIndex) => {
    const visible = !focusedArea || focusedArea.key === area.key;
    canvas.querySelectorAll(`[data-tree-area="${area.key}"]`).forEach((node) => { node.hidden = !visible; });
    if (!visible) return;
    const angle = baseAngles[area.key];
    const areaNode = canvas.querySelector(`[data-tree-node="area-${area.key}"]`);
    if (focusedArea) {
      areaNode.dataset.treeParent = "";
      place(areaNode, center.x, center.y);
    } else {
      areaNode.dataset.treeParent = "student";
      place(areaNode, center.x + Math.cos(angle) * areaRadius, center.y + Math.sin(angle) * areaRadius);
    }
    fixed.add(`area-${area.key}`);

    const groups = [...canvas.querySelectorAll(`[data-tree-kind="group"][data-tree-area="${area.key}"]`)];
    const fan = focusedArea ? Math.PI * 1.72 : (area.key === "left" || area.key === "right" ? 1.3 : 1.45);
    groups.forEach((group, index) => {
      const ratio = groups.length === 1 ? 0 : index / (groups.length - 1) - 0.5;
      const organicOffset = Math.sin((index + 1) * 2.17 + areaIndex) * 0.075;
      const groupAngle = (focusedArea ? -Math.PI / 2 : angle) + ratio * fan + organicOffset;
      const radius = (focusedArea ? 255 : groupRadius) + (index % 2 ? 28 : -10) + Math.cos(index * 1.7) * 14;
      const x = center.x + Math.cos(groupAngle) * radius;
      const y = center.y + Math.sin(groupAngle) * radius;
      group.dataset.treeAngle = String(groupAngle);
      place(group, x, y);

      const skills = [...canvas.querySelectorAll(`[data-tree-kind="skill"][data-tree-group="${group.dataset.skillTreeGroup}"]`)];
      const perRing = 7;
      skills.forEach((skill, skillIndex) => {
        const ring = Math.floor(skillIndex / perRing);
        const ringItems = Math.min(perRing, skills.length - ring * perRing);
        const slot = skillIndex % perRing;
        const slotRatio = ringItems === 1 ? 0 : slot / (ringItems - 1) - 0.5;
        const skillAngle = groupAngle + slotRatio * (1.28 + ring * 0.08) + Math.sin((skillIndex + 1) * 1.91) * 0.035;
        const skillRadius = (focusedArea ? 142 : 118) + ring * (focusedArea ? 82 : 74) + (slot % 2) * 12;
        place(skill, x + Math.cos(skillAngle) * skillRadius, y + Math.sin(skillAngle) * skillRadius);
      });
    });
  });

  const movable = [...positions.values()].filter((item) => !fixed.has(item.node.dataset.treeNode));
  const all = [...positions.values()];
  for (let iteration = 0; iteration < 70; iteration += 1) {
    let moved = false;
    for (let i = 0; i < all.length; i += 1) {
      for (let j = i + 1; j < all.length; j += 1) {
        const a = all[i];
        const b = all[j];
        const halfWidth = (a.node.offsetWidth + b.node.offsetWidth) / 2 + 9;
        const halfHeight = (a.node.offsetHeight + b.node.offsetHeight) / 2 + 8;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        if (Math.abs(dx) >= halfWidth || Math.abs(dy) >= halfHeight) continue;
        if (fixed.has(a.node.dataset.treeNode) && fixed.has(b.node.dataset.treeNode)) continue;
        const length = Math.hypot(dx, dy) || 1;
        const push = Math.max((halfWidth - Math.abs(dx)) * 0.35, (halfHeight - Math.abs(dy)) * 0.55, 1.5);
        const ux = dx / length;
        const uy = dy / length;
        if (!fixed.has(a.node.dataset.treeNode)) {
          a.x -= ux * push;
          a.y -= uy * push;
        }
        if (!fixed.has(b.node.dataset.treeNode)) {
          b.x += ux * push;
          b.y += uy * push;
        }
        moved = true;
      }
    }
    movable.forEach((item) => {
      const marginX = item.node.offsetWidth / 2 + 18;
      const marginY = item.node.offsetHeight / 2 + 18;
      item.x = Math.max(marginX, Math.min(width - marginX, item.x));
      item.y = Math.max(marginY, Math.min(height - marginY, item.y));
    });
    if (!moved) break;
  }
  movable.forEach((item) => place(item.node, item.x, item.y));

  const edgePoint = (from, toward) => {
    const dx = toward.x - from.x;
    const dy = toward.y - from.y;
    const halfWidth = Math.max(1, from.node.offsetWidth / 2);
    const halfHeight = Math.max(1, from.node.offsetHeight / 2);
    const factor = 1 / Math.sqrt((dx * dx) / (halfWidth * halfWidth) + (dy * dy) / (halfHeight * halfHeight));
    return { x: from.x + dx * factor, y: from.y + dy * factor };
  };

  const paths = [...canvas.querySelectorAll("[data-tree-parent]")].map((child, index) => {
    const parentPosition = positions.get(child.dataset.treeParent);
    const childPosition = positions.get(child.dataset.treeNode);
    if (!parentPosition || !childPosition) return "";
    const start = edgePoint(parentPosition, childPosition);
    const end = edgePoint(childPosition, parentPosition);
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const length = Math.hypot(dx, dy) || 1;
    const bend = Math.sin((index + 1) * 1.73) * Math.min(34, length * 0.12);
    const px = -dy / length;
    const py = dx / length;
    const c1 = { x: start.x + dx * 0.36 + px * bend, y: start.y + dy * 0.36 + py * bend };
    const c2 = { x: start.x + dx * 0.72 + px * bend * 0.55, y: start.y + dy * 0.72 + py * bend * 0.55 };
    const kind = child.dataset.treeKind || "skill";
    const level = [...child.classList].find((name) => /^level-\d$/.test(name)) || "level-0";
    return `<path class="area-${child.dataset.treeArea || "left"} edge-${kind} ${level}" d="M ${start.x} ${start.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${end.x} ${end.y}" />`;
  }).join("");
  svg.innerHTML = paths;
  const fullscreen = root.classList.contains("is-fullscreen");
  const padding = fullscreen ? 48 : 18;
  const bounds = fullscreen
    ? all.reduce((box, item) => {
        const halfWidth = item.node.offsetWidth / 2 + 22;
        const halfHeight = item.node.offsetHeight / 2 + 22;
        return {
          minX: Math.min(box.minX, item.x - halfWidth),
          maxX: Math.max(box.maxX, item.x + halfWidth),
          minY: Math.min(box.minY, item.y - halfHeight),
          maxY: Math.max(box.maxY, item.y + halfHeight),
        };
      }, { minX: width, maxX: 0, minY: height, maxY: 0 })
    : { minX: 0, maxX: width, minY: 0, maxY: height };
  const contentWidth = Math.max(1, bounds.maxX - bounds.minX);
  const contentHeight = Math.max(1, bounds.maxY - bounds.minY);
  const scale = Math.min((root.clientWidth - padding * 2) / contentWidth, (root.clientHeight - padding * 2) / contentHeight);
  const offsetX = (root.clientWidth - contentWidth * scale) / 2 - bounds.minX * scale;
  const offsetY = (root.clientHeight - contentHeight * scale) / 2 - bounds.minY * scale;
  canvas.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
}

function renderStudentCurriculumRows(student, mode) {
  const levels = mode === "manual" ? new Map(Object.entries(studentCurriculumLevels(student))) : studentAutomaticCurriculumLevels(student);
  const automatic = studentAutomaticCurriculum(student);
  const activeArea = CURRICULUM_AREAS.find((area) => area.key === activeProgressCurriculumArea) || CURRICULUM_AREAS[0];
  return `
      <div class="curriculum-area-tabs student-progress-tabs">
        ${CURRICULUM_AREAS.map((area) => {
          const count = area.skills.filter((item) => Number(levels.get(item.id)) > 0).length;
          return `<button class="${area.key === activeArea.key ? "active" : ""}" type="button" data-progress-curriculum-area="${area.key}"><span>${area.label}</span><b>${count}/${area.skills.length}</b></button>`;
        }).join("")}
      </div>
      <div class="student-curriculum-area-head">
        <div><strong>${activeArea.label}</strong><span>${activeArea.description}</span></div>
        <small>${mode === "manual" ? "배운 정도와 실제 구사 수준을 직접 기록" : "연결된 수업 블럭과 연습 정도에서 자동 계산"}</small>
      </div>
      <div class="student-curriculum-groups">
        ${activeArea.groups.map((item, index) => {
          const groupKey = `${mode}:${activeArea.key}:${item.label}`;
          const hasProgress = item.skills.some((entry) => Number(levels.get(entry.id)) > 0);
          const hasOpenInArea = [...openProgressCurriculumGroups].some((key) => key.startsWith(`${mode}:${activeArea.key}:`));
          const isOpen = openProgressCurriculumGroups.has(groupKey) || (!hasOpenInArea && (index === 0 || hasProgress));
          return `
            <details data-progress-curriculum-group="${escapeHTML(groupKey)}" ${isOpen ? "open" : ""}>
              <summary>${escapeHTML(item.label)}<span>${item.skills.filter((entry) => Number(levels.get(entry.id)) > 0).length}/${item.skills.length}</span></summary>
              <div class="student-curriculum-list">
                ${item.skills.map((entry) => {
                  const blocks = automatic.get(entry.id) || [];
                  const level = Number(levels.get(entry.id)) || 0;
                  return `
                    <div class="student-curriculum-row level-${level}">
                      <span>${escapeHTML(entry.label)}</span>
                      ${mode === "manual" ? renderCurriculumLevelButtons(entry.id, level) : `<em class="automatic-status" title="${escapeHTML(blocks.map((block) => block.title).join(", "))}">${level ? masteryLabel(level) : "기록 없음"}${blocks.length ? ` · 블럭 ${blocks.length}개` : ""}</em>`}
                    </div>
                  `;
                }).join("")}
              </div>
            </details>
          `;
        }).join("")}
      </div>
  `;
}

function renderStudentCurriculumChecklist(student) {
  const manualTotal = studentManualCurriculumSet(student).size;
  const automaticTotal = [...studentAutomaticCurriculum(student).values()].filter((blocks) => blocks.length).length;
  return `
    <section class="student-curriculum-panel">
      <div class="student-curriculum-head">
        <div><strong>커리큘럼 마인드맵</strong><span>중앙에서 네 영역과 세부 학습 항목으로 이어지며, 색이 진할수록 구사 수준이 높습니다.</span></div>
        <div class="student-curriculum-totals"><span class="manual"><b>${manualTotal}</b> 직접 확인</span><span class="automatic"><b>${automaticTotal}</b> 블럭 학습</span></div>
      </div>
      ${renderCurriculumSkillTree(student)}
    </section>
    <details class="progress-source-section" open>
      <summary><div><strong>직접 확인 진도</strong><span>수업 중 확인한 학습 여부와 실제 구사 수준</span></div><b>${manualTotal}개</b></summary>
      <div class="progress-source-body">${renderStudentCurriculumRows(student, "manual")}</div>
    </details>
    <details class="progress-source-section" open>
      <summary><div><strong>블럭 기반 진도</strong><span>학생 일지에 들어간 블럭과 실습곡 연습 정도에서 자동 집계</span></div><b>${automaticTotal}개</b></summary>
      <div class="progress-source-body">${renderStudentCurriculumRows(student, "automatic")}</div>
    </details>
  `;
}

function renderProgress() {
  const student = getActiveStudent() || state.students[0];
  if (!student) {
    els.progressStudentName.textContent = "학생 진도표";
    els.progressContent.innerHTML = `<div class="empty">학생을 추가하면 진도표를 볼 수 있습니다.</div>`;
    return;
  }

  ensurePracticeProgress(student, student.lessons.flatMap((lesson) => lesson.blockIds));
  els.progressStudentName.textContent = `${student.name}'s 진도표`;

  const lessonBlocks = uniqueLessonBlocks(student);
  const practiceBlocks = lessonBlocks.filter((block) => block.kind === "practice");
  const completedBlocks = practiceBlocks.filter((block) => masteryLevel(student, block.id) === 4);
  const inProgressBlocks = practiceBlocks.filter((block) => masteryLevel(student, block.id) < 4);
  const manualCount = studentManualCurriculumSet(student).size;
  const automaticCount = [...studentAutomaticCurriculum(student).values()].filter((blocks) => blocks.length).length;

  els.progressContent.innerHTML = `
    <div class="progress-summary-grid">
      <div class="progress-stat-card">
        <strong>${practiceBlocks.length}</strong>
        <span>누적 실습곡</span>
      </div>
      <div class="progress-stat-card">
        <strong>${manualCount}</strong>
        <span>직접 확인한 항목</span>
      </div>
      <div class="progress-stat-card">
        <strong>${automaticCount}</strong>
        <span>블럭에서 배운 항목</span>
      </div>
      <div class="progress-stat-card">
        <strong>${completedBlocks.length}</strong>
        <span>잘 치는 곡</span>
      </div>
      <div class="progress-stat-card">
        <strong>${inProgressBlocks.length}</strong>
        <span>점검할 곡</span>
      </div>
    </div>
    ${renderStudentCurriculumChecklist(student)}
    <section class="progress-block-list">
      <h3>잘침 전 실습곡</h3>
      ${
        inProgressBlocks.length
          ? inProgressBlocks.map((block) => `<div class="progress-song-row"><span>${escapeHTML(block.title)}</span>${renderMasteryControl(student, block, true)}</div>`).join("")
          : `<div class="empty">점검할 실습곡이 없습니다.</div>`
      }
    </section>
  `;
  requestAnimationFrame(drawCurriculumSkillTree);
}

function schedulePeople() {
  return [
    ...state.students.map((student) => ({ id: student.id, name: student.name, type: student.type || student.instrument || "guitar" })),
    ...(state.schedulePeople || []).map((person) => ({ ...person, type: person.type || "piano" })),
  ];
}

function schedulePerson(studentId) {
  return schedulePeople().find((person) => person.id === studentId);
}

function scheduleStudentName(studentId) {
  return schedulePerson(studentId)?.name || "학생";
}

function scheduleStudentTypeLabel(studentId) {
  return schedulePerson(studentId)?.type === "piano" ? "피아노" : "기타";
}

function scheduleStudentType(studentId) {
  return schedulePerson(studentId)?.type === "piano" ? "piano" : "guitar";
}

function scheduleSlotTypeClass(slot) {
  return scheduleStudentType(slot.studentId) === "piano" ? "piano" : "guitar";
}

function scheduleTimeMinutes(slot) {
  if (slot.time != null) return Number(slot.time);
  return Number(slot.hour || 0) * 60 + Number(slot.minute || 0);
}

function scheduleDurationMinutes(slot) {
  const duration = Number(slot.duration || 30);
  if (Number.isNaN(duration)) return 30;
  return Math.min(360, Math.max(10, duration));
}

function scheduleEndMinutes(slot) {
  return scheduleTimeMinutes(slot) + scheduleDurationMinutes(slot);
}

function scheduleTimeLabel(value) {
  const totalMinutes = Number(value);
  const hour = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function scheduleTimeInputValue(value) {
  return scheduleTimeLabel(value || SCHEDULE_START_MINUTES);
}

function scheduleTimeRangeLabel(slot) {
  return `${scheduleTimeLabel(scheduleTimeMinutes(slot))}-${scheduleTimeLabel(scheduleEndMinutes(slot))}`;
}

function parseScheduleTimeInput(value) {
  if (typeof value !== "string") return NaN;
  const match = value.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return NaN;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (Number.isNaN(hour) || Number.isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return NaN;
  return hour * 60 + minute;
}

function roundToScheduleSnap(minutes) {
  return Math.round(minutes / SCHEDULE_SNAP_MINUTES) * SCHEDULE_SNAP_MINUTES;
}

function clampScheduleStart(minutes, duration = 30) {
  return Math.min(SCHEDULE_END_MINUTES - duration, Math.max(SCHEDULE_START_MINUTES, roundToScheduleSnap(minutes)));
}

function scheduleRecurrenceLabel(slot) {
  if (slot.recurrence === "once") return "하루";
  return slot.recurrence === "biweekly" ? "격주" : "매주";
}

function scheduleReferenceDate(slot) {
  return slot.startDate || today();
}

function scheduleDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function scheduleDayFromDate(value) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return ["sun", "mon", "tue", "wed", "thu", "fri", "sat"][date.getDay()];
}

function scheduleCurrentWeekRangeLabel() {
  const now = new Date();
  const monday = new Date(now);
  const dayOffset = now.getDay() === 0 ? -6 : 1 - now.getDay();
  monday.setDate(now.getDate() + dayOffset);
  const saturday = new Date(monday);
  saturday.setDate(monday.getDate() + 5);
  const format = (date) => `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
  return `${format(monday)} - ${format(saturday)}`;
}

function scheduleCurrentWeekDates() {
  const now = new Date();
  const monday = new Date(now);
  const dayOffset = now.getDay() === 0 ? -6 : 1 - now.getDay();
  monday.setDate(now.getDate() + dayOffset);
  return SCHEDULE_DAYS.map((_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

function scheduleSlotsForCurrentWeek() {
  const weekDates = scheduleCurrentWeekDates();
  return sortedScheduleSlots().filter((slot) => weekDates.some((date) => slotOccursOnDate(slot, date)));
}

function sortedScheduleSlots() {
  const dayOrder = new Map(SCHEDULE_DAYS.map((day, index) => [day.key, index]));
  return [...(state.schedule || [])].sort((a, b) => {
    const dayDiff = (dayOrder.get(a.day) ?? 0) - (dayOrder.get(b.day) ?? 0);
    return dayDiff || scheduleTimeMinutes(a) - scheduleTimeMinutes(b) || scheduleStudentName(a.studentId).localeCompare(scheduleStudentName(b.studentId), "ko");
  });
}

function slotOccursOnDate(slot, date) {
  const dayKey = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"][date.getDay()];
  if (slot.day !== dayKey) return false;
  if (slot.recurrence === "once") {
    const dateKey = scheduleDateKey(date);
    return scheduleReferenceDate(slot) === dateKey;
  }
  if (slot.recurrence !== "biweekly") return true;
  const base = new Date(`${scheduleReferenceDate(slot)}T00:00:00`);
  if (Number.isNaN(base.getTime())) return true;
  const diffDays = Math.floor((date - base) / 86400000);
  return diffDays >= 0 && Math.floor(diffDays / 7) % 2 === 0;
}

function monthStartDate() {
  return new Date(scheduleMonthDate.getFullYear(), scheduleMonthDate.getMonth(), 1);
}

function renderSchedule() {
  if (!els.adminScheduleTable) return;
  renderScheduleEditor();
  document.querySelectorAll("[data-schedule-view-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.scheduleViewMode === scheduleViewMode);
  });
  document.querySelectorAll(".schedule-month-controls").forEach((node) => {
    node.hidden = scheduleViewMode !== "calendar";
  });
  els.scheduleMonthLabel.textContent = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" }).format(monthStartDate());
  els.adminScheduleTable.innerHTML = scheduleViewMode === "calendar" ? renderScheduleCalendar({ admin: true }) : renderScheduleTable({ admin: true });
}

function renderScheduleEditor() {
  if (!els.scheduleStudent) return;
  const currentStudent = els.scheduleStudent.value;
  const currentDay = els.scheduleDay.value;
  const currentTime = els.scheduleHour.value || "15:30";
  const currentDuration = els.scheduleDuration?.value || "30";
  const currentRecurrence = els.scheduleRecurrence.value || "weekly";
  const people = schedulePeople();
  els.scheduleStudent.innerHTML = people.length
    ? people.map((person) => `<option value="${person.id}">[${person.type === "piano" ? "피아노" : "기타"}] ${escapeHTML(person.name)}</option>`).join("")
    : `<option value="">학생 없음</option>`;
  if (currentStudent && people.some((person) => person.id === currentStudent)) els.scheduleStudent.value = currentStudent;
  els.scheduleStudent.disabled = !people.length;
  els.scheduleDay.innerHTML = SCHEDULE_DAYS.map((day) => `<option value="${day.key}">${day.label}요일</option>`).join("");
  if (currentDay && SCHEDULE_DAYS.some((day) => day.key === currentDay)) els.scheduleDay.value = currentDay;
  els.scheduleHour.value = currentTime;
  if (els.scheduleDuration) els.scheduleDuration.value = currentDuration;
  if (els.scheduleRecurrence) els.scheduleRecurrence.value = currentRecurrence;
  if (els.scheduleStartDate && !els.scheduleStartDate.value) els.scheduleStartDate.value = today();
  renderPianoScheduleStudentList();
}

function renderPianoScheduleStudentList() {
  if (!els.pianoScheduleStudentList) return;
  const people = state.schedulePeople || [];
  els.pianoScheduleStudentList.innerHTML = people.length
    ? people
        .map(
          (person) => `
            <span class="piano-student-pill">
              피아노 · ${escapeHTML(person.name)}
              <button class="icon-button tiny-button danger" type="button" data-delete-schedule-person="${person.id}" aria-label="${escapeHTML(person.name)} 삭제">×</button>
            </span>
          `,
        )
        .join("")
    : `<span class="empty-inline">시간표 전용 피아노 학생이 없습니다.</span>`;
}

function renderScheduleTable({ admin = false, studentId = "" } = {}) {
  if (admin) return renderScheduleTimeline();
  const slots = sortedScheduleSlots();
  return `
    <table class="schedule-table">
      <thead>
        <tr>
          <th>시간</th>
          ${SCHEDULE_DAYS.map((day) => `<th>${day.label}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${SCHEDULE_TIMES.map(
          (time) => `
            <tr>
              <th>${scheduleTimeLabel(time.key)}</th>
              ${SCHEDULE_DAYS.map((day) => renderScheduleCell(slots.filter((slot) => slot.day === day.key && scheduleTimeMinutes(slot) === Number(time.key)), { admin, studentId })).join("")}
            </tr>
          `,
        ).join("")}
      </tbody>
    </table>
  `;
}

function renderScheduleCell(slots, { admin = false, studentId = "" } = {}) {
  if (!slots.length) return `<td class="schedule-empty"><span>비어있음</span></td>`;
  return `
    <td class="schedule-booked-cell">
      ${slots
        .map((slot) => {
          const isMine = studentId && slot.studentId === studentId;
          const label = admin ? scheduleStudentName(slot.studentId) : isMine ? "내 레슨" : "레슨 예약됨";
          const meta = admin ? `<small>${scheduleStudentTypeLabel(slot.studentId)} · ${scheduleRecurrenceLabel(slot)}${slot.note ? ` · ${escapeHTML(slot.note)}` : ""}</small>` : `<small>${scheduleRecurrenceLabel(slot)}</small>`;
          return `
            <div class="schedule-booked ${scheduleSlotTypeClass(slot)} ${isMine ? "mine" : ""}">
              <strong>${escapeHTML(label)}</strong>
              ${meta}
              ${admin ? `<button class="icon-button tiny-button danger" type="button" data-delete-schedule-slot="${slot.id}" title="시간 삭제">×</button>` : ""}
            </div>
          `;
        })
        .join("")}
    </td>
  `;
}

function renderScheduleTimeline() {
  const slots = scheduleSlotsForCurrentWeek();
  const totalRange = SCHEDULE_END_MINUTES - SCHEDULE_START_MINUTES;
  return `
    <div class="schedule-timeline" style="--schedule-hours:${SCHEDULE_TIMES.length - 1}">
      <div class="schedule-timeline-head">
        <span></span>
        ${SCHEDULE_DAYS.map((day) => `<b>${day.label}</b>`).join("")}
      </div>
      <div class="schedule-timeline-body">
        <div class="schedule-time-rail">
          ${SCHEDULE_TIMES.map((time) => {
            const top = ((Number(time.key) - SCHEDULE_START_MINUTES) / totalRange) * 100;
            return `<span style="top:${top}%">${scheduleTimeLabel(time.key)}</span>`;
          }).join("")}
        </div>
        ${SCHEDULE_DAYS.map((day) => {
          const daySlots = slots.filter((slot) => slot.day === day.key);
          return `
            <div class="schedule-day-column" data-schedule-drop-day="${day.key}">
              ${SCHEDULE_TIMES.slice(0, -1)
                .map((time) => {
                  const top = ((Number(time.key) - SCHEDULE_START_MINUTES) / totalRange) * 100;
                  return `<i class="schedule-hour-line" style="top:${top}%"></i>`;
                })
                .join("")}
              ${daySlots.map(renderScheduleTimelineSlot).join("")}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderScheduleTimelineSlot(slot) {
  const totalRange = SCHEDULE_END_MINUTES - SCHEDULE_START_MINUTES;
  const top = ((scheduleTimeMinutes(slot) - SCHEDULE_START_MINUTES) / totalRange) * 100;
  const height = Math.max(8, (scheduleDurationMinutes(slot) / totalRange) * 100);
  return `
    <article class="schedule-timeline-slot ${scheduleSlotTypeClass(slot)}" draggable="true" data-schedule-drag-slot="${slot.id}" style="top:${top}%;height:${height}%">
      <div>
        <strong>${escapeHTML(scheduleStudentName(slot.studentId))}</strong>
        <small>
          <span>${scheduleTimeRangeLabel(slot)}</span>
          <span>${scheduleStudentTypeLabel(slot)} · ${scheduleRecurrenceLabel(slot)}${slot.note ? ` · ${escapeHTML(slot.note)}` : ""}</span>
        </small>
      </div>
      <button class="icon-button tiny-button danger" type="button" data-delete-schedule-slot="${slot.id}" title="시간 삭제">×</button>
      <span class="schedule-resize-handle" data-schedule-resize-slot="${slot.id}" title="길이 조절"></span>
    </article>
  `;
}

function renderScheduleCalendar({ admin = false, studentId = "" } = {}) {
  const first = monthStartDate();
  const year = first.getFullYear();
  const month = first.getMonth();
  const startOffset = first.getDay() === 0 ? 6 : first.getDay() - 1;
  const start = new Date(year, month, 1 - startOffset);
  const slots = sortedScheduleSlots();
  const dates = [];
  const cursor = new Date(start);
  while (dates.length < 36 || cursor.getMonth() === month) {
    if (cursor.getDay() !== 0) dates.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  while (dates.length % SCHEDULE_DAYS.length !== 0) {
    if (cursor.getDay() !== 0) dates.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return `
    <div class="schedule-calendar">
      <div class="schedule-calendar-head">
        ${SCHEDULE_DAYS.map((day) => `<span>${day.label}</span>`).join("")}
      </div>
      <div class="schedule-calendar-grid">
        ${dates.map((date) => {
          const dateSlots = slots.filter((slot) => slotOccursOnDate(slot, date));
          const muted = date.getMonth() !== month;
          return `
            <article class="schedule-date-card ${muted ? "muted" : ""}">
              <time>${date.getDate()}</time>
              <div>
                ${dateSlots.length ? dateSlots.map((slot) => renderScheduleCalendarItem(slot, { admin, studentId })).join("") : `<span class="schedule-date-empty">비어있음</span>`}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderScheduleCalendarItem(slot, { admin = false, studentId = "" } = {}) {
  const isMine = studentId && slot.studentId === studentId;
  const label = admin ? scheduleStudentName(slot.studentId) : isMine ? "내 레슨" : "레슨 예약됨";
  return `
    <span class="schedule-calendar-item ${scheduleSlotTypeClass(slot)} ${isMine ? "mine" : ""}">
      <b>${scheduleTimeRangeLabel(slot)}</b>
      ${escapeHTML(label)}
      <small>${admin ? `${scheduleStudentTypeLabel(slot.studentId)} · ${scheduleRecurrenceLabel(slot)}` : scheduleRecurrenceLabel(slot)}</small>
    </span>
  `;
}

function addScheduleSlot() {
  const studentId = els.scheduleStudent.value;
  const recurrence = els.scheduleRecurrence.value || "weekly";
  const startDate = els.scheduleStartDate.value || today();
  const day = recurrence === "once" ? scheduleDayFromDate(startDate) : els.scheduleDay.value;
  const time = parseScheduleTimeInput(els.scheduleHour.value);
  const duration = Number(els.scheduleDuration?.value || 30);
  const note = els.scheduleNote.value.trim();
  if (!studentId || !day || Number.isNaN(time) || Number.isNaN(duration)) {
    showToast("학생, 요일, 시간을 선택해주세요.");
    return;
  }
  if (!SCHEDULE_DAYS.some((item) => item.key === day)) {
    showToast("시간표는 월요일부터 토요일까지만 사용할 수 있습니다.");
    return;
  }
  if (time < SCHEDULE_START_MINUTES || time >= SCHEDULE_END_MINUTES || time + duration > SCHEDULE_END_MINUTES) {
    showToast("레슨 시간은 오후 2시부터 8시 사이로 넣어주세요.");
    return;
  }
  const nextSlot = { id: uid("sch"), studentId, day, time, duration, recurrence, startDate, note, updatedAt: nowIso() };
  const conflicts = (state.schedule || []).filter((slot) => scheduleSlotsOverlap(slot, nextSlot));
  if (conflicts.length && !confirm("이미 겹치는 레슨이 있는 시간입니다. 기존 시간을 바꾸고 새로 넣을까요?")) return;
  state.schedule = (state.schedule || []).filter((slot) => !scheduleSlotsOverlap(slot, nextSlot));
  state.schedule.push(nextSlot);
  els.scheduleNote.value = "";
  render();
  saveStateInBackground({}, "레슨 시간을 저장했습니다.");
}

function scheduleSlotsOverlap(left, right) {
  if (left.id && right.id && left.id === right.id) return false;
  if (left.day !== right.day) return false;
  const leftStart = scheduleTimeMinutes(left);
  const leftEnd = scheduleEndMinutes(left);
  const rightStart = scheduleTimeMinutes(right);
  const rightEnd = scheduleEndMinutes(right);
  if (leftStart >= rightEnd || rightStart >= leftEnd) return false;
  const leftRecurrence = left.recurrence || "weekly";
  const rightRecurrence = right.recurrence || "weekly";
  if (leftRecurrence === "once" && rightRecurrence === "once") return scheduleReferenceDate(left) === scheduleReferenceDate(right);
  if (leftRecurrence === "once") return slotOccursOnDate(right, new Date(`${scheduleReferenceDate(left)}T00:00:00`));
  if (rightRecurrence === "once") return slotOccursOnDate(left, new Date(`${scheduleReferenceDate(right)}T00:00:00`));
  if (leftRecurrence === "weekly" || rightRecurrence === "weekly") return true;
  const leftBase = new Date(`${scheduleReferenceDate(left)}T00:00:00`);
  const rightBase = new Date(`${scheduleReferenceDate(right)}T00:00:00`);
  if (Number.isNaN(leftBase.getTime()) || Number.isNaN(rightBase.getTime())) return true;
  const diffWeeks = Math.round((rightBase - leftBase) / 604800000);
  return Math.abs(diffWeeks) % 2 === 0;
}

function moveScheduleSlot(slotId, day, minutes) {
  const slot = (state.schedule || []).find((item) => item.id === slotId);
  if (!slot) return;
  const duration = scheduleDurationMinutes(slot);
  const nextSlot = { ...slot, day, time: clampScheduleStart(minutes, duration), duration, updatedAt: nowIso() };
  if ((state.schedule || []).some((item) => scheduleSlotsOverlap(item, nextSlot))) {
    showToast("겹치는 레슨 시간이 있어서 이동하지 않았습니다.");
    renderSchedule();
    return;
  }
  Object.assign(slot, nextSlot);
  render();
  saveStateInBackground({}, "레슨 시간을 옮겼습니다.");
}

function resizeScheduleSlot(slotId, duration) {
  const slot = (state.schedule || []).find((item) => item.id === slotId);
  if (!slot) return;
  const maxDuration = SCHEDULE_END_MINUTES - scheduleTimeMinutes(slot);
  const nextDuration = Math.min(maxDuration, Math.max(10, roundToScheduleSnap(duration)));
  const nextSlot = { ...slot, duration: nextDuration, updatedAt: nowIso() };
  if ((state.schedule || []).some((item) => scheduleSlotsOverlap(item, nextSlot))) {
    showToast("겹치는 레슨 시간이 있어서 길이를 바꾸지 않았습니다.");
    renderSchedule();
    return;
  }
  Object.assign(slot, nextSlot);
  render();
  saveStateInBackground({}, "레슨 길이를 바꿨습니다.");
}

function scheduleMinutesFromPointer(event, column) {
  const rect = column.getBoundingClientRect();
  const ratio = (event.clientY - rect.top) / rect.height;
  return SCHEDULE_START_MINUTES + ratio * (SCHEDULE_END_MINUTES - SCHEDULE_START_MINUTES);
}

function scheduleExportLabel(slot, mode) {
  if (mode === "anonymous") return `${scheduleStudentTypeLabel(slot.studentId)} 레슨`;
  return `${scheduleStudentName(slot.studentId)} (${scheduleStudentTypeLabel(slot.studentId)})`;
}

function scheduleExportColor(slot) {
  return scheduleStudentType(slot.studentId) === "piano"
    ? { fill: "#dbeafe", stroke: "#93c5fd", text: "#1e3a8a" }
    : { fill: "#f1dccb", stroke: "#d0a47f", text: "#4a2f20" };
}

function scheduleExportSlotsForView() {
  if (scheduleViewMode !== "calendar") return scheduleSlotsForCurrentWeek();
  const slots = sortedScheduleSlots().filter((slot) => SCHEDULE_DAYS.some((day) => day.key === slot.day));
  const first = monthStartDate();
  const month = first.getMonth();
  return slots.filter((slot) => {
    if (slot.recurrence === "once") {
      const date = new Date(`${scheduleReferenceDate(slot)}T00:00:00`);
      return !Number.isNaN(date.getTime()) && date.getMonth() === month && date.getFullYear() === first.getFullYear();
    }
    return true;
  });
}

function scheduleSvgText(text, x, y, options = {}) {
  const attrs = [
    `x="${x}"`,
    `y="${y}"`,
    `font-size="${options.size || 18}"`,
    `font-weight="${options.weight || 800}"`,
    `font-family="'Gmarket Sans','GmarketSans','GmarketSansMedium','GmarketSansTTF','Gmarket Sans TTF','Gmarket Sans Medium','Gmarket Sans TTF Medium','Pretendard','Apple SD Gothic Neo',sans-serif"`,
    `fill="${options.fill || "#3e2a1d"}"`,
  ];
  if (options.anchor) attrs.push(`text-anchor="${options.anchor}"`);
  return `<text ${attrs.join(" ")}>${escapeHTML(text)}</text>`;
}

function buildScheduleExportSvg(mode = "named") {
  return scheduleViewMode === "calendar" ? buildScheduleMonthExportSvg(mode) : buildScheduleWeekExportSvg(mode);
}

function buildScheduleWeekExportSvg(mode = "named") {
  const width = 1400;
  const height = 900;
  const margin = 46;
  const titleHeight = 82;
  const timeWidth = 90;
  const dayGap = 10;
  const dayWidth = (width - margin * 2 - timeWidth - dayGap * (SCHEDULE_DAYS.length - 1)) / SCHEDULE_DAYS.length;
  const bodyTop = margin + titleHeight;
  const bodyHeight = height - bodyTop - margin;
  const totalRange = SCHEDULE_END_MINUTES - SCHEDULE_START_MINUTES;
  const slots = scheduleExportSlotsForView();
  const title = "레슨 시간표 · 주간";
  const weekLabel = scheduleCurrentWeekRangeLabel();
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<style>text{font-family:'Gmarket Sans','GmarketSans','GmarketSansMedium','GmarketSansTTF','Gmarket Sans TTF','Gmarket Sans Medium','Gmarket Sans TTF Medium','Pretendard','Apple SD Gothic Neo',sans-serif;}</style>`,
    `<rect width="100%" height="100%" fill="#f8f2ea"/>`,
    scheduleSvgText(title, margin, 58, { size: 30, weight: 900 }),
    scheduleSvgText(weekLabel, width - margin, 48, { size: 18, weight: 700, fill: "#5a3927", anchor: "end" }),
    scheduleSvgText("오후 2시 - 8시", width - margin, 74, { size: 15, weight: 500, fill: "#8a6951", anchor: "end" }),
  ];
  SCHEDULE_TIMES.forEach((time) => {
    const y = bodyTop + ((Number(time.key) - SCHEDULE_START_MINUTES) / totalRange) * bodyHeight;
    parts.push(scheduleSvgText(scheduleTimeLabel(time.key), margin + timeWidth - 14, y + 5, { size: 14, fill: "#8a6951", anchor: "end" }));
  });
  SCHEDULE_DAYS.forEach((day, dayIndex) => {
    const x = margin + timeWidth + dayIndex * (dayWidth + dayGap);
    parts.push(`<rect x="${x}" y="${bodyTop - 40}" width="${dayWidth}" height="30" rx="12" fill="#ead7c4" stroke="#d0a47f"/>`);
    parts.push(scheduleSvgText(day.label, x + dayWidth / 2, bodyTop - 18, { size: 17, weight: 700, anchor: "middle" }));
    parts.push(`<rect x="${x}" y="${bodyTop}" width="${dayWidth}" height="${bodyHeight}" rx="18" fill="#fffaf4" stroke="#d7bda5"/>`);
    SCHEDULE_TIMES.slice(0, -1).forEach((time) => {
      const y = bodyTop + ((Number(time.key) - SCHEDULE_START_MINUTES) / totalRange) * bodyHeight;
      parts.push(`<line x1="${x}" y1="${y}" x2="${x + dayWidth}" y2="${y}" stroke="#e2cdb9" stroke-dasharray="6 7"/>`);
    });
    slots
      .filter((slot) => slot.day === day.key)
      .forEach((slot) => {
        const color = scheduleExportColor(slot);
        const top = bodyTop + ((scheduleTimeMinutes(slot) - SCHEDULE_START_MINUTES) / totalRange) * bodyHeight;
        const slotHeight = Math.max(42, (scheduleDurationMinutes(slot) / totalRange) * bodyHeight);
        parts.push(`<rect x="${x + 9}" y="${top + 4}" width="${dayWidth - 18}" height="${slotHeight - 8}" rx="14" fill="${color.fill}" stroke="${color.stroke}"/>`);
        parts.push(scheduleSvgText(scheduleExportLabel(slot, mode), x + 21, top + 30, { size: 16, weight: 700, fill: color.text }));
        parts.push(scheduleSvgText(`${scheduleTimeRangeLabel(slot)} · ${scheduleRecurrenceLabel(slot)}`, x + 21, top + 54, { size: 13, weight: 500, fill: color.text }));
      });
  });
  parts.push(`</svg>`);
  return parts.join("");
}

function buildScheduleMonthExportSvg(mode = "named") {
  const width = 1400;
  const height = 980;
  const margin = 44;
  const headHeight = 92;
  const gap = 8;
  const first = monthStartDate();
  const monthLabel = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" }).format(first);
  const startOffset = first.getDay() === 0 ? 6 : first.getDay() - 1;
  const start = new Date(first.getFullYear(), first.getMonth(), 1 - startOffset);
  const dates = [];
  const cursor = new Date(start);
  while (dates.length < 36 || cursor.getMonth() === first.getMonth()) {
    if (cursor.getDay() !== 0) dates.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  while (dates.length % SCHEDULE_DAYS.length !== 0) {
    if (cursor.getDay() !== 0) dates.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  const rows = Math.ceil(dates.length / SCHEDULE_DAYS.length);
  const cellWidth = (width - margin * 2 - gap * (SCHEDULE_DAYS.length - 1)) / SCHEDULE_DAYS.length;
  const cellHeight = (height - margin - headHeight - rows * gap) / rows;
  const slots = sortedScheduleSlots();
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<style>text{font-family:'Gmarket Sans','GmarketSans','GmarketSansMedium','GmarketSansTTF','Gmarket Sans TTF','Gmarket Sans Medium','Gmarket Sans TTF Medium','Pretendard','Apple SD Gothic Neo',sans-serif;}</style>`,
    `<rect width="100%" height="100%" fill="#f8f2ea"/>`,
    scheduleSvgText("레슨 시간표 · 월간", margin, 58, { size: 30, weight: 900 }),
    scheduleSvgText(monthLabel, width - margin, 58, { size: 20, weight: 500, fill: "#8a6951", anchor: "end" }),
  ];
  SCHEDULE_DAYS.forEach((day, index) => {
    const x = margin + index * (cellWidth + gap);
    parts.push(`<rect x="${x}" y="${headHeight - 22}" width="${cellWidth}" height="30" rx="12" fill="#ead7c4" stroke="#d0a47f"/>`);
    parts.push(scheduleSvgText(day.label, x + cellWidth / 2, headHeight, { size: 16, weight: 700, anchor: "middle" }));
  });
  dates.forEach((date, index) => {
    const col = index % SCHEDULE_DAYS.length;
    const row = Math.floor(index / SCHEDULE_DAYS.length);
    const x = margin + col * (cellWidth + gap);
    const y = headHeight + 18 + row * (cellHeight + gap);
    const muted = date.getMonth() !== first.getMonth();
    const dateSlots = slots.filter((slot) => slotOccursOnDate(slot, date));
    parts.push(`<rect x="${x}" y="${y}" width="${cellWidth}" height="${cellHeight}" rx="16" fill="${muted ? "#efe7dc" : "#fffaf4"}" stroke="#d7bda5" opacity="${muted ? "0.58" : "1"}"/>`);
    parts.push(scheduleSvgText(String(date.getDate()), x + 14, y + 25, { size: 15, weight: 700, fill: "#5a3927" }));
    dateSlots.slice(0, 4).forEach((slot, slotIndex) => {
      const color = scheduleExportColor(slot);
      const itemY = y + 38 + slotIndex * 28;
      parts.push(`<rect x="${x + 10}" y="${itemY}" width="${cellWidth - 20}" height="22" rx="9" fill="${color.fill}" stroke="${color.stroke}"/>`);
      parts.push(scheduleSvgText(`${scheduleTimeLabel(scheduleTimeMinutes(slot))} ${scheduleExportLabel(slot, mode)}`, x + 18, itemY + 16, { size: 12, weight: 700, fill: color.text }));
    });
    if (dateSlots.length > 4) parts.push(scheduleSvgText(`+${dateSlots.length - 4}`, x + cellWidth - 16, y + cellHeight - 12, { size: 12, weight: 900, fill: "#8a6951", anchor: "end" }));
  });
  parts.push(`</svg>`);
  return parts.join("");
}

function downloadScheduleImage(mode) {
  const svg = buildScheduleExportSvg(mode);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext("2d");
    context.fillStyle = "#f8f2ea";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0);
    URL.revokeObjectURL(url);
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `lesson-schedule-${scheduleViewMode}-${mode}-${today()}.png`;
    link.click();
    showToast("시간표 이미지를 저장했습니다.");
  };
  image.onerror = () => {
    URL.revokeObjectURL(url);
    showToast("시간표 이미지를 만들지 못했습니다.");
  };
  image.src = url;
}

function deleteScheduleSlot(slotId) {
  const slot = (state.schedule || []).find((item) => item.id === slotId);
  if (!slot) return;
  if (!confirm(`${scheduleStudentName(slot.studentId)}의 ${scheduleTimeLabel(scheduleTimeMinutes(slot))} 시간을 삭제할까요?`)) return;
  state.schedule = (state.schedule || []).filter((item) => item.id !== slotId);
  render();
  saveStateInBackground({}, "레슨 시간을 삭제했습니다.");
}

function addPianoScheduleStudent() {
  const name = els.schedulePianoName.value.trim();
  if (!name) {
    showToast("피아노 학생 이름을 입력해주세요.");
    return;
  }
  state.schedulePeople = [...(state.schedulePeople || []), { id: uid("piano"), name, type: "piano", updatedAt: nowIso() }];
  els.schedulePianoName.value = "";
  render();
  saveStateInBackground({}, `${name} 피아노 학생을 시간표에 추가했습니다.`);
}

function deleteSchedulePerson(personId) {
  const person = (state.schedulePeople || []).find((item) => item.id === personId);
  if (!person) return;
  if (!confirm(`${person.name} 피아노 학생을 시간표에서 삭제할까요? 잡힌 시간도 함께 삭제됩니다.`)) return;
  state.schedulePeople = (state.schedulePeople || []).filter((item) => item.id !== personId);
  state.schedule = (state.schedule || []).filter((slot) => slot.studentId !== personId);
  render();
  saveStateInBackground({ mode: "overwrite" }, `${person.name} 피아노 학생을 시간표에서 삭제했습니다.`);
}

function renderLessonPicker() {
  renderTheoryToolPicker();
  renderKindPicker(els.lessonPracticePicker, "practice", els.lessonPracticeSearch?.value || "");

  const pending = [...pendingBlockIds].map(getBlock).filter(Boolean);
  const pendingTheory = theoryToolOrder().filter((id) => pendingTheoryToolIds.has(id)).map((id) => THEORY_TOOLS.find((tool) => tool.id === id)).filter(Boolean);
  els.pendingMaterialList.innerHTML = pending.length || pendingTheory.length
    ? `${pendingTheory.map((tool) => `<span class="tag theory">이론 · ${escapeHTML(tool.label)}</span>`).join("")}${pending.map((block) => `<span class="tag ${blockKindClass(block.kind)}">${blockKindLabel(block.kind)} · ${escapeHTML(block.title)}</span>`).join("")}`
    : `<span class="material-meta">아직 붙인 링크나 블럭이 없습니다.</span>`;
}

function renderTheoryToolPicker() {
  const previousValue = els.lessonTheoryPicker.value;
  const query = normalizeText(els.lessonTheorySearch?.value || "");
  const toolsById = new Map(THEORY_TOOLS.map((tool) => [tool.id, tool]));
  const available = theoryToolOrder().map((id) => toolsById.get(id)).filter(Boolean)
    .filter((tool) => !pendingTheoryToolIds.has(tool.id))
    .filter((tool) => !query || normalizeText(tool.label).includes(query));
  els.lessonTheoryPicker.innerHTML = available.map((tool) => `<option value="${escapeHTML(tool.id)}">${escapeHTML(tool.label)}</option>`).join("");
  if (available.some((tool) => tool.id === previousValue)) els.lessonTheoryPicker.value = previousValue;
  els.lessonTheoryPicker.disabled = !available.length;
}

function renderKindPicker(picker, kind, searchQuery = "") {
  const previousValue = picker.value;
  const query = normalizeText(searchQuery);
  const available = state.blocks
    .filter((block) => block.kind === kind && !pendingBlockIds.has(block.id))
    .filter((block) => !query || normalizeText(block.title).includes(query))
    .sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), "en", { numeric: true, sensitivity: "base" }));
  picker.innerHTML = available
    .map((block) => `<option value="${block.id}">${escapeHTML(String(block.title || "").normalize("NFC"))}</option>`)
    .join("");
  if (query && available.length) picker.value = available[0].id;
  else if (available.some((block) => block.id === previousValue)) picker.value = previousValue;
  picker.disabled = !available.length;
  picker.title = available.length ? `${available.length}개 블럭` : "검색 결과 없음";
}

function renderLessonList(student) {
  els.lessonList.innerHTML = renderLessonRoomContent(student, { admin: true });
}

function renderLessonRoomContent(student, { admin = false } = {}) {
  ensurePracticeProgress(student, student.lessons.flatMap((lesson) => lesson.blockIds));
  if (!student.lessons.length) return `<div class="empty">첫 수업 날짜에 블럭을 넣어보세요.</div>`;

  return `
    ${renderLessonRoomControls()}
    ${lessonRoomMode === "practice" ? renderPracticeSongMode(student, { admin }) : renderWeeklyLessonMode(student, { admin })}
  `;
}

function renderLessonRoomControls() {
  const dateSortLabel = practiceSortDirection.date === "desc" ? "날짜별 보기 ↓" : "날짜별 보기 ↑";
  const levelSortLabel = practiceSortDirection.level === "asc" ? "연습 정도별 보기 ↑" : "연습 정도별 보기 ↓";
  return `
    <div class="lesson-room-view-controls">
      <div class="segmented small-segmented">
        <button class="${lessonRoomMode === "weekly" ? "active" : ""}" data-lesson-room-mode="weekly" type="button">주차별 보기</button>
        <button class="${lessonRoomMode === "practice" ? "active" : ""}" data-lesson-room-mode="practice" type="button">실습곡 보기</button>
      </div>
      ${
        lessonRoomMode === "practice"
          ? `<div class="segmented small-segmented">
              <button class="${practiceRoomSort === "date" ? "active" : ""}" data-practice-sort="date" type="button">${dateSortLabel}</button>
              <button class="${practiceRoomSort === "level" ? "active" : ""}" data-practice-sort="level" type="button">${levelSortLabel}</button>
            </div>`
          : ""
      }
    </div>
  `;
}

function renderWeeklyLessonMode(student, { admin = false } = {}) {
  const lessons = [...student.lessons].sort((a, b) => b.date.localeCompare(a.date));
  return lessons
    .map((lesson) => {
      const blocks = lesson.blockIds.map(getBlock).filter(Boolean);
      const collapsed = !expandedLessonIds.has(lesson.id);
      const editing = editingLessonId === lesson.id;
      return `
        <article class="lesson-card" data-lesson-id="${lesson.id}">
          <button class="lesson-toggle" type="button" data-toggle-lesson="${lesson.id}" aria-expanded="${!collapsed}">
            <span>${collapsed ? "펼치기" : "접기"}</span>
            <time>${formatDate(lesson.date)}</time>
            ${lesson.memo ? `<em>${escapeHTML(lesson.memo)}</em>` : ""}
            <small>${blocks.length}개 블럭</small>
            ${renderLessonPreview(student, blocks, lesson)}
          </button>
          <div class="lesson-body ${collapsed ? "collapsed" : ""}">
            ${admin ? (editing ? renderLessonEditForm(lesson) : renderLessonViewTools(lesson)) : ""}
            ${lesson.memo ? `<p>${escapeHTML(lesson.memo)}</p>` : ""}
            ${renderLessonTheoryLinks(lesson)}
            <div class="lesson-blocks" ${admin ? `data-lesson-drop-zone="${lesson.id}"` : ""}>
              ${blocks
                .map((block, index) =>
                  renderLessonBlock(block, {
                    student,
                    lessonId: lesson.id,
                    index,
                    total: blocks.length,
                    controls: admin,
                    masteryEditable: admin,
                  }),
                )
                .join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderLessonPreview(student, blocks, lesson = {}) {
  const theoryTools = (lesson.theoryToolIds || []).map((id) => THEORY_TOOLS.find((tool) => tool.id === id)).filter(Boolean);
  if (!blocks.length && !theoryTools.length) return "";
  return `
    <div class="lesson-preview-line">
      ${theoryTools.map((tool) => `<span class="lesson-preview-item"><span class="mini-kind theory">이론</span><b>${escapeHTML(tool.label)}</b></span>`).join("")}
      ${blocks
        .map((block) => {
          const label = block.kind === "practice" ? renderMasteryBadge(student, block, "tiny") : `<span class="mini-kind ${blockKindClass(block.kind)}">${blockKindLabel(block.kind)}</span>`;
          return `<span class="lesson-preview-item">${label}<b>${escapeHTML(block.title)}</b></span>`;
        })
        .join("")}
    </div>
  `;
}

function renderLessonTheoryLinks(lesson) {
  const tools = (lesson.theoryToolIds || []).map((id) => THEORY_TOOLS.find((tool) => tool.id === id)).filter(Boolean);
  if (!tools.length) return "";
  return `<div class="lesson-theory-links">${tools.map((tool) => `<button type="button" class="lesson-theory-link" data-open-lesson-theory="${escapeHTML(tool.id)}">이론 · ${escapeHTML(tool.label)}</button>`).join("")}</div>`;
}

function renderPracticeSongMode(student, { admin = false } = {}) {
  const items = practiceSongItems(student);
  if (!items.length) return `<div class="empty">아직 실습곡이 없습니다.</div>`;
  const groupedItems = practiceRoomSort === "level" ? groupPracticeSongsByMastery(student, items) : [{ title: "", items }];
  return `
    <div class="practice-song-list">
      ${groupedItems
        .map(
          (group) => `
            ${group.title ? `<h4 class="practice-song-group-title">${group.title}</h4>` : ""}
            ${group.items.map(({ block, date }) => renderPracticeSongRow(student, block, date, admin)).join("")}
          `,
        )
        .join("")}
    </div>
  `;
}

function renderPracticeSongRow(student, block, date, admin = false) {
  return `
    <article class="practice-song-row">
      <div class="practice-song-main">
        <button class="practice-song-title-button" type="button" data-open-practice-score="${block.id}">
          ${escapeHTML(block.title)}
        </button>
        <span>${formatDate(date)} · ${renderPracticeMetaText(block)}</span>
      </div>
      ${renderMasteryControl(student, block, admin)}
    </article>
  `;
}

function groupPracticeSongsByMastery(student, items) {
  const levels = practiceSortDirection.level === "asc" ? [1, 2, 3, 4] : [4, 3, 2, 1];
  return levels
    .map((level) => ({
      title: masteryLabel(level),
      items: items.filter(({ block }) => masteryLevel(student, block.id) === level),
    }))
    .filter((group) => group.items.length);
}

function practiceSongItems(student) {
  const itemsByBlock = new Map();
  [...student.lessons]
    .sort((a, b) => b.date.localeCompare(a.date))
    .forEach((lesson) => {
      lesson.blockIds
        .map(getBlock)
        .filter((block) => block?.kind === "practice")
        .forEach((block) => {
          if (!itemsByBlock.has(block.id)) itemsByBlock.set(block.id, { block, date: lesson.date });
        });
    });
  const items = [...itemsByBlock.values()];
  if (practiceRoomSort === "level") {
    const direction = practiceSortDirection.level === "asc" ? 1 : -1;
    return items.sort((a, b) => (masteryLevel(student, a.block.id) - masteryLevel(student, b.block.id)) * direction || b.date.localeCompare(a.date));
  }
  return items.sort((a, b) => (practiceSortDirection.date === "asc" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
}

function renderPracticeMetaText(block) {
  const practice = normalizePractice(block.practice);
  const text = [practice.tempo ? `${practice.tempo} BPM` : "", practice.key ? `${practice.key} key` : "", practice.beat ? `${practice.beat === "other" ? "그 외" : practice.beat} 비트` : ""]
    .filter(Boolean)
    .map(escapeHTML)
    .join(" · ");
  return text || "실습곡";
}

function renderLessonViewTools(lesson) {
  return `
    <div class="lesson-edit-actions">
      <button class="secondary-button mini-button" type="button" data-edit-lesson="${lesson.id}">일지 수정</button>
    </div>
  `;
}

function renderLessonEditForm(lesson) {
  const availableBlocks = state.blocks.filter((block) => !lesson.blockIds.includes(block.id));
  return `
    <div class="lesson-edit-form">
      <input type="date" value="${escapeHTML(lesson.date)}" data-edit-lesson-date="${lesson.id}" aria-label="수업 날짜 수정" />
      <textarea rows="3" data-edit-lesson-memo="${lesson.id}" placeholder="오늘 수업 메모 또는 다음 과제">${escapeHTML(lesson.memo || "")}</textarea>
      <div class="composer-actions">
        <select data-edit-lesson-block-picker="${lesson.id}" aria-label="추가할 블럭 선택" ${availableBlocks.length ? "" : "disabled"}>
          ${availableBlocks.map((block) => `<option value="${block.id}">[${blockKindLabel(block.kind)}] ${escapeHTML(block.title)}</option>`).join("")}
        </select>
        <button class="secondary-button" type="button" data-add-edit-lesson-block="${lesson.id}" ${availableBlocks.length ? "" : "disabled"}>블럭 추가</button>
        <button class="primary-button" type="button" data-save-edit-lesson="${lesson.id}">수정 저장</button>
        <button class="secondary-button" type="button" data-cancel-edit-lesson="${lesson.id}">취소</button>
      </div>
    </div>
  `;
}

function renderLessonBlock(block, options = {}) {
  const { student = null, lessonId = "", index = 0, total = 1, controls = false, masteryEditable = false, showMastery = true } = options;
  return `
    <div class="lesson-block ${blockKindClass(block.kind)}" ${controls ? `draggable="true" data-draggable-block="${block.id}" data-lesson-id="${lessonId}"` : ""}>
      <div class="lesson-block-head">
        <span class="material-type ${blockKindClass(block.kind)}">${blockKindLabel(block.kind)}</span>
        ${
              controls
            ? `<div class="block-controls">
                <span class="drag-handle" title="드래그해서 순서 바꾸기">↕</span>
                <button class="secondary-button mini-button" type="button" data-draw-lesson-block-chord="${block.id}" data-lesson-id="${lessonId}">코드 그리기</button>
                <button class="secondary-button mini-button" type="button" data-draw-lesson-block-rhythm="${block.id}" data-lesson-id="${lessonId}">리듬 그리기</button>
                <button class="secondary-button mini-button" type="button" data-edit-block="${block.id}">편집</button>
                <button class="icon-button tiny-button" type="button" data-move-block="${block.id}" data-lesson-id="${lessonId}" data-direction="up" ${index === 0 ? "disabled" : ""} title="위로">↑</button>
                <button class="icon-button tiny-button" type="button" data-move-block="${block.id}" data-lesson-id="${lessonId}" data-direction="down" ${index === total - 1 ? "disabled" : ""} title="아래로">↓</button>
                <button class="icon-button tiny-button danger" type="button" data-remove-lesson-block="${block.id}" data-lesson-id="${lessonId}" title="수업에서 빼기">×</button>
              </div>`
            : ""
        }
      </div>
      <strong>${escapeHTML(block.title)}</strong>
      ${renderLessonResourceChips(block, { editable: controls, studentId: student?.id || "", lessonId })}
      ${showMastery ? renderMasteryControl(student, block, masteryEditable) : ""}
      ${renderPracticeMeta(block)}
      <p>${escapeHTML(block.summary)}</p>
      ${renderPracticeDetails(block)}
      ${renderScoreResources(block, "expanded", { studentId: student?.id || "", lessonId })}
      ${renderResources(block, "expanded")}
    </div>
  `;
}

function renderLessonResourceChips(block, { editable = false, studentId = "", lessonId = "" } = {}) {
  const resourceBlock = lessonResourceBlock(block, studentId, lessonId);
  const audio = block.audioLink ? renderAudioButton(block.audioLink) : "";
  const chords = renderBlockChordDictionary(resourceBlock, { editable });
  const rhythms = renderBlockRhythmDictionary(resourceBlock, { editable, studentId, lessonId });
  const copies = renderBlockCopyLinks(resourceBlock);
  if (!audio && !chords && !rhythms && !copies) return "";
  return `<div class="lesson-resource-chips">${audio}${chords}${rhythms}${copies}</div>`;
}

function renderMasteryControl(student, block, editable = false) {
  if (block.kind !== "practice" || !student) return "";
  const level = masteryLevel(student, block.id);
  if (!editable) return renderMasteryBadge(student, block);
  return `
    <div class="mastery-control" aria-label="${escapeHTML(block.title)} 연습 정도">
      ${[1, 2, 3, 4]
        .map(
          (item) => `
            <button class="${item === level ? "active" : ""} level-${item}" type="button" data-mastery-block="${block.id}" data-mastery-level="${item}">
              ${masteryLabel(item)}
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderMasteryBadge(student, block, size = "") {
  if (block.kind !== "practice" || !student) return "";
  const level = masteryLevel(student, block.id);
  return `<span class="mastery-badge ${size} level-${level}">${masteryLabel(level)}</span>`;
}

function renderAudioButton(audioLink) {
  if (!audioLink) return "";
  return `<a class="audio-button" href="${escapeHTML(audioLink)}" target="_blank" rel="noreferrer">음원</a>`;
}

function renderPracticeMeta(block) {
  if (block.kind !== "practice") return "";
  const practice = block.practice || {};
  const items = [
    ...(practice.categories || []),
    practice.tempo ? `${escapeHTML(practice.tempo)} BPM` : "",
    practice.key ? `${escapeHTML(practice.key)} key` : "",
    practice.beat ? `${practice.beat === "other" ? "그 외" : escapeHTML(practice.beat)} 비트` : "",
  ].filter(Boolean);
  if (!items.length) return "";
  return `<div class="practice-meta">${items.map((item) => `<span>${item}</span>`).join("")}</div>`;
}

function renderPracticeDetails(block) {
  const skillSet = blockSkillSet(block);
  const items = CURRICULUM_AREAS.map((area) => [area.label, area.skills.filter((item) => skillSet.has(item.id)).map((item) => item.label).join(" · ")]).filter(([, value]) => value);
  if (!items.length) return "";
  return `
    <div class="practice-detail-list">
      ${items
        .map(
          ([label, value]) => `
            <span class="practice-detail-pill"><strong>${label}</strong> ${escapeHTML(value)}</span>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderShare() {
  if (!state.students.length) {
    els.shareStudentPicker.innerHTML = "";
    els.shareStudentName.textContent = "공유할 레슨룸 없음";
    els.shareContent.innerHTML = `<div class="empty">학생을 추가하면 공유 화면을 볼 수 있습니다.</div>`;
    if (els.openPreviewShareLink) els.openPreviewShareLink.hidden = true;
    return;
  }

  const selectedShareId = activeShareStudentId || activeStudentId || state.students[0].id;
  const student = state.students.find((item) => item.id === selectedShareId) || state.students[0];
  activeShareStudentId = student.id;
  ensurePracticeProgress(student, student.lessons.flatMap((lesson) => lesson.blockIds));

  if (publicShareMode) {
    els.shareStudentPicker.hidden = true;
    els.copyPreviewShareLink.hidden = true;
    if (els.openPreviewShareLink) els.openPreviewShareLink.hidden = true;
    els.sharedMetronome.hidden = false;
    if (!publicShareInitialized) publicShareInitialized = true;
  } else {
    els.shareStudentPicker.hidden = false;
    els.copyPreviewShareLink.hidden = false;
    if (els.openPreviewShareLink) els.openPreviewShareLink.hidden = false;
    els.sharedMetronome.hidden = false;
    els.shareStudentPicker.innerHTML = state.students
      .map((item) => `<option value="${item.id}">${item.name}</option>`)
      .join("");
    els.shareStudentPicker.value = student.id;
  }
  els.shareStudentName.textContent = `${student.name}'s 레슨룸`;
  renderShareResourceLibrary();

  els.shareContent.innerHTML = `
    <section class="share-section">
      <h3>${lessonRoomMode === "practice" ? "실습곡 보기" : "날짜별 수업 내용"}</h3>
      ${renderLessonRoomContent(student, { admin: false })}
    </section>
  `;
}

function renderShareResourceLibrary() {
  const url = state.resourceLibraryUrl || "";
  els.shareResourceLibrary.hidden = !url;
  if (!url) return;
  els.shareResourceLibrary.href = url;
}

function upsertLesson(student, date, blockIds, memo = "", theoryToolIds = []) {
  ensurePracticeProgress(student, blockIds);
  const lesson = student.lessons.find((item) => item.date === date);
  if (lesson) {
    lesson.blockIds = [...new Set([...lesson.blockIds, ...blockIds])];
    lesson.theoryToolIds = [...new Set([...(lesson.theoryToolIds || []), ...theoryToolIds])];
    if (memo) lesson.memo = memo;
    lesson.updatedAt = nowIso();
    return lesson;
  }

  const newLesson = {
    id: uid("les"),
    date,
    memo,
    blockIds: [...new Set(blockIds)],
    theoryToolIds: [...new Set(theoryToolIds)],
    blockAssets: {},
    scoreMarkups: {},
    updatedAt: nowIso(),
  };
  student.lessons.unshift(newLesson);
  return newLesson;
}

async function assignSelectedToStudent(studentId) {
  const student = state.students.find((item) => item.id === studentId);
  const ids = [...selectedBlockIds];
  const date = els.quickLessonDate.value || today();
  if (!student || !ids.length) {
    showToast("먼저 블럭을 선택하세요.");
    return;
  }

  upsertLesson(student, date, ids);
  activeStudentId = student.id;
  selectedBlockIds.clear();
  render();
  saveStateInBackground({}, `${student.name}의 ${formatDate(date)} 수업에 블럭을 넣었습니다.`);
}

function selectVisiblePracticeBlocks() {
  filteredBlocks().forEach((block) => selectedBlockIds.add(block.id));
  renderLibrary();
}

function clearBulkCurriculumChecks() {
  selectedCurriculumSkills.clear();
  renderBulkCurriculumPanel();
}

function applyBulkCurriculumTags(mode = "add") {
  const skillIds = [...selectedCurriculumSkills];
  const selectedIds = [...selectedBlockIds].filter((id) => getBlock(id));
  if (!selectedIds.length) {
    showToast("먼저 블럭을 선택하세요.");
    return;
  }
  if (!skillIds.length) {
    showToast("추가할 커리큘럼 항목을 체크하세요.");
    return;
  }

  const selectedSet = new Set(selectedIds);
  state.blocks = state.blocks.map((block) => {
    if (!selectedSet.has(block.id)) return block;
    const curriculum = normalizeCurriculum(block.curriculum);
    skillIds.forEach((id) => {
      const area = CURRICULUM_AREAS.find((entry) => entry.skills.some((item) => item.id === id));
      if (!area) return;
      if (mode === "remove") curriculum[area.key] = curriculum[area.key].filter((entry) => entry !== id);
      else if (!curriculum[area.key].includes(id)) curriculum[area.key].push(id);
    });
    return { ...block, curriculum, curriculumVersion: 2, updatedAt: nowIso() };
  });
  selectedCurriculumSkills.clear();
  render();
  saveStateInBackground({}, mode === "remove" ? `${selectedIds.length}개 블럭에서 학습 항목을 제거했습니다.` : `${selectedIds.length}개 블럭에 학습 항목을 연결했습니다.`);
}

document.addEventListener("click", (event) => {
  if (Date.now() < suppressLibraryClickUntil && event.target.closest("[data-library-block-id]")) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  const lessonTheory = event.target.closest("[data-open-lesson-theory]");
  if (lessonTheory) {
    openTheoryToolsInNewTab(publicShareMode ? "share" : "room", lessonTheory.dataset.openLessonTheory);
    return;
  }
  const fretShift = event.target.closest("[data-theory-fret-shift]");
  if (fretShift) {
    theoryFretStart = Math.max(1, Math.min(8, theoryFretStart + Number(fretShift.dataset.theoryFretShift || 0)));
    renderTheoryWorkbooks();
    return;
  }
  const fretAll = event.target.closest("[data-theory-fret-all]");
  if (fretAll) {
    theoryFretAll = !theoryFretAll;
    renderTheoryWorkbooks();
    return;
  }
  const stringVisibility = event.target.closest("[data-theory-string-visibility]");
  if (stringVisibility) {
    const stringNumber = Number(stringVisibility.dataset.theoryStringVisibility);
    if (hiddenTheoryFretboardStrings.has(stringNumber)) hiddenTheoryFretboardStrings.delete(stringNumber);
    else hiddenTheoryFretboardStrings.add(stringNumber);
    renderTheoryWorkbooks();
    return;
  }
  const fretboardHighlightType = event.target.closest("[data-fretboard-highlight-type]");
  if (fretboardHighlightType) {
    const type = fretboardHighlightType.dataset.fretboardHighlightType;
    activeFretboardHighlightType = activeFretboardHighlightType === type ? "" : type;
    activeFretboardHighlightKey = "";
    renderFretboardScalePicker();
    updateFretboardHighlightClasses();
    return;
  }
  const fretboardHighlightKey = event.target.closest("[data-fretboard-highlight-key]");
  if (fretboardHighlightKey) {
    const key = fretboardHighlightKey.dataset.fretboardHighlightKey;
    activeFretboardHighlightKey = activeFretboardHighlightKey === key ? "" : key;
    updateFretboardHighlightClasses();
    return;
  }
  const fretboardHighlightFilter = event.target.closest("[data-fretboard-highlight-filter]");
  if (fretboardHighlightFilter) {
    const filter = fretboardHighlightFilter.dataset.fretboardHighlightFilter;
    if (activeFretboardSeventhOmissions.has(filter)) activeFretboardSeventhOmissions.delete(filter);
    else activeFretboardSeventhOmissions.add(filter);
    updateFretboardHighlightClasses();
    return;
  }
  const theoryTool = event.target.closest("[data-theory-tool]");
  if (theoryTool) {
    activeTheoryTool = theoryTool.dataset.theoryTool;
    renderTheoryWorkbooks();
    return;
  }

  const clearTheory = event.target.closest("[data-clear-theory-workbook]");
  if (clearTheory) {
    clearTheoryWorkbook(clearTheory.dataset.clearTheoryWorkbook);
    return;
  }

  const fillDiatonic = event.target.closest("[data-fill-diatonic-section]");
  if (fillDiatonic) {
    fillDiatonicSection(fillDiatonic.dataset.fillDiatonicSection);
    return;
  }

  if (event.target.closest("[data-fill-diatonic-sevenths]")) {
    fillDiatonicSevenths();
    return;
  }

  if (event.target.closest("[data-toggle-diatonic-functions]")) {
    showTheoryDiatonicFunctions = !showTheoryDiatonicFunctions;
    renderDiatonicPractice();
    return;
  }

  if (event.target.closest("[data-clear-diatonic-all]")) {
    clearAllDiatonicSections();
    return;
  }

  const clearDiatonic = event.target.closest("[data-clear-diatonic-section]");
  if (clearDiatonic) {
    clearDiatonicSection(clearDiatonic.dataset.clearDiatonicSection);
    return;
  }

  if (event.target.closest("[data-save-theory-workbook]")) {
    persistTheoryPractice(theoryToolStudent());
    return;
  }
  const nav = event.target.closest("[data-view]");
  if (nav) switchView(nav.dataset.view);

  const curriculumArea = event.target.closest("[data-block-curriculum-area]");
  if (curriculumArea) {
    activeBlockCurriculumArea = curriculumArea.dataset.blockCurriculumArea;
    blockCurriculumSearch = "";
    renderPracticeSkillFields();
    return;
  }

  const progressCurriculumArea = event.target.closest("[data-progress-curriculum-area]");
  if (progressCurriculumArea) {
    activeProgressCurriculumArea = progressCurriculumArea.dataset.progressCurriculumArea;
    renderProgress();
    return;
  }

  const skillTreeView = event.target.closest("[data-skill-tree-view]");
  if (skillTreeView && skillTreeView.closest(".skill-tree-view-tabs")) {
    activeSkillTreeView = skillTreeView.dataset.skillTreeView;
    skillTreeView.closest(".skill-tree-view-tabs").querySelectorAll("button").forEach((button) => button.classList.toggle("active", button === skillTreeView));
    const tree = skillTreeView.closest(".curriculum-skill-tree");
    tree.dataset.skillTreeView = activeSkillTreeView;
    requestAnimationFrame(drawCurriculumSkillTree);
    return;
  }

  const skillTreeFullscreen = event.target.closest("[data-toggle-skill-tree-fullscreen]");
  if (skillTreeFullscreen) {
    const tree = skillTreeFullscreen.closest(".curriculum-skill-tree");
    const fullscreen = tree.classList.toggle("is-fullscreen");
    document.body.classList.toggle("skill-tree-fullscreen-open", fullscreen);
    skillTreeFullscreen.querySelector("span").textContent = fullscreen ? "×" : "⛶";
    skillTreeFullscreen.querySelector("b").textContent = fullscreen ? "닫기" : "크게 보기";
    skillTreeFullscreen.setAttribute("aria-label", fullscreen ? "진도 트리 크게 보기 닫기" : "진도 트리 크게 보기");
    requestAnimationFrame(drawCurriculumSkillTree);
    return;
  }

  const curriculumLevel = event.target.closest("[data-student-curriculum-level]");
  if (curriculumLevel) {
    const student = getActiveStudent() || state.students[0];
    if (!setStudentCurriculumLevel(student, curriculumLevel.dataset.studentCurriculumLevel, curriculumLevel.dataset.level)) return;
    renderProgress();
    saveStateInBackground({}, "학생의 직접 확인 진도를 저장했습니다.");
    return;
  }

  const removeCurriculum = event.target.closest("[data-remove-block-curriculum]");
  if (removeCurriculum) {
    editingCurriculumSkills.delete(removeCurriculum.dataset.removeBlockCurriculum);
    renderPracticeSkillFields();
    return;
  }

  const openPracticeTool = event.target.closest("[data-open-practice-tool]");
  if (openPracticeTool) {
    activePracticeTool = openPracticeTool.dataset.openPracticeTool;
    renderPracticeToolWorkspace();
    if (activePracticeTool === "scale") renderScalePractice();
    if (activePracticeTool === "diatonic") renderDiatonicPractice();
    return;
  }

  const diatonicType = event.target.closest("[data-diatonic-type]");
  if (diatonicType) {
    activeDiatonicType = diatonicType.dataset.diatonicType;
    renderDiatonicPractice();
    return;
  }

  if (event.target.closest("[data-close-practice-tool]")) {
    activePracticeTool = "";
    renderPracticeToolWorkspace();
    return;
  }

  const scaleAccidental = event.target.closest("[data-scale-accidental]");
  if (scaleAccidental) {
    scalePractice.accidental = scaleAccidental.dataset.scaleAccidental;
    renderScalePractice();
    return;
  }

  const scaleNote = event.target.closest("[data-scale-note-step]");
  if (scaleNote && scalePractice.notes.length < 8) {
    scalePractice.notes.push({
      step: Number(scaleNote.dataset.scaleNoteStep),
      accidental: scalePractice.accidental,
    });
    renderScalePractice();
    return;
  }

  const fretboardNote = event.target.closest("[data-fretboard-note]");
  if (fretboardNote) {
    const key = fretboardNote.dataset.fretboardNote;
    if (visibleFretboardNotes.has(key)) visibleFretboardNotes.delete(key);
    else visibleFretboardNotes.add(key);
    renderFretboardTrainer();
    return;
  }

  const kind = event.target.closest("[data-kind-filter]");
  if (kind) {
    activeKindFilter = kind.dataset.kindFilter;
    renderLibrary();
  }

  const curriculumFilter = event.target.closest("[data-library-curriculum-filter]");
  if (curriculumFilter) {
    const skill = curriculumFilter.dataset.libraryCurriculumFilter;
    if (libraryCurriculumFilters.has(skill)) libraryCurriculumFilters.delete(skill);
    else libraryCurriculumFilters.add(skill);
    if (libraryCurriculumFilters.size) activeKindFilter = "practice";
    renderLibrary();
    return;
  }

  if (event.target.closest("[data-clear-library-curriculum]")) {
    libraryCurriculumFilters.clear();
    renderLibrary();
    return;
  }

  const rhythmCategory = event.target.closest("[data-rhythm-category]");
  if (rhythmCategory) {
    activeRhythmCategory = rhythmCategory.dataset.rhythmCategory;
    renderRhythmDictionary();
    return;
  }

  const viewRhythm = event.target.closest("[data-view-rhythm]");
  if (viewRhythm) {
    const rhythm = getRhythmById(viewRhythm.dataset.viewRhythm);
    if (rhythm && viewRhythm.closest("#roomsView, #shareView, .lesson-resource-chips")) {
      openLearningResourceWindow([{ src: rhythmSvg(rhythm), title: `${rhythm.name} 리듬표` }], { title: "사용 리듬", kind: "rhythms" });
    } else {
      openRhythmViewer(viewRhythm.dataset.viewRhythm);
    }
    return;
  }

  const editRhythm = event.target.closest("[data-edit-rhythm]");
  if (editRhythm) {
    editCustomRhythm(editRhythm.dataset.editRhythm);
    return;
  }

  const detachRhythm = event.target.closest("[data-detach-block-rhythm]");
  if (detachRhythm) {
    detachRhythmFromBlock(detachRhythm);
    return;
  }

  const deleteRhythm = event.target.closest("[data-delete-rhythm]");
  if (deleteRhythm) {
    deleteCustomRhythm(deleteRhythm.dataset.deleteRhythm);
    return;
  }

  const viewLick = event.target.closest("[data-view-lick]");
  if (viewLick) {
    openLickViewer(viewLick.dataset.viewLick);
    return;
  }

  const lickCategory = event.target.closest("[data-lick-category]");
  if (lickCategory) {
    activeLickCategory = lickCategory.dataset.lickCategory;
    renderLickDictionary();
    return;
  }

  const editLick = event.target.closest("[data-edit-lick]");
  if (editLick) {
    openLickBuilder(getLickById(editLick.dataset.editLick));
    return;
  }

  const deleteLick = event.target.closest("[data-delete-lick]");
  if (deleteLick) {
    deleteCustomLick(deleteLick.dataset.deleteLick);
    return;
  }

  if (event.target.closest("[data-close-lick-viewer]")) {
    els.lickViewerDialog.close();
    return;
  }

  const assignRoom = event.target.closest("[data-assign-room]");
  if (assignRoom) assignSelectedToStudent(assignRoom.dataset.assignRoom);

  const studentTab = event.target.closest("[data-student-tab]");
  if (studentTab) {
    if (Date.now() < suppressStudentTabClickUntil) return;
    activeStudentId = studentTab.dataset.studentTab;
    pendingBlockIds.clear();
    pendingTheoryToolIds.clear();
    expandedLessonIds.clear();
    render();
  }

  const lessonModeButton = event.target.closest("[data-lesson-room-mode]");
  if (lessonModeButton) {
    event.preventDefault();
    lessonRoomMode = lessonModeButton.dataset.lessonRoomMode;
    render();
    return;
  }

  const practiceSortButton = event.target.closest("[data-practice-sort]");
  if (practiceSortButton) {
    event.preventDefault();
    const nextSort = practiceSortButton.dataset.practiceSort;
    if (practiceRoomSort === nextSort) {
      practiceSortDirection[nextSort] = practiceSortDirection[nextSort] === "asc" ? "desc" : "asc";
    } else {
      practiceRoomSort = nextSort;
    }
    render();
    return;
  }

  const editBlock = event.target.closest("[data-edit-block]");
  if (editBlock) {
    openBlockDialog(editBlock.dataset.editBlock);
    return;
  }

  const drawLessonBlockChord = event.target.closest("[data-draw-lesson-block-chord]");
  if (drawLessonBlockChord) {
    openChordBuilder({
      blockId: drawLessonBlockChord.dataset.drawLessonBlockChord,
      lessonId: drawLessonBlockChord.dataset.lessonId,
      studentId: activeStudentId,
    });
    return;
  }

  const drawLessonBlockRhythm = event.target.closest("[data-draw-lesson-block-rhythm]");
  if (drawLessonBlockRhythm) {
    openRhythmBuilder({
      blockId: drawLessonBlockRhythm.dataset.drawLessonBlockRhythm,
      lessonId: drawLessonBlockRhythm.dataset.lessonId,
      studentId: activeStudentId,
    });
    return;
  }

  const viewLibraryBlock = event.target.closest("[data-view-library-block]");
  if (viewLibraryBlock) {
    openLibraryBlockViewer(viewLibraryBlock.dataset.viewLibraryBlock);
    return;
  }

  const deleteBlock = event.target.closest("[data-delete-block]");
  if (deleteBlock) deleteBlockById(deleteBlock.dataset.deleteBlock);

  const deleteSchedule = event.target.closest("[data-delete-schedule-slot]");
  if (deleteSchedule) {
    deleteScheduleSlot(deleteSchedule.dataset.deleteScheduleSlot);
    return;
  }

  const deleteSchedulePersonButton = event.target.closest("[data-delete-schedule-person]");
  if (deleteSchedulePersonButton) {
    deleteSchedulePerson(deleteSchedulePersonButton.dataset.deleteSchedulePerson);
    return;
  }

  const scheduleViewButton = event.target.closest("[data-schedule-view-mode]");
  if (scheduleViewButton) {
    scheduleViewMode = scheduleViewButton.dataset.scheduleViewMode;
    render();
    return;
  }

  const scheduleMonthButton = event.target.closest("[data-schedule-month]");
  if (scheduleMonthButton) {
    scheduleMonthDate = new Date(scheduleMonthDate.getFullYear(), scheduleMonthDate.getMonth() + Number(scheduleMonthButton.dataset.scheduleMonth), 1);
    render();
    return;
  }

  const exportScheduleButton = event.target.closest("[data-export-schedule]");
  if (exportScheduleButton) {
    downloadScheduleImage(exportScheduleButton.dataset.exportSchedule);
    return;
  }

  const imageButton = event.target.closest("[data-view-image]");
  if (imageButton) {
    openImageViewer(imageButton);
    return;
  }

  const viewerChordOpen = event.target.closest("[data-open-viewer-chord]");
  if (viewerChordOpen) {
    event.preventDefault();
    const index = Number(viewerChordOpen.dataset.openViewerChord);
    const item = imageViewer.items[index];
    if (!item) return;
    openImageViewerItems(imageViewer.items, index, { mode: "chord", pushCurrent: true });
    return;
  }

  const editViewerChord = event.target.closest("[data-edit-viewer-chord]");
  if (editViewerChord) {
    event.preventDefault();
    const chord = getChordByName(editViewerChord.dataset.editViewerChord);
    if (chord) openChordBuilder({
      editChord: chord,
      studentId: imageViewer.items[0]?.studentId || "",
      blockId: imageViewer.items[0]?.blockId || "",
      lessonId: imageViewer.items[0]?.lessonId || "",
    });
    return;
  }

  const deleteViewerChord = event.target.closest("[data-delete-viewer-chord]");
  if (deleteViewerChord) {
    event.preventDefault();
    deleteCustomChord(deleteViewerChord.dataset.deleteViewerChord);
    return;
  }

  const chordButton = event.target.closest("[data-view-chord]");
  if (chordButton) {
    event.preventDefault();
    openChordViewer(chordButton.dataset.viewChord, chordButton.dataset.viewChordFile, chordButton);
    return;
  }

  const editCustomChordButton = event.target.closest("[data-edit-custom-chord]");
  if (editCustomChordButton) {
    event.preventDefault();
    openCustomChordEditor(editCustomChordButton.dataset.editCustomChord);
    return;
  }

  const deleteCustomChordButton = event.target.closest("[data-delete-custom-chord]");
  if (deleteCustomChordButton) {
    event.preventDefault();
    deleteCustomChord(deleteCustomChordButton.dataset.deleteCustomChord);
    return;
  }

  const chordCategoryButton = event.target.closest("[data-chord-category]");
  if (chordCategoryButton) {
    activeChordCategory = chordCategoryButton.dataset.chordCategory;
    renderChordDictionary();
    return;
  }

  const chordLibraryButton = event.target.closest("[data-chord-library]");
  if (chordLibraryButton) {
    activeChordLibrary = chordLibraryButton.dataset.chordLibrary;
    activeChordCategory = "all";
    renderChordDictionary();
    return;
  }

  const chordPickerButton = event.target.closest("[data-open-chord-picker]");
  if (chordPickerButton) {
    event.preventDefault();
    openChordPicker(chordPickerButton.dataset.openChordPicker);
    return;
  }

  const rhythmPickerButton = event.target.closest("[data-open-rhythm-picker]");
  if (rhythmPickerButton) {
    event.preventDefault();
    openRhythmPicker(rhythmPickerButton.dataset.openRhythmPicker);
    return;
  }

  const pickerChord = event.target.closest("[data-picker-chord]");
  if (pickerChord) {
    event.preventDefault();
    const chordName = pickerChord.dataset.pickerChord;
    if (selectedChordNames.includes(chordName)) selectedChordNames = selectedChordNames.filter((name) => name !== chordName);
    else selectedChordNames.push(chordName);
    renderChordPickerGrid();
    return;
  }

  const removeSelectedChord = event.target.closest("[data-remove-selected-chord]");
  if (removeSelectedChord) {
    event.preventDefault();
    selectedChordNames = selectedChordNames.filter((name) => name !== removeSelectedChord.dataset.removeSelectedChord);
    renderChordPickerGrid();
    return;
  }

  const pickerRhythm = event.target.closest("[data-picker-rhythm]");
  if (pickerRhythm) {
    event.preventDefault();
    const rhythmId = pickerRhythm.dataset.pickerRhythm;
    if (selectedRhythmIds.includes(rhythmId)) selectedRhythmIds = selectedRhythmIds.filter((id) => id !== rhythmId);
    else selectedRhythmIds.push(rhythmId);
    renderRhythmPickerGrid();
    return;
  }

  const removeSelectedRhythm = event.target.closest("[data-remove-selected-rhythm]");
  if (removeSelectedRhythm) {
    event.preventDefault();
    selectedRhythmIds = selectedRhythmIds.filter((id) => id !== removeSelectedRhythm.dataset.removeSelectedRhythm);
    renderRhythmPickerGrid();
    return;
  }

  const removeEditingChord = event.target.closest("[data-remove-editing-chord]");
  if (removeEditingChord) {
    event.preventDefault();
    editingBlockChordNames = editingBlockChordNames.filter((name) => name !== removeEditingChord.dataset.removeEditingChord);
    renderBlockAssetLists();
    return;
  }

  const removeEditingRhythm = event.target.closest("[data-remove-editing-rhythm]");
  if (removeEditingRhythm) {
    event.preventDefault();
    editingBlockRhythmIds = editingBlockRhythmIds.filter((id) => id !== removeEditingRhythm.dataset.removeEditingRhythm);
    renderBlockAssetLists();
    return;
  }

  const collapseBlockGroup = event.target.closest("[data-collapse-block-group]");
  if (collapseBlockGroup) {
    collapseBlockGroup.dataset.collapseBlockGroup.split(",").filter(Boolean).forEach((id) => expandedLibraryBlockIds.delete(id));
    renderLibrary();
  }

  const expandBlockGroup = event.target.closest("[data-expand-block-group]");
  if (expandBlockGroup) {
    expandBlockGroup.dataset.expandBlockGroup.split(",").filter(Boolean).forEach((id) => expandedLibraryBlockIds.add(id));
    renderLibrary();
  }

  const libraryBlockToggle = event.target.closest("[data-toggle-library-block]");
  if (libraryBlockToggle) {
    const id = libraryBlockToggle.dataset.toggleLibraryBlock;
    if (expandedLibraryBlockIds.has(id)) expandedLibraryBlockIds.delete(id);
    else expandedLibraryBlockIds.add(id);
    renderLibrary();
  }

  const moveBlock = event.target.closest("[data-move-block]");
  if (moveBlock) moveLessonBlock(moveBlock.dataset.lessonId, moveBlock.dataset.moveBlock, moveBlock.dataset.direction);

  const removeLessonBlock = event.target.closest("[data-remove-lesson-block]");
  if (removeLessonBlock) removeBlockFromLesson(removeLessonBlock.dataset.lessonId, removeLessonBlock.dataset.removeLessonBlock);

  const editLesson = event.target.closest("[data-edit-lesson]");
  if (editLesson) {
    editingLessonId = editLesson.dataset.editLesson;
    expandedLessonIds.add(editingLessonId);
    renderLessonList(getActiveStudent());
  }

  const cancelEditLesson = event.target.closest("[data-cancel-edit-lesson]");
  if (cancelEditLesson) {
    editingLessonId = "";
    renderLessonList(getActiveStudent());
  }

  const addEditLessonBlock = event.target.closest("[data-add-edit-lesson-block]");
  if (addEditLessonBlock) addBlockToEditingLesson(addEditLessonBlock.dataset.addEditLessonBlock);

  const saveEditLesson = event.target.closest("[data-save-edit-lesson]");
  if (saveEditLesson) saveEditingLesson(saveEditLesson.dataset.saveEditLesson);

  const masteryButton = event.target.closest("[data-mastery-block]");
  if (masteryButton) updateMastery(masteryButton.dataset.masteryBlock, masteryButton.dataset.masteryLevel);

  const viewerMasteryButton = event.target.closest("[data-viewer-mastery-level]");
  if (viewerMasteryButton) {
    event.preventDefault();
    updateImageViewerMastery(viewerMasteryButton.dataset.viewerMasteryLevel);
    return;
  }

  const openPracticeScore = event.target.closest("[data-open-practice-score]");
  if (openPracticeScore) openPracticeScoreByBlock(openPracticeScore.dataset.openPracticeScore);

  const lessonToggle = event.target.closest("[data-toggle-lesson]");
  if (lessonToggle) {
    const id = lessonToggle.dataset.toggleLesson;
    if (expandedLessonIds.has(id)) expandedLessonIds.delete(id);
    else expandedLessonIds.add(id);
    render();
  }
});

document.addEventListener("toggle", (event) => {
  const blockGroup = event.target.closest?.("[data-block-curriculum-group]");
  if (blockGroup) {
    if (blockGroup.open) openBlockCurriculumGroups.add(blockGroup.dataset.blockCurriculumGroup);
    else openBlockCurriculumGroups.delete(blockGroup.dataset.blockCurriculumGroup);
  }
  const progressGroup = event.target.closest?.("[data-progress-curriculum-group]");
  if (progressGroup) {
    if (progressGroup.open) openProgressCurriculumGroups.add(progressGroup.dataset.progressCurriculumGroup);
    else openProgressCurriculumGroups.delete(progressGroup.dataset.progressCurriculumGroup);
  }
}, true);

document.addEventListener("input", (event) => {
  const theoryInput = event.target.closest("[data-theory-input]");
  if (theoryInput) {
    const student = theoryToolStudent();
    setTheoryPracticeValue(student, theoryInput.dataset.theoryInput, theoryInput.value);
    if (theoryInput.dataset.theoryInput.startsWith("fretboard.cells.")) updateFretboardHighlightClasses();
    scheduleTheoryPracticeSave(student);
    return;
  }
  const curriculumSearch = event.target.closest("#curriculumSkillSearch");
  if (curriculumSearch) {
    blockCurriculumSearch = curriculumSearch.value;
    renderPracticeSkillFields();
    const nextInput = document.querySelector("#curriculumSkillSearch");
    nextInput?.focus();
    nextInput?.setSelectionRange(blockCurriculumSearch.length, blockCurriculumSearch.length);
    return;
  }
  const bulkSearch = event.target.closest("[data-bulk-curriculum-search]");
  if (bulkSearch) {
    bulkCurriculumSearch = bulkSearch.value;
    renderBulkCurriculumPanel();
    const nextInput = document.querySelector("[data-bulk-curriculum-search]");
    nextInput?.focus();
    nextInput?.setSelectionRange(bulkCurriculumSearch.length, bulkCurriculumSearch.length);
    return;
  }
  const input = event.target.closest("[data-diatonic-key]");
  if (!input) return;
  const table = input.closest("[data-student-id]");
  const student = state.students.find((item) => item.id === table?.dataset.studentId);
  const key = input.dataset.diatonicKey;
  const row = input.dataset.diatonicRow;
  const type = table?.dataset.diatonicTableType || "major";
  const index = Number(input.dataset.diatonicIndex);
  const rows = studentDiatonicRows(student, type);
  if (!Array.isArray(rows[key]?.[row]) || !Number.isInteger(index) || index < 0 || index > 7) return;
  rows[key][row][index] = input.value;
  scheduleTheoryPracticeSave(student);
});

document.addEventListener("change", (event) => {
  const theoryInput = event.target.closest("[data-theory-input], [data-diatonic-key]");
  if (theoryInput) {
    const table = theoryInput.closest("[data-student-id]");
    const student = table
      ? state.students.find((item) => item.id === table.dataset.studentId)
      : theoryToolStudent();
    scheduleTheoryPracticeSave(student, 0);
    return;
  }
  const practiceSkill = event.target.closest("[data-practice-skill]");
  if (practiceSkill) {
    if (practiceSkill.checked) editingCurriculumSkills.add(practiceSkill.value);
    else editingCurriculumSkills.delete(practiceSkill.value);
    renderPracticeSkillFields();
    return;
  }
  const checkbox = event.target.closest("[data-block-check]");
  if (checkbox) {
    if (checkbox.checked) selectedBlockIds.add(checkbox.dataset.blockCheck);
    else selectedBlockIds.delete(checkbox.dataset.blockCheck);
    updateBulkCurriculumSelectedCount();
  }

  const bulkSkill = event.target.closest("[data-bulk-curriculum-skill]");
  if (bulkSkill) {
    if (bulkSkill.checked) selectedCurriculumSkills.add(bulkSkill.dataset.bulkCurriculumSkill);
    else selectedCurriculumSkills.delete(bulkSkill.dataset.bulkCurriculumSkill);
    document.querySelectorAll("[data-selected-skill-count]").forEach((node) => {
      node.textContent = selectedCurriculumSkills.size;
    });
    bulkSkill.closest("label")?.classList.toggle("checked", bulkSkill.checked);
  }
});

els.chordPickerSearch.addEventListener("input", renderChordPickerGrid);
els.chordPickerDialog.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") {
    selectedChordNames = [];
    return;
  }
  event.preventDefault();
  saveChordPickerSelection();
});

document.addEventListener("dragstart", (event) => {
  const studentTab = event.target.closest("[data-draggable-student]");
  if (studentTab) {
    studentTab.classList.add("dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", JSON.stringify({ type: "student-order", studentId: studentTab.dataset.draggableStudent }));
    return;
  }

  const scheduleSlot = event.target.closest("[data-schedule-drag-slot]");
  if (scheduleSlot) {
    scheduleSlot.classList.add("dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData(
      "text/plain",
      JSON.stringify({
        type: "schedule-slot",
        slotId: scheduleSlot.dataset.scheduleDragSlot,
      }),
    );
    return;
  }

  const selectedChord = event.target.closest("[data-selected-chord]");
  if (selectedChord) {
    selectedChord.classList.add("dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData(
      "text/plain",
      JSON.stringify({
        type: "selected-chord",
        index: Number(selectedChord.dataset.selectedChordIndex),
      }),
    );
    return;
  }

  const block = event.target.closest("[data-draggable-block]");
  if (!block) return;
  block.classList.add("dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData(
    "text/plain",
    JSON.stringify({
      lessonId: block.dataset.lessonId,
      blockId: block.dataset.draggableBlock,
    }),
  );
});

document.addEventListener("dragover", (event) => {
  const studentTabs = event.target.closest("#roomTabs");
  if (studentTabs) {
    const dragging = studentTabs.querySelector("[data-draggable-student].dragging");
    if (!dragging) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    const afterElement = getHorizontalDragAfterElement(studentTabs, event.clientX);
    if (afterElement) studentTabs.insertBefore(dragging, afterElement);
    else studentTabs.appendChild(dragging);
    return;
  }

  const scheduleColumn = event.target.closest("[data-schedule-drop-day]");
  if (scheduleColumn) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    return;
  }

  const chordOrder = event.target.closest("[data-selected-chord], #selectedChordOrder");
  if (chordOrder && els.chordPickerDialog.open) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    return;
  }

  const zone = event.target.closest("[data-lesson-drop-zone]");
  if (!zone) return;
  event.preventDefault();
  const dragging = document.querySelector(".lesson-block.dragging");
  if (!dragging) return;
  const afterElement = getDragAfterElement(zone, event.clientY);
  if (afterElement) zone.insertBefore(dragging, afterElement);
  else zone.appendChild(dragging);
});

document.addEventListener("drop", async (event) => {
  const studentTabs = event.target.closest("#roomTabs");
  if (studentTabs) {
    const payload = safeJsonParse(event.dataTransfer.getData("text/plain"));
    if (payload?.type !== "student-order") return;
    event.preventDefault();
    const orderedIds = [...studentTabs.querySelectorAll("[data-draggable-student]")].map((node) => node.dataset.draggableStudent);
    const byId = new Map(state.students.map((student) => [student.id, student]));
    if (orderedIds.length !== state.students.length || orderedIds.some((id) => !byId.has(id))) return;
    state.students = orderedIds.map((id) => byId.get(id));
    state.studentOrder = [...orderedIds];
    suppressStudentTabClickUntil = Date.now() + 350;
    render();
    saveStateInBackground({}, "학생 순서를 저장했습니다.");
    return;
  }

  const scheduleColumn = event.target.closest("[data-schedule-drop-day]");
  if (scheduleColumn) {
    event.preventDefault();
    const payload = safeJsonParse(event.dataTransfer.getData("text/plain"));
    if (payload?.type !== "schedule-slot") return;
    moveScheduleSlot(payload.slotId, scheduleColumn.dataset.scheduleDropDay, scheduleMinutesFromPointer(event, scheduleColumn));
    return;
  }

  const chordOrder = event.target.closest("[data-selected-chord], #selectedChordOrder");
  if (chordOrder && els.chordPickerDialog.open) {
    event.preventDefault();
    const payload = safeJsonParse(event.dataTransfer.getData("text/plain"));
    if (payload?.type !== "selected-chord") return;
    const target = event.target.closest("[data-selected-chord]");
    const toIndex = target ? Number(target.dataset.selectedChordIndex) : selectedChordNames.length - 1;
    reorderSelectedChord(payload.index, toIndex);
    renderChordPickerGrid();
    return;
  }

  const zone = event.target.closest("[data-lesson-drop-zone]");
  if (!zone) return;
  event.preventDefault();
  const payload = safeJsonParse(event.dataTransfer.getData("text/plain"));
  if (!payload || payload.lessonId !== zone.dataset.lessonDropZone) return;
  await reorderLessonBlocksFromDom(payload.lessonId, zone);
});

document.addEventListener("dragend", () => {
  document.querySelectorAll("[data-draggable-student].dragging").forEach((node) => node.classList.remove("dragging"));
  document.querySelectorAll(".lesson-block.dragging").forEach((node) => node.classList.remove("dragging"));
  document.querySelectorAll(".selected-chord-pill.dragging").forEach((node) => node.classList.remove("dragging"));
  document.querySelectorAll(".schedule-timeline-slot.dragging").forEach((node) => node.classList.remove("dragging"));
});

document.addEventListener("pointerdown", (event) => {
  beginLibraryDragSelection(event);
  if (libraryDragSelection) return;
  const handle = event.target.closest("[data-schedule-resize-slot]");
  if (!handle) return;
  const card = handle.closest("[data-schedule-drag-slot]");
  const column = handle.closest("[data-schedule-drop-day]");
  const slot = (state.schedule || []).find((item) => item.id === handle.dataset.scheduleResizeSlot);
  if (!card || !column || !slot) return;
  event.preventDefault();
  scheduleResizeState = {
    slotId: slot.id,
    startY: event.clientY,
    startDuration: scheduleDurationMinutes(slot),
    columnHeight: column.getBoundingClientRect().height,
    card,
  };
  card.classList.add("resizing");
});

document.addEventListener("pointermove", updateLibraryDragSelection);
document.addEventListener("pointerup", finishLibraryDragSelection);
document.addEventListener("pointercancel", finishLibraryDragSelection);

document.addEventListener("pointermove", (event) => {
  if (!scheduleResizeState) return;
  event.preventDefault();
  const totalRange = SCHEDULE_END_MINUTES - SCHEDULE_START_MINUTES;
  const deltaMinutes = ((event.clientY - scheduleResizeState.startY) / scheduleResizeState.columnHeight) * totalRange;
  const nextDuration = Math.max(10, roundToScheduleSnap(scheduleResizeState.startDuration + deltaMinutes));
  scheduleResizeState.card.style.height = `${Math.max(8, (nextDuration / totalRange) * 100)}%`;
});

document.addEventListener("pointerup", (event) => {
  if (!scheduleResizeState) return;
  event.preventDefault();
  const totalRange = SCHEDULE_END_MINUTES - SCHEDULE_START_MINUTES;
  const deltaMinutes = ((event.clientY - scheduleResizeState.startY) / scheduleResizeState.columnHeight) * totalRange;
  const nextDuration = scheduleResizeState.startDuration + deltaMinutes;
  const slotId = scheduleResizeState.slotId;
  scheduleResizeState.card.classList.remove("resizing");
  scheduleResizeState = null;
  resizeScheduleSlot(slotId, nextDuration);
});

els.views.library.addEventListener("dragenter", (event) => {
  if (!hasDraggedFiles(event)) return;
  event.preventDefault();
  els.views.library.classList.add("file-drop-active");
});

els.views.library.addEventListener("dragover", (event) => {
  if (!hasDraggedFiles(event)) return;
  event.preventDefault();
});

els.views.library.addEventListener("dragleave", (event) => {
  if (els.views.library.contains(event.relatedTarget)) return;
  els.views.library.classList.remove("file-drop-active");
});

els.views.library.addEventListener("drop", async (event) => {
  if (!hasDraggedFiles(event)) return;
  event.preventDefault();
  els.views.library.classList.remove("file-drop-active");
  await createBlocksFromDroppedFiles([...event.dataTransfer.files]);
});

els.librarySearch.addEventListener("input", renderLibrary);
els.tagFilter.addEventListener("change", renderLibrary);
els.chordSearch.addEventListener("input", renderChordDictionary);
els.chordStudentFilter?.addEventListener("change", () => {
  activeChordStudentFilter = els.chordStudentFilter.value;
  renderChordDictionary();
});
els.rhythmSearch?.addEventListener("input", renderRhythmDictionary);
els.lickSearch?.addEventListener("input", renderLickDictionary);
els.rhythmPickerSearch?.addEventListener("input", renderRhythmPickerGrid);
els.openChordBuilder.addEventListener("click", openChordBuilder);
els.openRhythmBuilder?.addEventListener("click", () => openRhythmBuilder());
els.openLickBuilder?.addEventListener("click", () => openLickBuilder());
els.lickBuilderBars?.addEventListener("change", () => {
  lickBuilder.bars = Math.min(4, Math.max(1, Number(els.lickBuilderBars.value) || 1));
  lickBuilder.notes = normalizeLickNotes(lickBuilder.notes, lickBuilder.bars);
  lickBuilder.selectedNoteId = "";
  renderLickBuilder();
});
document.querySelectorAll("[data-lick-duration]").forEach((button) => {
  button.addEventListener("click", () => {
    lickBuilder.duration = Number(button.dataset.lickDuration) || 8;
    renderLickBuilder();
  });
});
els.lickBuilderBoard?.addEventListener("click", (event) => {
  if (event.target.closest(".lick-fret-input")) return;
  const cell = event.target.closest("[data-lick-slot][data-lick-string]");
  if (cell) beginLickFretInput(cell);
});
els.deleteLickNote?.addEventListener("click", deleteSelectedLickNote);
els.clearLickBuilder?.addEventListener("click", () => {
  if (lickBuilder.notes.length && !window.confirm("입력한 음을 모두 지울까요?")) return;
  lickBuilder.notes = [];
  lickBuilder.selectedNoteId = "";
  renderLickBuilder();
});
els.lickBuilderDialog?.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  saveCustomLick();
});
els.editViewedLick?.addEventListener("click", () => {
  const lick = getLickById(activeViewedLickId);
  if (!lick) return;
  els.lickViewerDialog.close();
  openLickBuilder(lick);
});
els.drawChordFromPicker?.addEventListener("click", () => {
  const blockId = els.chordPickerBlockId?.value || "";
  els.chordPickerDialog.close();
  openChordBuilder({ blockId: blockId || "__editing__", studentId: activeChordStudentId() || activeStudentId });
});
els.editBlockChords?.addEventListener("click", () => openChordPicker("__editing__"));
els.drawBlockChord?.addEventListener("click", () => openChordBuilder({ blockId: "__editing__", studentId: activeStudentId }));
els.editBlockRhythms?.addEventListener("click", () => openRhythmPicker("__editing__"));
els.drawBlockRhythm?.addEventListener("click", () => openRhythmBuilder({ blockId: "__editing__" }));
els.rhythmBuilderCategory?.addEventListener("change", syncRhythmBuilderOptions);
els.rhythmBuilderMeter?.addEventListener("change", syncRhythmBuilderOptions);
els.rhythmBuilderUnit?.addEventListener("change", syncRhythmBuilderOptions);
els.rhythmBuilderBars?.addEventListener("change", syncRhythmBuilderOptions);
els.toggleRhythmPlayback?.addEventListener("click", toggleRhythmPlayback);
els.rhythmPlaybackTempo?.addEventListener("input", () => {
  syncRhythmPlaybackControls(els.rhythmPlaybackTempo.value);
});
els.rhythmPlaybackTempoRange?.addEventListener("input", () => {
  syncRhythmPlaybackControls(els.rhythmPlaybackTempoRange.value);
});
els.revealFretboardNotes?.addEventListener("click", () => setAllFretboardNotes(true));
els.clearFretboardNotes?.addEventListener("click", () => setAllFretboardNotes(false));
els.clearDiatonicPractice?.addEventListener("click", () => clearDiatonicPractice());
els.practiceToolStudent?.addEventListener("change", renderDiatonicPractice);
els.scalePracticeKey?.addEventListener("change", () => {
  scalePractice.key = els.scalePracticeKey.value;
  renderScalePractice();
});
els.scalePracticeType?.addEventListener("change", () => {
  scalePractice.type = els.scalePracticeType.value;
  renderScalePractice();
});
els.scalePracticeSignature?.addEventListener("change", () => {
  scalePractice.signature = els.scalePracticeSignature.value;
  renderScalePractice();
});
els.undoScalePracticeNote?.addEventListener("click", () => {
  scalePractice.notes.pop();
  renderScalePractice();
});
els.clearScalePractice?.addEventListener("click", () => {
  scalePractice.notes = [];
  renderScalePractice();
});
els.savePracticeToolResult?.addEventListener("click", savePracticeToolResult);
els.clearRhythmBuilder?.addEventListener("click", () => {
  rhythmBuilder.cells = normalizeRhythmCells([], rhythmSlotCount(rhythmBuilder.meter, rhythmBuilder.unit, rhythmBuilder.bars));
  renderRhythmBuilder();
});
els.rhythmBuilderBoard?.addEventListener("click", (event) => {
  const mute = event.target.closest("[data-rhythm-mute]");
  if (mute) {
    toggleRhythmMute(Number(mute.dataset.rhythmMute));
    return;
  }
  const finger = event.target.closest("[data-rhythm-finger]");
  if (finger) {
    const [index, fingerNumber] = finger.dataset.rhythmFinger.split(":").map(Number);
    toggleRhythmFinger(index, fingerNumber);
    return;
  }
  const hit = event.target.closest("[data-rhythm-hit]");
  if (hit) {
    toggleRhythmHit(Number(hit.dataset.rhythmHit));
    return;
  }
  const accent = event.target.closest("[data-rhythm-accent]");
  if (accent) {
    toggleRhythmAccent(Number(accent.dataset.rhythmAccent));
    return;
  }
  const codeChange = event.target.closest("[data-rhythm-code-change]");
  if (codeChange) {
    toggleRhythmCodeChange(Number(codeChange.dataset.rhythmCodeChange));
    return;
  }
  const stroke = event.target.closest("[data-rhythm-stroke]");
  if (stroke) toggleRhythmStroke(Number(stroke.dataset.rhythmStroke));
});
els.rhythmBuilderDialog?.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  saveCustomRhythmFromBuilder();
});
els.rhythmBuilderDialog?.addEventListener("close", () => {
  stopRhythmPlayback();
  const context = rhythmBuilder.viewerContext;
  rhythmBuilder.viewerContext = null;
  restoreCapturedImageViewer(context);
});
els.rhythmPickerDialog?.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  saveRhythmPickerSelection();
});
els.chordBuilderPrevFret.addEventListener("click", () => {
  chordBuilder.baseFret = Math.max(1, chordBuilder.baseFret - 1);
  renderChordBuilder();
});
els.chordBuilderNextFret.addEventListener("click", () => {
  chordBuilder.baseFret = Math.min(18, chordBuilder.baseFret + 1);
  renderChordBuilder();
});
els.chordBuilderCategory?.addEventListener("change", () => {
  chordBuilder.category = els.chordBuilderCategory.value;
});
els.clearChordBuilder.addEventListener("click", () => {
  chordBuilder.positions = [];
  chordBuilder.openStrings = [];
  renderChordBuilder();
});
els.chordBuilderBoard.addEventListener("click", (event) => {
  const openString = event.target.closest("[data-chord-open-string]");
  if (openString) {
    toggleChordBuilderOpenString(Number(openString.dataset.chordOpenString));
    return;
  }
  const cell = event.target.closest("[data-chord-string]");
  if (!cell) return;
  toggleChordBuilderPosition(Number(cell.dataset.chordString), Number(cell.dataset.chordFret));
});
els.chordBuilderDialog.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  saveCustomChordFromBuilder();
});
els.chordBuilderDialog.addEventListener("close", () => {
  const context = chordBuilder.viewerContext;
  chordBuilder.viewerContext = null;
  restoreCapturedImageViewer(context);
});
els.applyBulkTags.addEventListener("click", async () => {
  const tags = parseTags(els.bulkTagInput.value);
  const selectedIds = [...selectedBlockIds];
  if (!selectedIds.length) {
    showToast("먼저 블럭을 선택하세요.");
    return;
  }
  if (!tags.length) {
    showToast("추가할 태그를 입력하세요.");
    return;
  }

  const selectedSet = new Set(selectedIds);
  state.blocks = state.blocks.map((block) =>
    selectedSet.has(block.id)
      ? {
          ...block,
          tags: [...new Set([...(block.tags || []), ...tags])],
          updatedAt: nowIso(),
        }
      : block,
  );
  els.bulkTagInput.value = "";
  render();
  saveStateInBackground({}, `${selectedIds.length}개 블럭에 태그를 추가했습니다.`);
});
els.closeImageViewer.addEventListener("click", closeImageViewer);
els.imageViewerZoomOut.addEventListener("click", () => changeImageViewerZoom(-0.1));
els.imageViewerZoomIn.addEventListener("click", () => changeImageViewerZoom(0.1));
els.imageViewerPrev.addEventListener("click", () => moveImageViewer(-1));
els.imageViewerNext.addEventListener("click", () => moveImageViewer(1));
els.imageViewerBack.addEventListener("click", restorePreviousImageViewer);
els.imageViewerChords.addEventListener("click", (event) => {
  event.preventDefault();
  openImageViewerChords();
});
els.imageViewerRhythm.addEventListener("click", (event) => {
  event.preventDefault();
  openImageViewerRhythm();
});
els.imageViewerChordBuilder.addEventListener("click", () => {
  const item = imageViewer.items[imageViewer.index];
  openChordBuilder({
    studentId: imageViewerStudentId(),
    blockId: item?.blockId || "",
    lessonId: item?.lessonId || "",
  });
});
els.imageViewerMarkup.addEventListener("click", () => setImageMarkupActive(!imageMarkup.active));
els.imageMarkupSelect.addEventListener("click", () => setImageMarkupTool("select"));
els.imageMarkupPen.addEventListener("click", () => setImageMarkupTool("pen"));
els.imageMarkupText.addEventListener("click", () => setImageMarkupTool("text"));
els.imageMarkupStampMajor?.addEventListener("click", () => setImageMarkupStamp("major"));
els.imageMarkupStampMinor?.addEventListener("click", () => setImageMarkupStamp("minor"));
els.imageMarkupStampDominant?.addEventListener("click", () => setImageMarkupStamp("dominant"));
els.imageMarkupStampTwoFive?.addEventListener("click", () => setImageMarkupStamp("twofive"));
els.imageMarkupStampMotion?.addEventListener("click", () => setImageMarkupStamp("motion"));
els.imageMarkupChordStampList?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-markup-chord-stamp]");
  if (!button) return;
  setImageMarkupStamp("chord", button.dataset.markupChordStamp);
  if (els.imageMarkupChordStamps) els.imageMarkupChordStamps.open = false;
});
els.imageMarkupStampSize?.addEventListener("input", () => {
  imageMarkup.stampSize = Math.max(0.4, Math.min(2.5, Number(els.imageMarkupStampSize.value) / 100 || 1));
  const selected = selectedImageMarkupAction();
  if (selected?.type === "stamp") {
    selected.size = imageMarkup.stampSize;
    selected.updatedAt = nowIso();
  }
  renderImageMarkupStampStatus();
  renderImageMarkup();
});
els.imageMarkupStampSize?.addEventListener("change", () => {
  if (selectedImageMarkupAction()?.type === "stamp") saveImageMarkup("도장 크기를 저장했습니다.");
});
els.imageMarkupDone.addEventListener("click", () => setImageMarkupActive(false));
els.imageMarkupDelete.addEventListener("click", deleteSelectedImageMarkup);
els.imageMarkupAlignStamps?.addEventListener("click", alignImageMarkupStampRows);
els.imageMarkupUndo.addEventListener("click", undoImageMarkup);
els.imageMarkupRedo?.addEventListener("click", redoImageMarkup);
els.imageMarkupClear.addEventListener("click", () => {
  const markup = currentScoreMarkup(true);
  if (!markup.actions.length || !window.confirm("이 악보의 필기를 모두 지울까요?")) return;
  markup.actions = [];
  renderImageMarkup();
  saveImageMarkup("악보 필기를 모두 지웠습니다.");
});
els.imageMarkupCanvas.addEventListener("pointerdown", (event) => {
  if (!imageMarkup.active || event.button > 0) return;
  if (event.target.closest?.(".image-markup-text-editor")) return;
  event.preventDefault();
  const resizeTarget = event.target.closest?.("[data-markup-resize-id]");
  const actionTarget = event.target.closest?.("[data-markup-action-id]");
  const targetId = resizeTarget?.dataset.markupResizeId || actionTarget?.dataset.markupActionId || "";
  if (targetId) {
    imageMarkup.selectedId = targetId;
    let action = selectedImageMarkupAction();
    if (!action) return;
    if (action.type === "stamp") {
      imageMarkup.stampKind = action.kind || "major";
      imageMarkup.stampSize = Math.max(0.4, Math.min(2.5, Number(action.size) || 1));
      imageMarkup.stampChordFile = action.chordFile || "";
      renderImageMarkupStampStatus();
    }
    if (action.type === "text" && !resizeTarget && !event.altKey) {
      const textRect = actionTarget.getBoundingClientRect();
      const edge = Math.min(
        Math.abs(event.clientX - textRect.left),
        Math.abs(textRect.right - event.clientX),
        Math.abs(event.clientY - textRect.top),
        Math.abs(textRect.bottom - event.clientY),
      );
      if (edge > 8) {
        openImageMarkupTextEditor(action);
        return;
      }
    }
    const shouldDuplicate = !resizeTarget && event.altKey;
    if (shouldDuplicate) {
      const duplicate = structuredClone(action);
      duplicate.id = uid("mark");
      currentScoreMarkup(true).actions.push(duplicate);
      imageMarkup.selectedId = duplicate.id;
      action = duplicate;
    }
    els.imageMarkupCanvas.setPointerCapture(event.pointerId);
    imageMarkup.interaction = {
      type: resizeTarget ? "resize" : "move",
      actionId: action.id,
      start: markupPoint(event),
      snapshot: structuredClone(action),
      duplicated: shouldDuplicate,
    };
    renderImageMarkup();
    return;
  }
  if (imageMarkup.tool === "select") {
    imageMarkup.selectedId = "";
    renderImageMarkup();
    return;
  }
  if (imageMarkup.tool === "text") {
    addImageMarkupText(event);
    return;
  }
  if (imageMarkup.tool === "stamp") {
    const rect = els.imageMarkupCanvas.getBoundingClientRect();
    const action = {
      type: "stamp",
      id: uid("mark"),
      x: Math.max(0, Math.min(96, ((event.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(0, Math.min(96, ((event.clientY - rect.top) / rect.height) * 100)),
      kind: imageMarkup.stampKind,
      degree: imageMarkup.stampDegree,
      accidental: imageMarkup.stampAccidental,
      size: imageMarkup.stampSize,
      chordFile: imageMarkup.stampKind === "chord" ? imageMarkup.stampChordFile : "",
      chordSnapshot: imageMarkup.stampKind === "chord" ? normalizeCustomChord(imageMarkupChordForStamp()) : null,
      updatedAt: nowIso(),
    };
    currentScoreMarkup(true).actions.push(action);
    imageMarkup.selectedId = action.id;
    imageMarkup.stampPreview = null;
    renderImageMarkup();
    saveImageMarkup(`${imageMarkupStampLabel(action)} 도장을 찍었습니다.`);
    return;
  }
  els.imageMarkupCanvas.setPointerCapture(event.pointerId);
  let drawing = imageMarkup.pendingDrawingId
    ? currentScoreMarkup(true).actions.find((action) => action.id === imageMarkup.pendingDrawingId)
    : null;
  if (!drawing) {
    drawing = { type: "drawing", id: uid("mark"), paths: [] };
    imageMarkup.pendingDrawingId = drawing.id;
    currentScoreMarkup(true).actions.push(drawing);
  }
  const path = [markupPoint(event)];
  drawing.paths.push(path);
  imageMarkup.drawing = { action: drawing, points: path };
  renderImageMarkup();
});
els.imageMarkupCanvas.addEventListener("pointermove", (event) => {
  if (!imageMarkup.active) return;
  if (imageMarkup.interaction) {
    event.preventDefault();
    const point = markupPoint(event);
    const { start, snapshot, type, actionId } = imageMarkup.interaction;
    const action = currentScoreMarkup(true).actions.find((entry) => entry.id === actionId);
    if (!action) return;
    const dx = point.x - start.x;
    const dy = point.y - start.y;
    if (type === "move") {
      if (action.type === "stroke") action.points = snapshot.points.map((entry) => ({ x: Math.max(0, Math.min(1000, entry.x + dx)), y: Math.max(0, Math.min(1000, entry.y + dy)) }));
      if (action.type === "drawing") action.paths = snapshot.paths.map((path) => path.map((entry) => ({ x: Math.max(0, Math.min(1000, entry.x + dx)), y: Math.max(0, Math.min(1000, entry.y + dy)) })));
      if (action.type === "text") {
        action.x = Math.max(0, Math.min(94, Number(snapshot.x) + dx / 10));
        action.y = Math.max(0, Math.min(94, Number(snapshot.y) + dy / 10));
      }
      if (action.type === "stamp") {
        action.x = Math.max(0, Math.min(96, Number(snapshot.x) + dx / 10));
        action.y = Math.max(0, Math.min(96, Number(snapshot.y) + dy / 10));
        action.updatedAt = nowIso();
      }
    } else if (action.type === "stroke" || action.type === "drawing") {
      const bounds = strokeBounds(snapshot);
      const scale = Math.max(0.2, Math.min(5, Math.max((point.x - bounds.left) / bounds.width, (point.y - bounds.top) / bounds.height)));
      if (action.type === "stroke") action.points = snapshot.points.map((entry) => ({ x: bounds.left + (entry.x - bounds.left) * scale, y: bounds.top + (entry.y - bounds.top) * scale }));
      else action.paths = snapshot.paths.map((path) => path.map((entry) => ({ x: bounds.left + (entry.x - bounds.left) * scale, y: bounds.top + (entry.y - bounds.top) * scale })));
    } else if (action.type === "text") {
      action.width = Math.max(2, Math.min(98 - Number(action.x || 0), (Number(snapshot.width) || 10) + dx / 10));
      action.height = Math.max(2, Math.min(98 - Number(action.y || 0), (Number(snapshot.height) || 4) + dy / 10));
      action.scale = Math.max(0.5, Math.min(3, (Number(snapshot.scale) || 1) + Math.max(dx, dy) / 260));
    } else if (action.type === "stamp") {
      action.size = Math.max(0.4, Math.min(2.5, (Number(snapshot.size) || 1) + Math.max(dx, dy) / 300));
      imageMarkup.stampSize = action.size;
      action.updatedAt = nowIso();
      renderImageMarkupStampStatus();
    }
    renderImageMarkup();
    return;
  }
  if (imageMarkup.tool === "stamp") {
    const rect = els.imageMarkupCanvas.getBoundingClientRect();
    imageMarkup.stampPreview = {
      x: Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)),
    };
    renderImageMarkup();
    return;
  }
  if (!imageMarkup.drawing) return;
  event.preventDefault();
  const point = markupPoint(event);
  const previous = imageMarkup.drawing.points[imageMarkup.drawing.points.length - 1];
  if (Math.hypot(point.x - previous.x, point.y - previous.y) < 2) return;
  imageMarkup.drawing.points.push(point);
  renderImageMarkup();
});
const finishImageMarkupStroke = (event) => {
  if (imageMarkup.interaction) {
    const interaction = imageMarkup.interaction;
    const duplicated = interaction.duplicated;
    if (els.imageMarkupCanvas.hasPointerCapture?.(event.pointerId)) els.imageMarkupCanvas.releasePointerCapture(event.pointerId);
    imageMarkup.interaction = null;
    saveImageMarkup(duplicated ? "필기를 복사했습니다." : "필기 위치와 크기를 저장했습니다.");
    return;
  }
  if (!imageMarkup.drawing) return;
  if (els.imageMarkupCanvas.hasPointerCapture?.(event.pointerId)) els.imageMarkupCanvas.releasePointerCapture(event.pointerId);
  if (imageMarkup.drawing.points.length < 2) imageMarkup.drawing.action.paths.pop();
  imageMarkup.selectedId = imageMarkup.drawing.action.id;
  imageMarkup.drawing = null;
  renderImageMarkup();
};
els.imageMarkupCanvas.addEventListener("pointerup", finishImageMarkupStroke);
els.imageMarkupCanvas.addEventListener("pointercancel", finishImageMarkupStroke);
els.imageMarkupCanvas.addEventListener("pointerleave", () => {
  if (!imageMarkup.interaction && !imageMarkup.drawing && imageMarkup.stampPreview) {
    imageMarkup.stampPreview = null;
    renderImageMarkup();
  }
});

els.imageMarkupTextLayer.addEventListener("click", (event) => {
  const textTarget = event.target.closest?.("[data-markup-text-id]");
  const stampTarget = event.target.closest?.("[data-markup-stamp-id]");
  if (stampTarget && !imageMarkup.active) {
    event.preventDefault();
    setImageMarkupActive(true);
    imageMarkup.selectedId = stampTarget.dataset.markupStampId;
    renderImageMarkup();
    return;
  }
  if (!textTarget || event.target.closest?.("[data-markup-resize-id]") || event.detail > 1 || imageMarkup.active) return;
  event.preventDefault();
  setImageMarkupActive(true);
  const action = currentScoreMarkup(true).actions.find((entry) => entry.id === textTarget.dataset.markupTextId);
  if (action?.type === "text") openImageMarkupTextEditor(action);
});

els.imageMarkupTextLayer.addEventListener("dblclick", (event) => {
  const textTarget = event.target.closest?.("[data-markup-text-id]");
  if (!textTarget || event.target.closest?.("[data-markup-resize-id]")) return;
  event.preventDefault();
  if (!imageMarkup.active) setImageMarkupActive(true);
  const action = currentScoreMarkup(true).actions.find((entry) => entry.id === textTarget.dataset.markupTextId);
  if (action?.type === "text") openImageMarkupTextEditor(action);
});

els.imageViewerImage.addEventListener("load", () => {
  fitImageViewerToScreen();
  renderImageMarkup();
});
els.imageViewerChordGrid?.addEventListener("dragstart", (event) => {
  const card = event.target.closest("[data-viewer-chord-index]");
  if (!card) return;
  viewerChordDragIndex = Number(card.dataset.viewerChordIndex);
  card.classList.add("dragging");
  event.dataTransfer.effectAllowed = "move";
});
els.imageViewerChordGrid?.addEventListener("dragover", (event) => {
  const card = event.target.closest("[data-viewer-chord-index]");
  if (!card || viewerChordDragIndex < 0) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
});
els.imageViewerChordGrid?.addEventListener("drop", (event) => {
  const card = event.target.closest("[data-viewer-chord-index]");
  if (!card || viewerChordDragIndex < 0) return;
  event.preventDefault();
  reorderImageViewerChords(viewerChordDragIndex, Number(card.dataset.viewerChordIndex));
  viewerChordDragIndex = -1;
});
els.imageViewerChordGrid?.addEventListener("dragend", () => {
  viewerChordDragIndex = -1;
  els.imageViewerChordGrid.querySelectorAll(".dragging").forEach((card) => card.classList.remove("dragging"));
});
els.imageViewerDialog.addEventListener(
  "wheel",
  (event) => {
    if (!els.imageViewerDialog.open || imageMarkup.active || !event.ctrlKey) return;
    const delta = event.deltaY < 0 ? 0.08 : -0.08;
    zoomImageViewerFromPointer(event, delta);
  },
  { passive: false },
);
els.imageViewerDialog.addEventListener(
  "gesturestart",
  (event) => {
    if (!els.imageViewerDialog.open || imageMarkup.active) return;
    event.preventDefault();
    imageViewer.gestureScale = event.scale || 1;
  },
  { passive: false },
);
els.imageViewerDialog.addEventListener(
  "gesturechange",
  (event) => {
    if (!els.imageViewerDialog.open || imageMarkup.active) return;
    event.preventDefault();
    const nextScale = event.scale || 1;
    const delta = nextScale - imageViewer.gestureScale;
    imageViewer.gestureScale = nextScale;
    setImageViewerZoom(imageViewer.zoom + delta * 0.45);
  },
  { passive: false },
);
els.imageViewerDialog.addEventListener("click", (event) => {
  if (event.target === els.imageViewerDialog) closeImageViewer();
});
window.addEventListener("resize", () => {
  if (els.imageViewerDialog.open) {
    fitImageViewerToScreen();
    renderImageMarkup();
  }
});
document.addEventListener("keydown", (event) => {
  if (els.lickBuilderDialog?.open && ["Backspace", "Delete"].includes(event.key) && !event.target.matches("input, textarea, select, [contenteditable='true']")) {
    event.preventDefault();
    deleteSelectedLickNote();
    return;
  }
  if (!els.imageViewerDialog.open) return;
  const isEditingField = event.target.matches("input, textarea, [contenteditable='true']");
  const modifier = event.metaKey || event.ctrlKey;
  if (imageMarkup.active && !isEditingField && modifier && event.key.toLowerCase() === "z") {
    event.preventDefault();
    if (event.shiftKey) redoImageMarkup();
    else undoImageMarkup();
    return;
  }
  if (imageMarkup.active && !isEditingField && event.ctrlKey && event.key.toLowerCase() === "y") {
    event.preventDefault();
    redoImageMarkup();
    return;
  }
  const degreeStampActive = ["major", "minor", "dominant"].includes(imageMarkup.stampKind);
  if (imageMarkup.active && imageMarkup.tool === "stamp" && degreeStampActive && !isEditingField) {
    if (/^[1-7]$/.test(event.key)) {
      event.preventDefault();
      imageMarkup.stampDegree = Number(event.key);
      renderImageMarkupStampStatus();
      return;
    }
    if (event.metaKey && ["+", "=", "-"].includes(event.key)) {
      event.preventDefault();
      imageMarkup.stampAccidental = Math.max(-1, Math.min(1, imageMarkup.stampAccidental + (event.key === "-" ? -1 : 1)));
      renderImageMarkupStampStatus();
      return;
    }
  }
  if (imageMarkup.active && imageMarkup.selectedId && ["Backspace", "Delete"].includes(event.key) && !isEditingField) {
    event.preventDefault();
    deleteSelectedImageMarkup();
    return;
  }
  if (isEditingField) return;
  if (event.key === "ArrowLeft") moveImageViewer(-1);
  if (event.key === "ArrowRight") moveImageViewer(1);
  if (event.key === "+" || event.key === "=") changeImageViewerZoom(0.1);
  if (event.key === "-") changeImageViewerZoom(-0.1);
});
els.saveResourceLibrary.addEventListener("click", async () => {
  state.resourceLibraryUrl = els.resourceLibraryUrl.value.trim();
  renderShare();
  saveStateInBackground({}, "레슨 자료실 링크를 저장했습니다.");
});
els.migrateStorageFiles.addEventListener("click", migrateEmbeddedFilesToStorage);
els.shareStudentPicker.addEventListener("change", () => {
  activeShareStudentId = els.shareStudentPicker.value;
  renderShare();
});
els.shareScheduleLink?.addEventListener("click", () => {
  document.querySelector("#shareScheduleSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
});
document.addEventListener("input", (event) => {
  if (event.target.matches("[data-tempo-slider]")) {
    setTempo(event.target.value);
    return;
  }
  if (event.target.matches("[data-tempo-input]")) {
    const value = Number(event.target.value);
    if (value >= 40 && value <= 220) setTempo(value);
  }
});
document.addEventListener("change", (event) => {
  if (event.target.matches("[data-tempo-input]")) setTempo(event.target.value);
  if (event.target.matches("[data-advanced-metronome]")) setAdvancedMetronome(event.target.checked);
  if (event.target.matches("[data-backbeat-metronome]")) setBackbeatMetronome(event.target.checked);
});
document.addEventListener("click", async (event) => {
  const meterButton = event.target.closest("[data-meter]");
  if (meterButton) {
    setMeter(meterButton.dataset.meter);
    return;
  }

  const metronomeButton = event.target.closest("[data-metronome-toggle]");
  if (metronomeButton) {
    if (metronome.isPlaying) {
      stopMetronome();
      return;
    }
    try {
      await startMetronome();
    } catch (error) {
      console.error(error);
      showToast("메트로놈 소리를 시작하지 못했습니다. 브라우저 소리 권한을 확인해주세요.", 5000);
    }
    return;
  }

  if (event.target.closest("[data-random-practice]")) {
    event.preventDefault();
    openRandomPracticeScore();
    return;
  }

  if (event.target.closest("[data-select-visible-practice-blocks]")) {
    selectVisiblePracticeBlocks();
    return;
  }

  if (event.target.closest("[data-apply-bulk-metadata]")) {
    applyBulkPracticeMetadata();
    return;
  }

  if (event.target.closest("[data-clear-bulk-curriculum]")) {
    clearBulkCurriculumChecks();
    return;
  }

  if (event.target.closest("[data-apply-bulk-curriculum]")) {
    applyBulkCurriculumTags();
  }
  if (event.target.closest("[data-remove-bulk-curriculum]")) {
    applyBulkCurriculumTags("remove");
  }
});

window.addEventListener("hashchange", () => {
  const action = window.location.hash;
  if (!action.startsWith("#viewer-")) return;
  history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  if (!els.imageViewerDialog.open) return;
  if (action === "#viewer-random") openRandomPracticeScore();
  if (action === "#viewer-chords") openImageViewerChords();
  if (action === "#viewer-rhythm") openImageViewerRhythm();
});
els.adminLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  els.loginMessage.textContent = "";

  try {
    const response = await fetch(SERVER_LOGIN_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: els.adminPassword.value }),
    });
    if (!response.ok) {
      els.loginMessage.textContent = "비밀번호가 맞지 않습니다.";
      return;
    }
    const result = await response.json();
    sessionStorage.setItem(ADMIN_TOKEN_KEY, result.token);
    els.adminPassword.value = "";
    showAppShell();
    await init();
  } catch (error) {
    console.error(error);
    els.loginMessage.textContent = "로그인 요청에 실패했습니다.";
  }
});
$("#newType").addEventListener("change", updatePracticeFieldsVisibility);
$("#assignSelected").addEventListener("click", () => {
  const student = getActiveStudent();
  if (student) assignSelectedToStudent(student.id);
});

$("#openQuickAdd").addEventListener("click", () => openBlockDialog());

function openBlockDialog(blockId = "") {
  const block = blockId ? getBlock(blockId) : null;
  const practice = normalizePractice(block?.practice);
  const curriculum = block ? normalizeCurriculum(block.curriculum) : emptyCurriculum();
  editingCurriculumSkills = new Set(CURRICULUM_AREAS.flatMap((area) => curriculum[area.key] || []));
  activeBlockCurriculumArea = CURRICULUM_AREAS.find((area) => (curriculum[area.key] || []).length)?.key || "left";
  openBlockCurriculumGroups = new Set();
  CURRICULUM_AREAS.forEach((area) => area.groups.forEach((item) => {
    if (item.skills.some((entry) => editingCurriculumSkills.has(entry.id))) openBlockCurriculumGroups.add(`${area.key}:${item.label}`);
  }));
  blockCurriculumSearch = "";
  editingBlockChordNames = normalizeChordNames(block?.chords || []);
  editingBlockRhythmIds = normalizeRhythmIds(block?.rhythms || []);
  editingBlockCopyLinkIds = normalizeCopyLinkIds(block?.copyLinkIds || []);
  els.blockDialogTitle.textContent = block ? "블럭 편집" : "블럭 추가";
  els.editingBlockId.value = block?.id || "";
  $("#newTitle").value = block?.title || "";
  $("#newType").value = block?.kind || "theory";
  $("#newSummary").value = block?.summary || "";
  $("#newTags").value = nonCurriculumTags(block?.tags || []).join(", ");
  $("#newResources").value = block ? normalizeResources(block).filter((resource) => typeof resource === "string" && !isScoreResource(block, resource)).join("\n") : "";
  els.newScores.value = block ? normalizeScores(block).filter((score) => typeof score === "string").join("\n") : "";
  renderExistingScoreList(block);
  els.newAudioLink.value = block?.audioLink || "";
  els.practiceTempo.value = practice.tempo || "";
  els.practiceKey.value = practice.key || "";
  els.practiceBeat.value = practice.beat || "";
  els.practiceChords.value = normalizeChordNames(block?.chords || []).map((name) => getChordByName(name)?.name || name).join(", ");
  renderBlockScoreBookOptions(block?.scoreBookIds || []);
  if (els.newScoreBookName) els.newScoreBookName.value = "";
  els.practiceCategories.forEach((checkbox) => {
    checkbox.checked = practice.categories.includes(checkbox.value);
  });
  els.practiceGenres.forEach((checkbox) => {
    checkbox.checked = practice.genres.includes(checkbox.value);
  });
  renderPracticeSkillFields();
  els.newFiles.value = "";
  els.newScoreFiles.value = "";
  updatePracticeFieldsVisibility();
  renderBlockAssetLists();
  els.materialDialog.showModal();
}

function renderBlockAssetLists() {
  if (els.blockChordAssetList) {
    els.blockChordAssetList.innerHTML = editingBlockChordNames.length
      ? editingBlockChordNames
          .map((name) => {
            const chord = getChordByName(name);
            const label = chord?.name || name;
            return `
              <span class="selected-chord-pill">
                <b>${escapeHTML(label)}</b>
                <button class="icon-button tiny-button" type="button" data-remove-editing-chord="${escapeHTML(name)}" aria-label="${escapeHTML(label)} 제거">×</button>
              </span>
            `;
          })
          .join("")
      : `<span class="empty-inline">연결된 코드표가 없습니다.</span>`;
  }
  if (els.blockRhythmAssetList) {
    els.blockRhythmAssetList.innerHTML = editingBlockRhythmIds.length
      ? editingBlockRhythmIds
          .map((id) => {
            const rhythm = getRhythmById(id);
            const label = rhythm?.name || id;
            return `
              <span class="selected-chord-pill">
                <b>${escapeHTML(label)}</b>
                ${rhythm ? `<button class="asset-pill-edit" type="button" data-edit-rhythm="${escapeHTML(id)}">수정</button>` : ""}
                <button class="icon-button tiny-button" type="button" data-remove-editing-rhythm="${escapeHTML(id)}" aria-label="${escapeHTML(label)} 제거">×</button>
              </span>
            `;
          })
          .join("")
      : `<span class="empty-inline">연결된 리듬표가 없습니다.</span>`;
  }
  renderBlockCopyLinkOptions();
}

function renderBlockCopyLinkOptions() {
  if (!els.blockCopyLinkOptions) return;
  const selected = new Set(editingBlockCopyLinkIds);
  const items = copyLinks();
  els.blockCopyLinkOptions.innerHTML = items.length
    ? items.map((item) => `<label>
        <input type="checkbox" data-block-copy-link="${escapeHTML(item.id)}" ${selected.has(item.id) ? "checked" : ""} />
        <span><strong>${escapeHTML(item.name)}</strong>${item.content ? `<small>${escapeHTML(item.content)}</small>` : ""}</span>
      </label>`).join("")
    : `<span class="empty-inline">카피 사전에 등록된 링크가 없습니다.</span>`;
}

function renderExistingScoreList(block) {
  const scores = block ? normalizeScores(block).filter((score) => typeof score === "object") : [];
  els.existingScoreList.innerHTML = scores.length
    ? `
      <div class="field-head compact">
        <strong>기존 악보</strong>
        <span>체크를 끄면 저장할 때 제거됩니다.</span>
      </div>
      <div class="existing-score-items">
        ${scores
          .map(
            (score, index) => `
              <label>
                <input type="checkbox" data-keep-score-index="${index}" checked />
                <span>${escapeHTML(resourceLabel(score))}</span>
              </label>
            `,
          )
          .join("")}
      </div>
    `
    : "";
}

function updatePracticeFieldsVisibility() {
  els.practiceFields.hidden = $("#newType").value !== "practice";
}

function readFileAsResource(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, type: file.type, data: reader.result });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadResource(resource) {
  const response = await fetch(SERVER_UPLOAD_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(resource),
  });

  if (!response.ok) {
    let detail = await response.text();
    try {
      const parsed = JSON.parse(detail);
      detail = parsed.detail || parsed.error || detail;
    } catch {}
    throw new Error(`파일 업로드 실패: ${response.status} ${detail}`);
  }

  return response.json();
}

function isStorageMigrationResource(resource) {
  if (typeof resource !== "object" || typeof resource.data !== "string") return false;
  if (resource.data.startsWith("/files/")) return false;
  if (resource.data.startsWith("data:")) return true;

  const type = resourceType(resource);
  const isScoreFile = type === "image" || type === "pdf";
  const isSupabaseStorageUrl = /^https?:\/\//i.test(resource.data) && resource.data.includes("/storage/v1/object/public/");
  return isScoreFile && isSupabaseStorageUrl;
}

async function migrateEmbeddedFilesToStorage() {
  const resourcesToMove = state.blocks.flatMap((block) => [
    ...normalizeScores(block)
      .filter(isStorageMigrationResource)
      .map((resource) => ({ block, resource, field: "scores" })),
    ...normalizeResources(block)
      .filter((resource) => !isScoreResource(block, resource))
      .filter(isStorageMigrationResource)
      .map((resource) => ({ block, resource, field: "resources" })),
  ]);
  if (!resourcesToMove.length) {
    showToast("옮길 기존 악보가 없습니다.");
    return;
  }
  if (!confirm(`기존 악보 ${resourcesToMove.length}개를 파일 저장소로 옮길까요?`)) return;

  els.migrateStorageFiles.disabled = true;
  showToast(`기존 악보 ${resourcesToMove.length}개를 옮기는 중입니다.`);

  try {
    for (let index = 0; index < resourcesToMove.length; index += 1) {
      const { block, resource, field } = resourcesToMove[index];
      const uploaded = await uploadResource(resource);
      block[field] = (field === "scores" ? normalizeScores(block) : normalizeResources(block)).map((item) => (item === resource ? uploaded : item));
      block.updatedAt = nowIso();
      if ((index + 1) % 3 === 0) showToast(`${index + 1}/${resourcesToMove.length}개 옮기는 중...`);
    }
    render();
    saveStateInBackground({ mode: "overwrite" }, "기존 악보를 파일 저장소로 옮겼습니다.");
  } catch (error) {
    console.error(error);
    showToast(`악보 옮기기 실패: ${String(error.message || error)}`, 9000);
  } finally {
    els.migrateStorageFiles.disabled = false;
  }
}

async function readFileAsUploadedResource(file) {
  const resource = await readFileAsResource(file);
  return uploadResource(resource);
}

function hasDraggedFiles(event) {
  return [...(event.dataTransfer?.types || [])].includes("Files");
}

function fileNameWithoutExtension(name) {
  return name.replace(/\.[^/.]+$/, "") || name;
}

function droppedFileBlockKind() {
  if (activeKindFilter === "theory" || activeKindFilter === "practice") return activeKindFilter;
  return "";
}

async function createBlocksFromDroppedFiles(files) {
  const kind = droppedFileBlockKind();
  const acceptedFiles = files.filter((file) => /^(image\/png|image\/jpeg|application\/pdf)$/.test(file.type));

  if (!kind) {
    showToast("이론 또는 실습 버튼을 누른 상태에서 파일을 넣어주세요.");
    return;
  }
  if (!acceptedFiles.length) {
    showToast("PNG, JPG, PDF 파일만 블럭으로 만들 수 있습니다.");
    return;
  }

  try {
    const resources = await Promise.all(acceptedFiles.map(readFileAsUploadedResource));
    const blocks = resources.map((resource) => ({
      id: uid("blk"),
      title: fileNameWithoutExtension(resource.name),
      kind,
      summary: "",
      tags: [],
      audioLink: "",
      chords: [],
      rhythms: [],
      practice: normalizePractice(),
      scoreBookIds: kind === "practice" && els.dropScoreBookPicker?.value ? [els.dropScoreBookPicker.value] : [],
      scores: kind === "practice" && resourceType(resource) === "image" ? [resource] : [],
      resources: kind === "practice" && resourceType(resource) === "image" ? [] : [resource],
      updatedAt: nowIso(),
    }));
    state.blocks = [...blocks, ...state.blocks];
    blocks.forEach((block) => expandedLibraryBlockIds.add(block.id));
    render();
    saveStateInBackground({}, `${blocks.length}개 ${blockKindLabel(kind)} 블럭을 만들었습니다.`);
  } catch (error) {
    console.error(error);
    showToast("파일을 블럭으로 만드는 중 문제가 생겼습니다.");
  }
}

$("#materialForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (event.submitter?.value === "cancel") {
    els.materialDialog.close();
    event.target.reset();
    return;
  }

  const saveButton = $("#saveMaterial");
  saveButton.disabled = true;

  try {
    const editingId = els.editingBlockId.value;
    const existing = editingId ? getBlock(editingId) : null;
    const linkResources = $("#newResources").value.split("\n").map((item) => item.trim()).filter(Boolean);
    const scoreLinkResources = els.newScores.value.split("\n").map((item) => item.trim()).filter(Boolean);
    const existingScoreObjects = existing ? normalizeScores(existing).filter((score) => typeof score === "object") : [];
    const keptScoreResources = existingScoreObjects.filter((_, index) => document.querySelector(`[data-keep-score-index="${index}"]`)?.checked);
    const keptFileResources = existing ? normalizeResources(existing).filter((resource) => typeof resource === "object" && !isScoreResource(existing, resource)) : [];
    const scoreFileResources = await Promise.all([...els.newScoreFiles.files].map(readFileAsUploadedResource));
    const fileResources = await Promise.all([...els.newFiles.files].map(readFileAsUploadedResource));
    const kind = $("#newType").value;
    const selectedScoreBookIds = [...document.querySelectorAll("[data-block-score-book]:checked")].map((input) => input.dataset.blockScoreBook);
    const newScoreBookName = els.newScoreBookName?.value.trim() || "";
    if (kind === "practice" && newScoreBookName) {
      let book = scoreBookDictionary().find((item) => normalizeText(item.name) === normalizeText(newScoreBookName));
      if (!book) {
        book = normalizeScoreBook({ name: newScoreBookName });
        state.scoreBooks = [...(state.scoreBooks || []), book];
      }
      selectedScoreBookIds.push(book.id);
    }
    const tags = parseTags($("#newTags").value).filter((tag) => !isCurriculumSkillTag(tag));
    const editedChords = normalizeChordNames([...editingBlockChordNames, ...normalizeChordNames(els.practiceChords.value)]);
    const block = {
      id: editingId || uid("blk"),
      title: $("#newTitle").value.trim() || "제목 없는 블럭",
      kind,
      summary: $("#newSummary").value.trim(),
      tags,
      audioLink: els.newAudioLink.value.trim(),
      chords: editedChords,
      rhythms: normalizeRhythmIds(editingBlockRhythmIds),
      copyLinkIds: normalizeCopyLinkIds(editingBlockCopyLinkIds),
      scoreBookIds: kind === "practice" ? normalizeScoreBookIds(selectedScoreBookIds) : [],
      curriculum: selectedBlockCurriculum(),
      curriculumVersion: 2,
      updatedAt: nowIso(),
      practice: {
        tempo: els.practiceTempo.value.trim(),
        key: els.practiceKey.value,
        beat: els.practiceBeat.value,
        categories: [...els.practiceCategories].filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value),
        genres: [...els.practiceGenres].filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value),
        rightHand: existing?.practice?.rightHand || "",
        leftHand: existing?.practice?.leftHand || "",
        technique: existing?.practice?.technique || "",
      },
      scores: uniqueScoreResources([...scoreLinkResources, ...keptScoreResources, ...scoreFileResources]),
      resources: [...linkResources, ...keptFileResources, ...fileResources],
    };

    if (existing) {
      state.blocks = state.blocks.map((item) => (item.id === editingId ? block : item));
    } else {
      state.blocks.unshift(block);
    }

    els.materialDialog.close();
    event.target.reset();
    render();
    saveStateInBackground({}, existing ? "블럭을 수정했습니다." : "블럭을 추가했습니다.");
  } finally {
    saveButton.disabled = false;
  }
});

async function deleteBlockById(blockId) {
  const block = getBlock(blockId);
  if (!block) return;
  if (!confirm(`"${block.title}" 블럭을 삭제할까요? 학생 레슨룸에서도 함께 빠집니다.`)) return;
  state.blocks = state.blocks.filter((item) => item.id !== blockId);
  state.students.forEach((student) => {
    student.lessons.forEach((lesson) => {
      lesson.blockIds = lesson.blockIds.filter((id) => id !== blockId);
      if (lesson.blockAssets) delete lesson.blockAssets[blockId];
      if (lesson.scoreMarkups) delete lesson.scoreMarkups[blockId];
    });
    student.lessons = student.lessons.filter((lesson) => lesson.blockIds.length || lesson.theoryToolIds?.length || lesson.memo);
    if (student.practiceProgress) delete student.practiceProgress[blockId];
  });
  selectedBlockIds.delete(blockId);
  pendingBlockIds.delete(blockId);
  render();
  saveStateInBackground({ mode: "overwrite" }, "블럭을 삭제했습니다.");
}

async function deleteSelectedLibraryBlocks() {
  const ids = [...selectedBlockIds].filter((id) => getBlock(id));
  if (!ids.length) {
    showToast("삭제할 블럭을 선택해주세요.");
    return;
  }
  const label = ids.length === 1 ? `"${getBlock(ids[0]).title}" 블럭` : `선택한 블럭 ${ids.length}개`;
  if (!confirm(`${label}을 삭제할까요? 학생 레슨룸에서도 함께 빠집니다.`)) return;
  const idSet = new Set(ids);
  state.blocks = state.blocks.filter((block) => !idSet.has(block.id));
  state.students.forEach((student) => {
    student.lessons.forEach((lesson) => {
      lesson.blockIds = lesson.blockIds.filter((id) => !idSet.has(id));
      ids.forEach((id) => {
        if (lesson.blockAssets) delete lesson.blockAssets[id];
        if (lesson.scoreMarkups) delete lesson.scoreMarkups[id];
      });
    });
    student.lessons = student.lessons.filter((lesson) => lesson.blockIds.length || lesson.theoryToolIds?.length || lesson.memo);
    if (student.practiceProgress) ids.forEach((id) => delete student.practiceProgress[id]);
  });
  ids.forEach((id) => {
    selectedBlockIds.delete(id);
    pendingBlockIds.delete(id);
    expandedLibraryBlockIds.delete(id);
  });
  render();
  saveStateInBackground({ mode: "overwrite" }, `${ids.length}개 블럭을 삭제했습니다.`);
}

function findLessonById(lessonId) {
  const student = getActiveStudent();
  return student?.lessons.find((lesson) => lesson.id === lessonId);
}

async function moveLessonBlock(lessonId, blockId, direction) {
  const lesson = findLessonById(lessonId);
  if (!lesson) return;
  const index = lesson.blockIds.indexOf(blockId);
  const nextIndex = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || nextIndex < 0 || nextIndex >= lesson.blockIds.length) return;
  const copy = [...lesson.blockIds];
  [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];
  lesson.blockIds = copy;
  lesson.updatedAt = nowIso();
  render();
  saveStateInBackground({}, "블럭 순서를 바꿨습니다.");
}

function getDragAfterElement(container, y) {
  const blocks = [...container.querySelectorAll("[data-draggable-block]:not(.dragging)")];
  return blocks.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) return { offset, element: child };
      return closest;
    },
    { offset: Number.NEGATIVE_INFINITY, element: null },
  ).element;
}

function getHorizontalDragAfterElement(container, x) {
  const tabs = [...container.querySelectorAll("[data-draggable-student]:not(.dragging)")];
  return tabs.reduce(
    (closest, tab) => {
      const box = tab.getBoundingClientRect();
      const offset = x - box.left - box.width / 2;
      if (offset < 0 && offset > closest.offset) return { offset, element: tab };
      return closest;
    },
    { offset: Number.NEGATIVE_INFINITY, element: null },
  ).element;
}

function safeJsonParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

async function reorderLessonBlocksFromDom(lessonId, zone) {
  const lesson = findLessonById(lessonId);
  if (!lesson) return;
  const nextIds = [...zone.querySelectorAll("[data-draggable-block]")].map((node) => node.dataset.draggableBlock);
  if (nextIds.length !== lesson.blockIds.length) return;
  lesson.blockIds = nextIds;
  lesson.updatedAt = nowIso();
  render();
  saveStateInBackground({}, "블럭 순서를 바꿨습니다.");
}

async function addBlockToEditingLesson(lessonId) {
  const lesson = findLessonById(lessonId);
  const picker = document.querySelector(`[data-edit-lesson-block-picker="${lessonId}"]`);
  const blockId = picker?.value;
  if (!lesson || !blockId) return;
  lesson.blockIds = [...new Set([...lesson.blockIds, blockId])];
  ensurePracticeProgress(getActiveStudent(), [blockId]);
  lesson.updatedAt = nowIso();
  renderLessonList(getActiveStudent());
  saveStateInBackground({}, "일지에 블럭을 추가했습니다.");
}

async function saveEditingLesson(lessonId) {
  const student = getActiveStudent();
  const lesson = student?.lessons.find((item) => item.id === lessonId);
  if (!lesson) return;

  const dateInput = document.querySelector(`[data-edit-lesson-date="${lessonId}"]`);
  const memoInput = document.querySelector(`[data-edit-lesson-memo="${lessonId}"]`);
  const nextDate = dateInput?.value || lesson.date;
  const nextMemo = memoInput?.value.trim() || "";
  const sameDateLesson = student.lessons.find((item) => item.id !== lesson.id && item.date === nextDate);
  let nextLessons = [];

  if (sameDateLesson) {
    nextLessons = student.lessons
      .filter((item) => item.id !== lesson.id)
      .map((item) =>
        item.id === sameDateLesson.id
          ? {
              ...item,
              memo: nextMemo || item.memo,
              blockIds: [...new Set([...item.blockIds, ...lesson.blockIds])],
              blockAssets: { ...(item.blockAssets || {}), ...(lesson.blockAssets || {}) },
              scoreMarkups: { ...(item.scoreMarkups || {}), ...(lesson.scoreMarkups || {}) },
              updatedAt: nowIso(),
            }
          : item,
      );
  } else {
    nextLessons = student.lessons.map((item) =>
      item.id === lesson.id
        ? {
            ...item,
            date: nextDate,
            memo: nextMemo,
            updatedAt: nowIso(),
          }
        : item,
    );
  }

  student.lessons = nextLessons;
  editingLessonId = "";
  activeStudentId = student.id;
  activeShareStudentId = student.id;
  render();
  saveStateInBackground({}, "수업 일지를 수정했습니다.");
}

async function removeBlockFromLesson(lessonId, blockId) {
  const student = getActiveStudent();
  const lesson = student?.lessons.find((item) => item.id === lessonId);
  if (!lesson) return;
  lesson.blockIds = lesson.blockIds.filter((id) => id !== blockId);
  if (lesson.blockAssets) delete lesson.blockAssets[blockId];
  if (lesson.scoreMarkups) delete lesson.scoreMarkups[blockId];
  lesson.updatedAt = nowIso();
  if (!lesson.blockIds.length && !lesson.theoryToolIds?.length && !lesson.memo) {
    student.lessons = student.lessons.filter((item) => item.id !== lessonId);
  }
  render();
  saveStateInBackground({ mode: "overwrite" }, "해당 수업에서 블럭을 뺐습니다.");
}

function updateMastery(blockId, level) {
  const student = getActiveStudent();
  if (!student) return;
  setMasteryLevel(student, blockId, level);
  student.updatedAt = nowIso();
  render();
  saveStateInBackground({}, "연습 정도를 저장했습니다.");
}

function updateImageViewerMastery(level) {
  const context = imageViewerPracticeContext();
  if (!context) return;
  setMasteryLevel(context.student, context.block.id, level);
  context.student.updatedAt = nowIso();
  context.item.mastery = masteryLevel(context.student, context.block.id);
  renderImageViewerMastery();
  render();
  saveStateInBackground({}, "연습 정도를 저장했습니다.");
}

async function deleteActiveStudent() {
  const student = getActiveStudent();
  if (!student) return;
  if (!confirm(`"${student.name}" 학생과 레슨룸 기록을 삭제할까요?`)) return;

  state.students = state.students.filter((item) => item.id !== student.id);
  state.studentOrder = (state.studentOrder || []).filter((id) => id !== student.id);
  state.schedule = (state.schedule || []).filter((slot) => slot.studentId !== student.id);
  activeStudentId = state.students[0]?.id || "";
  activeShareStudentId = activeStudentId;
  pendingBlockIds.clear();
  pendingTheoryToolIds.clear();
  selectedBlockIds.clear();
  render();
  saveStateInBackground({ mode: "overwrite" }, `${student.name} 학생을 삭제했습니다.`);
}

$("#addStudent").addEventListener("click", () => els.studentDialog.showModal());
els.deleteStudent.addEventListener("click", deleteActiveStudent);
els.addScheduleSlot.addEventListener("click", addScheduleSlot);
els.addPianoScheduleStudent.addEventListener("click", addPianoScheduleStudent);
els.deleteSelectedBlocks.addEventListener("click", deleteSelectedLibraryBlocks);
els.addSelectedToScoreBook?.addEventListener("click", addSelectedPracticeBlocksToScoreBook);
els.closeBlockViewer.addEventListener("click", closeLibraryBlockViewer);
els.closeBlockViewerBottom.addEventListener("click", closeLibraryBlockViewer);
els.editViewedBlock.addEventListener("click", () => {
  const blockId = els.blockViewerDialog.dataset.blockId;
  closeLibraryBlockViewer();
  openBlockDialog(blockId);
});

$("#studentForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (event.submitter?.value === "cancel") {
    els.studentDialog.close();
    event.target.reset();
    return;
  }

  const student = {
    id: uid("stu"),
    name: $("#newStudentName").value.trim(),
    level: $("#newStudentLevel").value.trim(),
    practiceProgress: {},
    theoryPractice: normalizeTheoryPractice(),
    lessons: [],
  };

  state.students.push(student);
  state.studentOrder = [...new Set([...(state.studentOrder || state.students.map((item) => item.id)), student.id])];
  activeStudentId = student.id;
  activeShareStudentId = student.id;
  event.target.reset();
  els.studentDialog.close();
  render();
  saveStateInBackground({}, `${student.name} 레슨룸을 만들었습니다.`);
});

function attachPickedBlock(kind) {
  if (kind === "theory") {
    const id = els.lessonTheoryPicker.value;
    const tool = THEORY_TOOLS.find((item) => item.id === id);
    if (!tool) return;
    pendingTheoryToolIds.add(id);
    showToast(`${tool.label} 이론 링크를 이번 날짜에 붙였습니다.`);
    renderRooms();
    return;
  }
  const picker = els.lessonPracticePicker;
  const id = picker.value;
  if (!id) return;
  pendingBlockIds.add(id);
  const block = getBlock(id);
  showToast(`${block.title} 블럭을 이번 날짜에 붙였습니다.`);
  renderRooms();
}

$("#attachTheoryMaterial").addEventListener("click", () => attachPickedBlock("theory"));
$("#attachPracticeMaterial").addEventListener("click", () => attachPickedBlock("practice"));
els.lessonTheorySearch?.addEventListener("input", renderTheoryToolPicker);
els.lessonPracticeSearch?.addEventListener("input", () => renderKindPicker(els.lessonPracticePicker, "practice", els.lessonPracticeSearch.value));
els.drawLessonChord?.addEventListener("click", () => openChordBuilder({ attachToLesson: true, studentId: activeStudentId }));
els.drawLessonRhythm?.addEventListener("click", () => openRhythmBuilder({ attachToLesson: true }));

$("#saveLesson").addEventListener("click", async () => {
  const student = getActiveStudent();
  const date = els.lessonDate.value || today();
  const memo = els.lessonMemo.value.trim();
  const blockIds = [...pendingBlockIds];
  const theoryToolIds = [...pendingTheoryToolIds];

  if (!student) return;
  if (!blockIds.length && !theoryToolIds.length && !memo) {
    showToast("메모, 이론 링크, 실습 블럭 중 하나는 있어야 저장됩니다.");
    return;
  }

  upsertLesson(student, date, blockIds, memo, theoryToolIds);
  pendingBlockIds.clear();
  pendingTheoryToolIds.clear();
  els.lessonMemo.value = "";
  render();
  saveStateInBackground({}, `${formatDate(date)} 수업에 저장했습니다.`);
});

$("#copyShareLink").addEventListener("click", async () => {
  const student = getActiveStudent();
  await copyStudentShareLink(student);
});

els.openActiveShareLink?.addEventListener("click", () => {
  openStudentShareLink(getActiveStudent());
});

els.openUsefulSites?.addEventListener("click", openUsefulSitesDialog);
document.querySelectorAll("[data-open-useful-sites]").forEach((button) => {
  button.addEventListener("click", openUsefulSitesDialog);
});
els.closeUsefulSites?.addEventListener("click", () => els.usefulSitesDialog.close());
document.querySelectorAll("[data-open-theory-tools]").forEach((button) => {
  button.addEventListener("click", () => openTheoryToolsInNewTab(button.dataset.openTheoryTools));
});
document.querySelectorAll("[data-open-score-books]").forEach((button) => {
  button.addEventListener("click", () => openScoreBooksDialog(button.dataset.openScoreBooks));
});
els.closeScoreBooks?.addEventListener("click", () => els.scoreBooksDialog.close());
els.scoreBookSearch?.addEventListener("input", renderScoreBooksDialog);
els.scoreBookSort?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-score-book-sort]");
  if (!button) return;
  const field = button.dataset.scoreBookSort;
  if (scoreBookSort.field === field) scoreBookSort.direction = scoreBookSort.direction === "asc" ? "desc" : "asc";
  else scoreBookSort = { field, direction: "asc" };
  renderScoreBooksDialog();
});
els.manageScoreBooks?.addEventListener("click", () => {
  scoreBookManageMode = !scoreBookManageMode;
  els.manageScoreBooks.classList.toggle("active", scoreBookManageMode);
  renderScoreBooksDialog();
});
els.scoreBookTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-score-book-tab]");
  if (!button) return;
  scoreBookManageMode = false;
  els.manageScoreBooks?.classList.remove("active");
  activeScoreBookId = button.dataset.scoreBookTab;
  renderScoreBooksDialog();
});
els.scoreBookContent?.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-create-score-book]");
  if (!form) return;
  event.preventDefault();
  createScoreBook(new FormData(form).get("scoreBookName"));
});
els.scoreBookContent?.addEventListener("click", (event) => {
  const renameButton = event.target.closest("[data-rename-score-book]");
  if (renameButton) {
    renameScoreBook(renameButton.dataset.renameScoreBook);
    return;
  }
  const deleteButton = event.target.closest("[data-delete-score-book]");
  if (deleteButton) {
    deleteScoreBook(deleteButton.dataset.deleteScoreBook);
    return;
  }
  const page = event.target.closest("[data-score-book-page]");
  if (page) {
    openScoreBookPage(Number(page.dataset.scoreBookPage));
    return;
  }
  const openBlock = event.target.closest("[data-open-score-book-block]");
  if (openBlock) {
    openScoreBookBlock(openBlock.dataset.openScoreBookBlock);
    return;
  }
  const addButton = event.target.closest("[data-add-score-book-block]");
  if (!addButton) return;
  const block = getBlock(addButton.dataset.addScoreBookBlock);
  if (!block) return;
  pendingBlockIds.add(block.id);
  renderLessonPicker();
  renderScoreBooksDialog();
  showToast(`${block.title} 블럭을 이번 날짜에 붙였습니다.`);
});
els.scoreBookContent?.addEventListener("keydown", (event) => {
  const input = event.target.closest("[data-score-book-name]");
  if (input && event.key === "Enter") {
    event.preventDefault();
    renameScoreBook(input.dataset.scoreBookName);
  }
});
els.scoreBookContent?.addEventListener("dragstart", (event) => {
  const row = event.target.closest("[data-manage-score-book]");
  if (!row) return;
  draggedScoreBookId = row.dataset.manageScoreBook;
  row.classList.add("dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedScoreBookId);
});
els.scoreBookContent?.addEventListener("dragover", (event) => {
  const row = event.target.closest("[data-manage-score-book]");
  if (!row || !draggedScoreBookId) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  els.scoreBookContent.querySelectorAll(".drag-over").forEach((item) => item.classList.remove("drag-over"));
  row.classList.add("drag-over");
});
els.scoreBookContent?.addEventListener("drop", (event) => {
  const row = event.target.closest("[data-manage-score-book]");
  if (!row || !draggedScoreBookId) return;
  event.preventDefault();
  reorderScoreBooks(draggedScoreBookId, row.dataset.manageScoreBook);
  draggedScoreBookId = "";
});
els.scoreBookContent?.addEventListener("dragend", () => {
  draggedScoreBookId = "";
  els.scoreBookContent.querySelectorAll(".dragging, .drag-over").forEach((item) => item.classList.remove("dragging", "drag-over"));
});
let draggedTheoryToolId = "";
els.theoryToolMenu?.addEventListener("dragstart", (event) => {
  const item = event.target.closest("[data-draggable-theory-tool]");
  if (!item || publicShareMode) return;
  draggedTheoryToolId = item.dataset.draggableTheoryTool;
  item.classList.add("dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedTheoryToolId);
});
els.theoryToolMenu?.addEventListener("dragover", (event) => {
  const item = event.target.closest("[data-draggable-theory-tool]");
  if (!item || !draggedTheoryToolId) return;
  event.preventDefault();
  els.theoryToolMenu.querySelectorAll(".drag-over").forEach((node) => node.classList.remove("drag-over"));
  item.classList.add("drag-over");
});
els.theoryToolMenu?.addEventListener("drop", (event) => {
  const item = event.target.closest("[data-draggable-theory-tool]");
  if (!item || !draggedTheoryToolId) return;
  event.preventDefault();
  moveTheoryTool(draggedTheoryToolId, item.dataset.draggableTheoryTool);
});
els.theoryToolMenu?.addEventListener("dragend", () => {
  draggedTheoryToolId = "";
  els.theoryToolMenu.querySelectorAll(".dragging, .drag-over").forEach((node) => node.classList.remove("dragging", "drag-over"));
});
els.closeTheoryTools?.addEventListener("click", async () => {
  await persistTheoryPractice(theoryToolStudent());
  if (document.body.classList.contains("theory-standalone")) window.close();
  else els.theoryToolsDialog.close();
});
els.fillTheoryAnswers?.addEventListener("click", fillCurrentTheoryAnswers);
els.saveTheoryDiatonic?.addEventListener("click", () => persistTheoryPractice(theoryToolStudent()));

window.addEventListener("pagehide", () => {
  state.students.forEach((student) => {
    const baseline = theoryPracticeBaselines.get(student.id);
    if (!baseline) return;
    const current = normalizeTheoryPractice(student.theoryPractice);
    const theoryPatch = diffTheoryPractice(baseline, current);
    if (!theoryPatch.length) return;
    navigator.sendBeacon(
      `${SERVER_ROOM_ENDPOINT}?room=${encodeURIComponent(student.id)}`,
      new Blob([JSON.stringify({ theoryPatch })], { type: "application/json" }),
    );
  });
});
els.usefulSiteForm?.addEventListener("submit", addUsefulSite);
els.usefulSitesList?.addEventListener("click", (event) => {
  const moveButton = event.target.closest("[data-move-useful-site]");
  if (moveButton) {
    moveUsefulSite(moveButton.dataset.moveUsefulSite, moveButton.dataset.direction);
    return;
  }
  const button = event.target.closest("[data-delete-useful-site]");
  if (button) deleteUsefulSite(button.dataset.deleteUsefulSite);
});

els.copyLinkForm?.addEventListener("submit", saveCopyLink);
els.cancelCopyLinkEdit?.addEventListener("click", resetCopyLinkForm);
els.copyLinkSearch?.addEventListener("input", renderCopyDictionary);
els.copyLinkList?.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-copy-link]");
  if (editButton) {
    editCopyLink(editButton.dataset.editCopyLink);
    return;
  }
  const deleteButton = event.target.closest("[data-delete-copy-link]");
  if (deleteButton) deleteCopyLink(deleteButton.dataset.deleteCopyLink);
});
els.copyLinkList?.addEventListener("dragstart", (event) => {
  const item = event.target.closest("[data-copy-link-id]");
  if (!item) return;
  draggedCopyLinkId = item.dataset.copyLinkId;
  item.classList.add("dragging");
  event.dataTransfer.effectAllowed = "move";
});
els.copyLinkList?.addEventListener("dragover", (event) => {
  const item = event.target.closest("[data-copy-link-id]");
  if (!item || !draggedCopyLinkId) return;
  event.preventDefault();
  els.copyLinkList.querySelectorAll(".drag-over").forEach((node) => node.classList.remove("drag-over"));
  item.classList.add("drag-over");
});
els.copyLinkList?.addEventListener("drop", (event) => {
  const item = event.target.closest("[data-copy-link-id]");
  if (!item || !draggedCopyLinkId) return;
  event.preventDefault();
  moveCopyLink(draggedCopyLinkId, item.dataset.copyLinkId);
});
els.copyLinkList?.addEventListener("dragend", () => {
  draggedCopyLinkId = "";
  els.copyLinkList.querySelectorAll(".dragging, .drag-over").forEach((node) => node.classList.remove("dragging", "drag-over"));
});
els.blockCopyLinkOptions?.addEventListener("change", (event) => {
  const input = event.target.closest("[data-block-copy-link]");
  if (!input) return;
  if (input.checked) editingBlockCopyLinkIds = normalizeCopyLinkIds([...editingBlockCopyLinkIds, input.dataset.blockCopyLink]);
  else editingBlockCopyLinkIds = editingBlockCopyLinkIds.filter((id) => id !== input.dataset.blockCopyLink);
});

els.copyPreviewShareLink.addEventListener("click", async () => {
  const student = state.students.find((item) => item.id === activeShareStudentId);
  await copyStudentShareLink(student);
});

els.openPreviewShareLink.addEventListener("click", () => {
  const student = state.students.find((item) => item.id === activeShareStudentId);
  openStudentShareLink(student);
});

async function copyStudentShareLink(student) {
  if (!student) return;
  const url = studentShareUrl(student);
  try {
    await navigator.clipboard.writeText(url);
    showToast("공유 링크를 복사했습니다.");
  } catch {
    showToast(url);
  }
}

function studentShareUrl(student) {
  const origin = shareOrigin || location.origin;
  return `${origin}${location.pathname}?room=${student.id}`;
}

function openStudentShareLink(student) {
  if (!student) return;
  window.open(studentShareUrl(student), "_blank", "noopener,noreferrer");
}

let curriculumTreeResizeFrame = 0;
window.addEventListener("resize", () => {
  cancelAnimationFrame(curriculumTreeResizeFrame);
  curriculumTreeResizeFrame = requestAnimationFrame(drawCurriculumSkillTree);
});

window.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const tree = document.querySelector(".curriculum-skill-tree.is-fullscreen");
  if (!tree) return;
  tree.classList.remove("is-fullscreen");
  document.body.classList.remove("skill-tree-fullscreen-open");
  const button = tree.querySelector("[data-toggle-skill-tree-fullscreen]");
  if (button) {
    button.querySelector("span").textContent = "⛶";
    button.querySelector("b").textContent = "크게 보기";
    button.setAttribute("aria-label", "진도 트리 크게 보기");
  }
  requestAnimationFrame(drawCurriculumSkillTree);
});

async function init() {
  await loadServerInfo();
  const query = new URLSearchParams(location.search);
  const roomFromUrl = query.get("room");
  const theoryStudentFromUrl = query.get("theory");
  const theoryToolFromUrl = query.get("theoryTool") || "";
  if (theoryStudentFromUrl) document.body.classList.add("theory-standalone");

  if (roomFromUrl) {
    publicShareMode = true;
    document.body.classList.add("public-share");
    showAppShell();
    try {
      state = await loadPublicRoomState(roomFromUrl);
      activeStudentId = roomFromUrl;
      activeShareStudentId = roomFromUrl;
      switchView("share");
      if (theoryStudentFromUrl) openTheoryToolsDialog("share", theoryToolFromUrl);
    } catch (error) {
      console.error(error);
      switchView("share");
      els.shareStudentName.textContent = "공유 레슨룸";
      els.shareContent.innerHTML = `<div class="empty">공유 링크를 찾을 수 없습니다.</div>`;
    }
    return;
  }

  publicShareMode = false;
  document.body.classList.remove("public-share");

  if (!hasAdminToken()) {
    showAdminLogin();
    return;
  }

  showAppShell();
  state = await loadPersistentState();
  activeStudentId = state.students[0]?.id || "";
  if (theoryStudentFromUrl && state.students.some((student) => student.id === theoryStudentFromUrl)) activeStudentId = theoryStudentFromUrl;
  activeShareStudentId = activeStudentId;
  render();
  if (theoryStudentFromUrl) openTheoryToolsDialog("room", theoryToolFromUrl);
  if (migratedPracticeDuplicateCount || migratedDuplicateScoreCount) {
    saveStateInBackground(
      { mode: "overwrite" },
      `중복 실습곡 ${migratedPracticeDuplicateCount}개와 중복 악보 ${migratedDuplicateScoreCount}개를 정리했습니다.`,
    );
  }
}

init().catch((error) => {
  console.error(error);
  if (new URLSearchParams(location.search).get("room")) {
    publicShareMode = true;
    document.body.classList.add("public-share");
    showAppShell();
    switchView("share");
    els.shareStudentName.textContent = "공유 레슨룸";
    els.shareContent.innerHTML = `<div class="empty">공유 링크를 여는 중 문제가 생겼습니다.</div>`;
    return;
  }
  if (String(error.message || "").includes("Unauthorized")) {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    showAdminLogin("다시 로그인해주세요.");
    return;
  }
  showAdminLogin("앱을 여는 중 문제가 생겼습니다.");
});
