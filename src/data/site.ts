// Single source for profile facts. Every claim here is checked against the
// transcript, certificates or a public repository; keep it that way.

export const profile = {
  name: 'Rayed Riasat Rabbi',
  role: 'Computer Science undergraduate, North South University',
  location: 'Dhaka, Bangladesh',
  email: 'rayed.rabbi@northsouth.edu',
  github: 'https://github.com/rayedriasat',
  linkedin: 'https://www.linkedin.com/in/rayed-riasat-rabbi/',
  site: 'https://rayedriasat.github.io',
  icpc: 'https://icpc.global/ICPCID/26M4UKZQFUHS',
  description:
    'Rayed Riasat Rabbi is a Computer Science undergraduate at North South University working across machine learning research, multimodal AI, model efficiency and practical software engineering.',
};

// Google Analytics 4 measurement ID ("G-XXXXXXXXXX", from GA4 Admin → Data streams).
// Empty string = no analytics script on the site at all.
export const analytics = { ga4: 'G-CKT27BFGXB' };

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Research', href: '/#research' },
  { label: 'Engineering', href: '/#engineering' },
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export type Glyph = 'reliability' | 'representation' | 'efficiency' | 'attention' | 'reproducibility';

// Research is described at the level of the question and my role only. Project
// names, titles, venues, method details, exact results and repositories of
// unpublished work stay private until review or publication ends.
export type Status = 'Under review' | 'In preparation' | 'Ongoing' | 'Prototype' | 'Completed';

export const research: {
  title: string;
  question: string;
  role: string;
  context: string;
  period: string;
  status: Status;
  statusNote: string;
  glyph: Glyph;
  body: string;
  methods: string[];
  link?: { label: string; href: string };
}[] = [
  {
    title: 'Hallucination mitigation in vision-language models',
    question: 'Do training-free fixes make a model more visually grounded, or do they mostly make it say less?',
    role: 'Lead author',
    context: 'North South University, with faculty co-authors',
    period: '2026',
    status: 'Under review',
    statusNote: 'Lead-author manuscript under double-blind review at a major ML conference',
    glyph: 'reliability',
    body: 'Several published methods lower hallucination scores, but a model can also score better by naming fewer objects. I designed an evaluation protocol with controls that separate those two effects, built the experiment and analysis tooling, and ran the study across multiple open models and standard hallucination benchmarks, with uncertainty estimates on every comparison.',
    methods: ['Experimental design', 'Controlled baselines', 'Calibration analysis', 'Bootstrap uncertainty', 'PyTorch'],
  },
  {
    title: 'Silence and padding in speech-recognition transformers',
    question: 'What does the silent padding in a speech model’s fixed input window actually do, and can most of that computation be skipped?',
    role: 'Researcher',
    context: 'Collaborative research',
    period: '2026 to present',
    status: 'In preparation',
    statusNote: 'Manuscript in preparation',
    glyph: 'efficiency',
    body: 'Whisper-family models always encode a fixed 30-second window, so a short utterance is mostly padding. I am studying what that silence does inside the network and developing a training-free inference method that removes most of the redundant encoder computation while keeping recognition accuracy close to the standard model. The evaluation spans several model sizes and tens of thousands of utterances from public speech benchmarks.',
    methods: ['Model instrumentation', 'Causal interventions', 'Efficient inference', 'Large-scale ASR evaluation', 'Hugging Face Transformers'],
  },
  {
    title: 'Training-free concept erasure in vision-language models',
    question: 'When a weight edit claims to remove a concept from a model, is the concept really gone?',
    role: 'Researcher',
    context: 'CSE498R supervised research with Dr. Shafin Rahman',
    period: '2026 to present',
    status: 'Ongoing',
    statusNote: 'Supervised research in progress',
    glyph: 'representation',
    body: 'I reproduced a published editing method end to end on a single rented GPU, audited exactly which weights the edit changes, and collected large-scale activation statistics from inside the model. That groundwork now informs a closed-form edit designed to remove a target concept while preserving the capabilities we can measure.',
    methods: ['Independent reproduction', 'Weight-level auditing', 'Activation statistics', 'Linear algebra', 'Cloud GPU workflows'],
  },
  {
    title: 'Attention-guided self-correction for diffusion language models',
    question: 'Can a model’s own attention tell it which parts of its code to fix together?',
    role: 'Researcher',
    context: 'CSE499A/B senior design (capstone)',
    period: '2026 to present',
    status: 'Prototype',
    statusNote: 'Research prototype with pilot results',
    glyph: 'attention',
    body: 'Masked diffusion language models can revise tokens they have already written. I instrumented an 8-billion-parameter model to read its attention during generation, then combined those signals with code syntax to decide which tokens should be reconsidered together. Pilot experiments on standard code-generation benchmarks guide the next stage.',
    methods: ['Attention instrumentation', 'PyTorch internals', 'Code-generation benchmarks', 'Multi-GPU experiments'],
  },
  {
    title: 'Compressing a multilingual speech translator',
    question: 'How small can Meta’s 1.8B-parameter SeamlessM4T v2 get while still translating usefully?',
    role: 'Team member, with an individual approach',
    context: 'CSE465 team project, supervised by Dr. Nabeel Mohammed',
    period: '2026',
    status: 'Completed',
    statusNote: 'Public code and report',
    glyph: 'reproducibility',
    body: 'Our team pruned and recovered the model in eight measured phases, reaching 39.7% fewer parameters and 1.84× faster inference with 72.6% of baseline ChrF, then deployed it on a 4 GB laptop GPU. My individual study pruned the speech encoder and showed why one recovery objective failed where another worked.',
    methods: ['Structured pruning', 'Distillation', 'LoRA / DoRA', 'BLEU, ChrF, RTF'],
    link: { label: 'Read the case study', href: '/projects/pruning-seamlessm4t' },
  },
];

export const news: { when: string; text: string; href?: string }[] = [
  { when: '2026', text: 'Lead-author manuscript on evaluating hallucination fixes in vision-language models is under double-blind review.' },
  { when: '2026', text: 'Qualified for the ICPC Asia Dhaka Regional 2026, my second regional in a row.', href: 'https://icpc.global/ICPCID/26M4UKZQFUHS' },
  { when: '2026', text: 'Completed the AI and Society short course led by Prof. Mor Naaman of Cornell Tech.', href: 'https://tech.cornell.edu/people/mor-naaman/' },
  { when: '2025', text: 'Won Best Session Performer at the IEB Annual Paper Meet (APMEE 2025) for the ScholarMate paper.', href: '/projects/scholarmate' },
  { when: '2025', text: 'Competed in the ICPC Asia Dhaka Regional with team NSU_TLE.' },
];

export const demos: {
  title: string;
  what: string;
  role: string;
  url: string;
  repo: string;
  image: 'lumina' | 'lpx' | 'rds2' | 'pytorch' | 'nsudc';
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
    what: 'Sudoku solver that runs Python in the browser and replays how each search strategy reasons.',
    role: 'Team of four, CSE440',
    url: 'https://rayedriasat.github.io/logic-puzzle-x/',
    repo: 'https://github.com/rayedriasat/logic-puzzle-x',
    image: 'lpx',
    alt: 'LogicPuzzleX showing a Sudoku grid next to solver controls and statistics.',
  },
  {
    title: 'RDS2 Simulator',
    what: 'Searchable NSU course offerings with seat counts, starred courses, a change tracker and routine generation.',
    role: 'Primary developer',
    url: 'https://rayedriasat.github.io/rds2simulator/',
    repo: 'https://github.com/rayedriasat/rds2simulator',
    image: 'rds2',
    alt: 'A dark table of NSU course sections with faculty, time, room, seats and status, above filter menus.',
  },
  {
    title: 'PyTorch course reader',
    what: 'A reading layer for Daniel Bourke’s PyTorch course: progress tracking, highlights, drawing annotations and import or export. Course content by Daniel Bourke.',
    role: 'Reader features only',
    url: 'https://rayedriasat.github.io/pytorch-zerotomastery/',
    repo: 'https://github.com/rayedriasat/pytorch-zerotomastery',
    image: 'pytorch',
    alt: 'The PyTorch course homepage with a progress counter in the header and checkboxes beside each chapter.',
  },
  {
    title: 'NSU Debate Club recruitment',
    what: 'Recruitment site for the NSU Debate Club. I connected its registration form to Google Forms and restyled the landing page.',
    role: 'Contributor',
    url: 'https://rayedriasat.github.io/NSUDC-recruitment-2025-website/',
    repo: 'https://github.com/rayedriasat/NSUDC-recruitment-2025-website',
    image: 'nsudc',
    alt: 'NSU Debate Club recruitment page explaining three steps: register online, visit the booth, cast your vote.',
  },
];

export const strengths: {
  title: string;
  body: string;
  evidence: { label: string; href: string }[];
}[] = [
  {
    title: 'Full-stack application engineering',
    body: 'Cross-platform clients, typed APIs and relational data models, built as complete products rather than demos.',
    evidence: [
      { label: 'ScholarMate', href: '/projects/scholarmate' },
      { label: 'KajBuzz', href: '/#kajbuzz' },
      { label: 'BloodConnect', href: 'https://github.com/rayedriasat/bconnect' },
    ],
  },
  {
    title: 'AI integration and retrieval',
    body: 'Chunking, embedding and retrieval pipelines that return their sources, behind a provider layer so the model can change without the product changing.',
    evidence: [
      { label: 'ScholarMate RAG', href: '/projects/scholarmate' },
      { label: 'KajBuzz assistant', href: '/#kajbuzz' },
    ],
  },
  {
    title: 'Evaluation and experimental tooling',
    body: 'Benchmarks with stated conditions, paired comparisons and negative results kept in the record.',
    evidence: [
      { label: 'LogicPuzzleX E1–E5', href: '/projects/logic-puzzle-x' },
      { label: 'SeamlessM4T evaluation', href: '/projects/pruning-seamlessm4t' },
    ],
  },
  {
    title: 'Offline-first architecture',
    body: 'Local databases as the working copy, queued sync, service-worker shells and user-owned storage.',
    evidence: [
      { label: 'Lumina', href: '/projects/lumina' },
      { label: 'ScholarMate sync', href: '/projects/scholarmate' },
    ],
  },
  {
    title: 'Model compression and deployment',
    body: 'Taking a pruned model all the way to a streaming application on a 4 GB laptop GPU.',
    evidence: [{ label: 'Pruning SeamlessM4T', href: '/projects/pruning-seamlessm4t' }],
  },
  {
    title: 'Automation and systems integration',
    body: 'Small tools that remove repeated work: LMS and calendar integrations, scrapers, bots and device control.',
    evidence: [
      { label: 'Android TV remote', href: '/#android-tv-makeover' },
      { label: 'MPV automation', href: 'https://github.com/rayedriasat/Rays_mpv_conf' },
      { label: 'Course tools', href: '/#demos' },
    ],
  },
];

export const moreProjects: {
  title: string;
  what: string;
  role: string;
  stack: string;
  repo: string;
  demo?: string;
}[] = [
  {
    title: 'Syncora (StudyManager)',
    what: 'Student task manager combining manual tasks, Canvas LMS and Google Calendar.',
    role: 'Team of four, CSE323. I built the Canvas setup and data retrieval, and the progress report screen with a 90-day heatmap and PDF export.',
    stack: 'React Native, Expo, TypeScript, Supabase',
    repo: 'https://github.com/rayedriasat/StudyManager',
  },
  {
    title: 'BloodConnect',
    what: 'Blood-donation platform that scores donors against requests by blood type, availability, urgency and distance, with appointments and messaging.',
    role: 'Developer',
    stack: 'PHP, MySQL, Tailwind CSS, Leaflet',
    repo: 'https://github.com/rayedriasat/bconnect',
  },
  {
    title: 'RDS2 Telegram bot',
    what: 'Telegram bot that answers course, faculty, section and schedule queries from scraped course data.',
    role: 'Individual',
    stack: 'Python, Telegram Bot API',
    repo: 'https://github.com/rayedriasat/rds2tg',
  },
  {
    title: 'VJudge Transfer',
    what: 'Selenium script that saves a user’s contest solutions locally, with caching and resumable runs.',
    role: 'Individual',
    stack: 'Python, Selenium',
    repo: 'https://github.com/rayedriasat/vjudge-transfer',
  },
  {
    title: 'MPV configuration and automation',
    what: 'Lua scripts for resume, playlist memory and one-key subtitle search that verifies title, season and episode before downloading.',
    role: 'Individual',
    stack: 'Lua, PowerShell',
    repo: 'https://github.com/rayedriasat/Rays_mpv_conf',
  },
  {
    title: 'Cloth Store Manager',
    what: 'Desktop inventory and order manager.',
    role: 'Team coursework, CSE215L. I added the stock-availability toggle and fixed an order-panel bug.',
    stack: 'Java Swing',
    repo: 'https://github.com/rayedriasat/clothStore-Manager',
  },
];

export const education = {
  school: 'North South University',
  degree: 'B.Sc. in Computer Science and Engineering',
  period: '2023 to present',
  cgpa: '3.83 / 4.00',
  cgpaNote: 'Official transcript, 121.5 credits counted. Degree in progress.',
  standing: 'Currently within NSU’s published Summa Cum Laude CGPA range (3.80 to 4.00). The honour is awarded only on graduation.',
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

export const recognition: { title: string; detail: string; year: string; href?: string }[] = [
  {
    title: '100% merit-based scholarship',
    detail: 'North South University',
    year: 'Ongoing',
  },
  {
    title: 'Best Session Performer',
    detail:
      '6th Annual Paper Meet (APMEE 2025), Electrical Engineering Division, Institution of Engineers, Bangladesh, for the ScholarMate paper',
    year: '2025',
  },
  {
    title: 'ICPC Asia Dhaka Regionalist',
    detail: 'Competed in the 2025 Dhaka Regional with team NSU_TLE; qualified for the 2026 Dhaka Regional',
    year: '2025, 2026',
    href: 'https://icpc.global/ICPCID/26M4UKZQFUHS',
  },
];

export const skills: { group: string; items: string[]; note?: string }[] = [
  { group: 'Programming', items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'Dart', 'PHP', 'Lua'] },
  {
    group: 'AI and ML',
    items: [
      'PyTorch',
      'Hugging Face Transformers',
      'scikit-learn',
      'RAG',
      'NLP',
      'computer vision',
      'model evaluation',
      'structured pruning',
      'knowledge distillation',
      'LoRA / DoRA',
    ],
  },
  {
    group: 'Web and applications',
    items: ['Flutter', 'React', 'React Native', 'FastAPI', 'Django', 'Tailwind CSS', 'Tauri', 'REST APIs', 'WebSockets'],
  },
  {
    group: 'Data',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Supabase', 'ChromaDB', 'Pinecone', 'vector search'],
  },
  {
    group: 'Infrastructure and tools',
    items: ['Git', 'GitHub Actions', 'Linux', 'Cloudflare', 'VPS', 'Kaggle', 'RunPod', 'Vast.ai', 'uv', 'rclone', 'Jupyter', 'LaTeX'],
  },
];
