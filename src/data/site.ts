// Single source for profile facts. Every claim here is checked against the
// transcript, certificates, the knowledge base or a public repository; keep it that way.

export const profile = {
  name: 'Rayed Riasat Rabbi',
  role: 'Computer Science and Engineering, North South University',
  location: 'Dhaka, Bangladesh',
  email: 'rayed.rabbi@northsouth.edu',
  github: 'https://github.com/rayedriasat',
  linkedin: 'https://www.linkedin.com/in/rayed-riasat-rabbi/',
  icpc: 'https://icpc.global/ICPCID/26M4UKZQFUHS',
  cv: '/files/Rayed_Riasat_Rabbi_CV.pdf',
  description:
    'Rayed Riasat Rabbi is a Computer Science and Engineering undergraduate at North South University researching the reliability of vision-language models, speech-transformer efficiency and model compression.',
};

// Google Analytics 4 measurement ID ("G-XXXXXXXXXX", from GA4 Admin → Data streams).
// Empty string = no analytics script on the site at all.
export const analytics = { ga4: 'G-CKT27BFGXB' };

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Research', href: '/research/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Contact', href: '/#contact' },
];

export const interests = [
  'Multimodal reliability and evaluation',
  'Interpretability and model editing',
  'Efficient inference and compression',
  'Speech and language models',
];

export type Glyph = 'reliability' | 'representation' | 'efficiency' | 'attention' | 'reproducibility';
export type Status = 'Under review' | 'In preparation' | 'Active research' | 'Research prototype' | 'Completed' | 'Presented';

export const research: {
  id: string;
  name: string;
  title: string;
  question: string;
  role: string;
  context: string;
  period: string;
  status: Status;
  glyph: Glyph;
  body: string;
  metrics: { value: string; label: string }[];
  methods: string[];
  link?: { label: string; href: string };
}[] = [
  {
    id: 'scar',
    name: 'SCAR',
    title: 'Placebo-controlled evaluation of hallucination mitigation in vision-language models',
    question: 'Do training-free hallucination fixes make a model more visually grounded, or do they mostly make it say less?',
    role: 'Lead author',
    context: 'North South University, with faculty co-authors. Submitted to ICLR 2027.',
    period: '2026',
    status: 'Under review',
    glyph: 'reliability',
    body: 'A model can lower its CHAIR score simply by naming fewer objects. SCAR builds a placebo frontier from content-free interventions on the unedited model (generation length, beam width, temperature, object-token logit bias, random rank-k weight folding) and scores each published method at matched coverage. I designed the protocol, built the evaluation and analysis tooling, and audited methods from several training-free families on LLaVA-1.5-7B and MiniGPT-4.',
    metrics: [
      { value: '2 LVLMs', label: 'LLaVA-1.5-7B and MiniGPT-4' },
      { value: 'COCO, AMBER', label: 'scored with CHAIR variants and POPE' },
      { value: 'Matched coverage', label: 'every method compared against the placebo frontier, with bootstrap intervals' },
    ],
    methods: ['Experimental design', 'Placebo controls', 'Calibration and AUROC analysis', 'Bootstrap uncertainty', 'PyTorch'],
  },
  {
    id: 'silentkv',
    name: 'SilentKV',
    title: 'Attention sinks and silence in Whisper-family speech transformers',
    question: 'What does the silent padding in a speech model’s fixed 30-second window do, and can that computation be skipped without retraining?',
    role: 'Researcher',
    context: 'Collaborative research',
    period: '2026 to present',
    status: 'In preparation',
    glyph: 'efficiency',
    body: 'Whisper encodes a fixed 30-second window, so a short utterance is mostly padding. I instrumented encoder and decoder internals to separate attention sinks from high-norm silence frames, then built SilentKV: a training-free method that reuses precomputed silence key/value states instead of re-encoding the padded window. It runs at about 0.23× encoder FLOPs and stays within about 0.5 WER points of the padded baseline.',
    metrics: [
      { value: '~0.23×', label: 'encoder FLOPs of the padded baseline' },
      { value: '±0.5 WER', label: 'of baseline across 34,000+ utterances' },
      { value: '76,755', label: 'utterances per model in the cross-corpus evaluation, seven Whisper checkpoints' },
    ],
    methods: ['Model instrumentation', 'Causal interventions', 'Efficient inference', 'Large-scale ASR evaluation', 'Hugging Face Transformers'],
  },
  {
    id: 'scalpel',
    name: 'SCALPEL',
    title: 'Covariance-aware concept erasure for vision-language models',
    question: 'When a weight edit claims to remove a concept from a model, is the concept really gone?',
    role: 'Researcher',
    context: 'CSE498R supervised research with Dr. Shafin Rahman',
    period: '2026 to present',
    status: 'Active research',
    glyph: 'representation',
    body: 'I reproduced the Nullu editing method end to end on a single rented GPU, verified at the checkpoint level that only the targeted down-projection weights change, and measured token-level activation covariance inside LLaVA-1.5-7B. SCALPEL replaces naive orthogonal projection with a whitened oblique eraser: closed-form, foldable into the weights, and designed to remove a target concept with minimal collateral change to the rest of the representation.',
    metrics: [
      { value: '759,993', label: 'tokens of activation covariance, layers 16–31' },
      { value: 'Full reproduction', label: 'of Nullu, with a weight-level audit of the edit' },
    ],
    methods: ['Independent reproduction', 'Weight-level auditing', 'Activation covariance', 'Linear algebra', 'Cloud GPU workflows'],
  },
  {
    id: 'cocore',
    name: 'CoCoRe',
    title: 'Attention- and syntax-guided self-correction for diffusion language models',
    question: 'Can a model’s own attention tell it which tokens of its code to revise together?',
    role: 'Researcher',
    context: 'CSE499A/B senior design (capstone)',
    period: '2026 to present',
    status: 'Research prototype',
    glyph: 'attention',
    body: 'Masked diffusion language models can revise tokens they have already written. LLaDA-8B does not expose attention weights, so I recaptured queries and keys through PyTorch SDPA at about 0.4% latency overhead, then combined attention coupling with code syntax to group tokens that should be reconsidered together. Pilot probes show attention finds identifier bindings and syntax finds bracket pairs.',
    metrics: [
      { value: '~0.4%', label: 'latency overhead for Q/K recapture' },
      { value: 'AUC 0.981', label: 'attention coupling on identifier bindings (pilot)' },
      { value: 'AUC 0.999', label: 'structural cue on bracket pairs (pilot)' },
    ],
    methods: ['Attention instrumentation', 'PyTorch internals', 'MBPP and HumanEval', 'Multi-GPU experiments'],
  },
  {
    id: 'seamless',
    name: 'SeamlessM4T pruning',
    title: 'Compressing a 1.8B-parameter multilingual speech translator',
    question: 'How small can Meta’s SeamlessM4T v2 get while still translating speech to speech on a laptop GPU?',
    role: 'Contributor (individual study and team pipeline)',
    context: 'CSE465, supervised by Dr. Nabeel Mohammed',
    period: '2026',
    status: 'Completed',
    glyph: 'reproducibility',
    body: 'Individual study: I pruned the Conformer speech encoder from 24 to 14 layers (13.4% of the full model) and showed why MSE hidden-state distillation failed against the frozen text-to-unit module while S2TT cross-entropy recovered quality. Team pipeline: eight measured phases reached 39.7% fewer parameters (1.805B → 1.088B) and 1.84× faster inference, retaining 72.6% of baseline ChrF on a 4 GB RTX 3050 laptop GPU.',
    metrics: [
      { value: '−39.7%', label: 'parameters, 1.805B → 1.088B (team)' },
      { value: '1.84×', label: 'faster inference, 72.6% of baseline ChrF retained (team)' },
      { value: '24 → 14', label: 'encoder layers in my individual study' },
    ],
    methods: ['Structured pruning', 'Distillation', 'LoRA / DoRA', 'BLEU, ChrF, RTF'],
    link: { label: 'Read the case study', href: '/projects/pruning-seamlessm4t/' },
  },
];

// `me` is the spelling of the owner's name inside `authors`; it is set in bold.
export const papers: { year: string; status: Status; authors: string; me?: string; title: string; venue: string; href?: string }[] = [
  {
    year: '2026',
    status: 'Under review',
    authors: 'Rayed Riasat Rabbi et al.',
    me: 'Rayed Riasat Rabbi',
    title: 'Erasure or Silence? A Placebo-Controlled Evaluation of Training-Free Hallucination Mitigation in Vision-Language Models',
    venue: 'Submitted to ICLR 2027.',
  },
  {
    year: '2026',
    status: 'In preparation',
    authors: 'With collaborators.',
    title: 'Whisper Needs Silence, Not Padding: Attention Sinks in Speech Transformers and Training-Free Padding Removal',
    venue: 'Manuscript in preparation.',
  },
  {
    year: '2025',
    status: 'Presented',
    authors: 'R. R. Rabbi, J. K. Tanzim, B. Basak, M. U. Ahmed.',
    me: 'R. R. Rabbi',
    title: 'ScholarMate: An Offline-First Cross-Platform AI Research Workspace with Real-Time Collaboration',
    venue: '6th Annual Paper Meet (APMEE 2025), Institution of Engineers, Bangladesh. Best Session Performer.',
    href: '/projects/scholarmate/',
  },
];

export const news: { when: string; text: string; href?: string }[] = [
  { when: 'Oct 2026', text: 'Completed the AI and Society short course led by Prof. Mor Naaman (Cornell Tech).', href: 'https://tech.cornell.edu/people/mor-naaman/' },
  { when: 'Sep 2026', text: 'Submitted SCAR, my lead-author paper on evaluating hallucination fixes in vision-language models, to ICLR 2027.', href: '/research/#scar' },
  { when: '2026', text: 'Qualified for the ICPC Asia Dhaka Regional 2026, a second consecutive regional.', href: profile.icpc },
  { when: 'Dec 2025', text: 'Won Best Session Performer at the IEB Annual Paper Meet (APMEE 2025) for the ScholarMate paper.', href: '/projects/scholarmate/' },
  { when: '2025', text: 'Competed in the ICPC Asia Dhaka Regional with team NSU_TLE.' },
];

export const demos: {
  title: string;
  what: string;
  role: string;
  url: string;
  repo: string;
  image: 'lumina' | 'lpx' | 'rds2' | 'rdsvanced';
  alt: string;
}[] = [
  {
    title: 'Lumina',
    what: 'Offline course player for local video folders, with notes, bookmarks, searchable subtitles and progress tracking.',
    role: 'Individual project',
    url: 'https://rayedriasat.github.io/lumina/',
    repo: 'https://github.com/rayedriasat/lumina',
    image: 'lumina',
    alt: 'Lumina playing a lesson video, with the course outline in a sidebar.',
  },
  {
    title: 'LogicPuzzleX',
    what: 'Sudoku solver that runs Python in the browser through WebAssembly and replays how each search strategy reasons.',
    role: 'Team of four, CSE440',
    url: 'https://rayedriasat.github.io/logic-puzzle-x/',
    repo: 'https://github.com/rayedriasat/logic-puzzle-x',
    image: 'lpx',
    alt: 'LogicPuzzleX showing a Sudoku grid next to solver controls and statistics.',
  },
  {
    title: 'RDS2 Course Monitor',
    what: 'Searchable NSU course offerings with seat counts, starred courses, a change tracker and routine generation.',
    role: 'Primary developer',
    url: 'https://rayedriasat.github.io/rds2simulator/',
    repo: 'https://github.com/rayedriasat/rds2simulator',
    image: 'rds2',
    alt: 'A dark table of NSU course sections with faculty, time, room, seats and status, above filter menus.',
  },
  {
    title: 'RDS2vanced',
    what: 'Weekly timetable builder with course search, automatic clash detection, autosave and image or PDF export.',
    role: 'Individual project',
    url: 'https://rayedriasat.github.io/rdsVanced/',
    repo: 'https://github.com/rayedriasat/rdsVanced',
    image: 'rdsvanced',
    alt: 'RDS2vanced with a list of course sections on the left and a weekly routine grid with two courses placed on it.',
  },
];

// Secondary work for the /projects/ archive table.
export const archive: {
  title: string;
  what: string;
  role: string;
  stack: string;
  repo?: string;
  credit?: string;
}[] = [
  {
    title: 'Syncora (StudyManager)',
    what: 'Android task manager that merges manual tasks, Canvas LMS and Google Calendar.',
    role: 'Team of four, CSE323. Built the Canvas setup and data retrieval, and the progress report with a 90-day heatmap and PDF export.',
    stack: 'React Native, Expo, TypeScript, Supabase',
    repo: 'https://github.com/rayedriasat/StudyManager',
  },
  {
    title: 'MPV smart playback',
    what: 'Lua scripts for resume, playlist memory and one-key subtitle search that checks title, season and episode before downloading.',
    role: 'Individual',
    stack: 'Lua, PowerShell',
    repo: 'https://github.com/rayedriasat/Rays_mpv_conf',
  },
  {
    title: 'BUDDY-331',
    what: 'Care-companion robot on an STM32 Blue Pill: OLED expressions, clap-direction detection, sonar sweep and pulse-oximeter readings. A prototype, not a medical device.',
    role: 'Team, CSE331L. Firmware on STM32 HAL with timers, PWM, I2C and input capture.',
    stack: 'C, STM32 HAL, Keil µVision',
  },
  {
    title: 'BloodConnect',
    what: 'Blood-donation platform that ranks donors against requests by blood group, availability, urgency and distance.',
    role: 'Developer',
    stack: 'PHP, MySQL, Tailwind CSS, Leaflet',
    repo: 'https://github.com/rayedriasat/bconnect',
  },
  {
    title: 'Android TV Makeover',
    what: 'Wi-Fi phone remote with PIN pairing, plus live news and weather cards fed to the launcher through a read-only content provider.',
    role: 'Added the remote, the cards and a device-specific cleanup record.',
    credit: 'CleanYourTV by Gathin23 (debloat procedure, ADB tools, launcher).',
    stack: 'Java, Android SDK, ADB',
    repo: 'https://github.com/rayedriasat/android-tv-makeover',
  },
  {
    title: 'RDS2 Telegram bot',
    what: 'Answers course, faculty, section and schedule queries from scraped NSU course data.',
    role: 'Individual',
    stack: 'Python, Telegram Bot API',
    repo: 'https://github.com/rayedriasat/rds2tg',
  },
];

export const education = {
  school: 'North South University',
  degree: 'B.Sc. in Computer Science and Engineering',
  period: '2023 to present',
  cgpa: '3.83 / 4.00',
  standing: 'Summa Cum Laude standing',
  scholarship: '100% merit-based scholarship',
  coursework: [
    'Machine Learning',
    'Data Structures and Algorithms',
    'Theory of Computation',
    'Discrete Mathematics',
    'Probability and Statistics',
    'Database Management Systems',
    'Software Engineering',
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C', 'C++', 'Java', 'TypeScript', 'Dart', 'PHP', 'Lua'] },
  {
    group: 'ML and research',
    items: ['PyTorch', 'Hugging Face Transformers', 'scikit-learn', 'model evaluation', 'structured pruning', 'knowledge distillation', 'LoRA / DoRA', 'RAG'],
  },
  { group: 'Systems', items: ['FastAPI', 'Django', 'Flutter', 'React Native', 'Tauri', 'WebSockets', 'PostgreSQL', 'SQLite', 'Supabase'] },
  { group: 'Infrastructure', items: ['Git', 'GitHub Actions', 'Linux', 'Kaggle', 'RunPod', 'Vast.ai', 'uv', 'LaTeX'] },
];
