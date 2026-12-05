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

export type Glyph = 'reliability' | 'representation' | 'efficiency' | 'attention' | 'reproducibility' | 'lexicon';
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
    context: 'Research with Dr. Shafin Rahman, North South University, with faculty co-authors. It grew out of SCALPEL and was finished first. Submitted to ICLR 2027.',
    period: '2026',
    status: 'Under review',
    glyph: 'reliability',
    body: 'A model can lower its CHAIR score simply by naming fewer objects. SCAR builds a placebo frontier from content-free interventions on the unedited model (generation length, beam width, temperature, object-word logit bias, random rank-k weight folding), takes the exact pooled-count mixture frontier, and scores every method at matched coverage. I designed the protocol, built the evaluation pipeline across two GPUs, and audited seven training-free methods on four LVLMs. None of 25 published configurations clears the frontier, while the same test does detect real gains from evidence-informed methods such as MARINE.',
    metrics: [
      { value: '4 LVLMs', label: 'LLaVA-1.5-7B, MiniGPT-4, Qwen3-VL-8B and Gemma-4-E4B' },
      { value: '7 methods', label: 'VCD, PAI, ProjectAway, Nullu, OPERA, DeCo and MARINE, on COCO, AMBER and POPE' },
      { value: '0 of 25', label: 'published configurations above the placebo frontier at matched coverage' },
    ],
    methods: ['Experimental design', 'Placebo controls', 'Exact mixture frontier (linear programming)', 'Bootstrap uncertainty', 'Multi-GPU cloud pipelines', 'PyTorch'],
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
    body: 'Whisper pads every input to 30 seconds and fails without the padding. I instrumented its encoder and decoder and found that its massive activations and attention sinks sit on a few position-anchored silence frames, controlled by a single direction estimated on silence. SilentKV caches the keys, values and output states of one silence input, so each utterance is encoded with only 0.2 s of its own padding. Without training it stays within −0.44 to +0.42 WER points of padded inference on fifteen test sets for seven Whisper models, at about 0.23× encoder FLOPs.',
    metrics: [
      { value: '~0.23×', label: 'encoder FLOPs of the padded baseline' },
      { value: '±0.44 WER', label: 'of padded inference, English average of 15 test sets (34,089 utterances per model)' },
      { value: '2.7–3.5×', label: 'faster encoder on a T4 for medium and larger models' },
    ],
    methods: ['Model instrumentation', 'Causal interventions', 'Efficient inference', 'Large-scale ASR evaluation', 'Hugging Face Transformers'],
  },
  {
    id: 'scalpel',
    name: 'SCALPEL',
    title: 'Covariance-aware concept erasure for vision-language models',
    question: 'When a weight edit claims to remove a concept from a model, is the concept really gone?',
    role: 'Researcher',
    context: 'Research with Dr. Shafin Rahman, North South University. The parent project of SCAR. Held-out results on one GPU.',
    period: '2026 to present',
    status: 'Active research',
    glyph: 'representation',
    body: 'SCALPEL was the original plan. Testing a new eraser fairly first needed a fair test, and that test became SCAR, which we finished and submitted first; the work is now back on the method. I reproduced the Nullu editing method end to end, verified at the checkpoint level that only the targeted down-projection weights change, and measured activation covariance over 759,993 tokens inside LLaVA-1.5-7B. SCALPEL replaces orthogonal projection with a whitened, anchored oblique eraser that is closed-form and folds into the weights. On 1,500 held-out COCO images it cuts the per-mention object hallucination rate from 6.26% to 2.91% and clears the SCAR placebo frontier, while POPE accuracy rises and AUROC is unchanged.',
    metrics: [
      { value: '6.26% → 2.91%', label: 'object hallucination rate (CHAIR, per mention) on 1,500 held-out COCO images' },
      { value: 'S = +0.42', label: 'above the SCAR placebo frontier, 95% CI [+0.30, +0.51]' },
      { value: '+1.0 to +1.3', label: 'POPE accuracy points on every split, AUROC unchanged' },
    ],
    methods: ['Independent reproduction', 'Weight-level auditing', 'Activation covariance', 'Closed-form concept erasure', 'Held-out evaluation'],
  },
  {
    id: 'docly',
    name: 'Docly-HTR',
    title: 'Open-vocabulary recognition of handwritten Bangladeshi prescriptions on a laptop GPU',
    question: 'Can a small on-device model read handwritten medicine names across a national catalogue of 13,900 brands, and know when not to answer?',
    role: 'Lead author',
    context: 'North South University, with faculty co-authors. Runs inside Docly, a deployed prescription assistant.',
    period: '2026',
    status: 'In preparation',
    glyph: 'lexicon',
    body: 'Published recognisers classify a few dozen names. I fine-tuned TrOCR on 9,478 public word images, a fifth of whose test words never occur in training, grounded its outputs in a 15,475-entry national-catalogue lexicon through a character noisy channel, and added synthetic handwriting rendered from the catalogue. A 62M-parameter recogniser reads significantly more names than a zero-shot multimodal LLM (62.1% vs 51.0%, p = 0.001), and agreement with an independent CTC recogniser answers 36% of words at 5% error or less. The models run at 37–134 ms per word inside Docly, replacing a paid OCR API.',
    metrics: [
      { value: '22.8% → 72.2%', label: 'word accuracy, zero-shot TrOCR to the best system' },
      { value: '32.5% → 71.7%', label: 'unseen catalogued brands, with lexicon grounding' },
      { value: '37–134 ms', label: 'per word on a 4 GB laptop GPU' },
    ],
    methods: ['TrOCR fine-tuning', 'CRNN-CTC', 'Noisy-channel lexicon grounding', 'Selective prediction', 'YOLO detection', 'FastAPI deployment'],
  },
  {
    id: 'cocore',
    name: 'CoCoRe',
    title: 'Re-examining training-free self-correction in diffusion language models',
    question: 'When a diffusion language model revises its own code, does the method pick the right token, or does a hidden safeguard do the work?',
    role: 'Researcher',
    context: 'CSE499A/B senior design (capstone). Submitted to the MultiRobust workshop at AAAI-27.',
    period: '2026',
    status: 'Under review',
    glyph: 'attention',
    body: 'I instrumented LLaDA-8B, recapturing queries and keys through PyTorch SDPA at about 0.4% latency, and built two extensions of Context-Robust Remasking (CoRe): Coupled CoRe, which rewrites linked tokens together, and adaptive revision budgeting. Testing them exposed an undescribed filter in CoRe’s released code. In controlled runs on MBPP, HumanEval and Spider, either CoRe’s ranking or its filter alone keeps most of its gain, and most rewrites in the published controls put back the token already there. The paper turns this into four rules for evaluating revision methods.',
    metrics: [
      { value: '83–97%', label: 'of CoRe’s 7.0-point MBPP gain kept by its ranking or its filter alone' },
      { value: '62–88%', label: 'of rewrites in the published controls are null rewrites' },
      { value: '44.3', label: 'GPU-hours across 26 runs on LLaDA-8B' },
    ],
    methods: ['Attention instrumentation', 'PyTorch internals', 'Controlled ablations', 'Paired sign tests', 'MBPP, HumanEval, Spider'],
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
    href: '/research/#scar',
  },
  {
    year: '2026',
    status: 'In preparation',
    authors: 'With collaborators.',
    title: 'Whisper Needs Silence, Not Padding: Attention Sinks in Speech Transformers and Training-Free Padding Removal',
    venue: 'Manuscript in preparation.',
    href: '/research/#silentkv',
  },
  {
    year: '2026',
    status: 'In preparation',
    authors: 'Rayed Riasat Rabbi et al.',
    me: 'Rayed Riasat Rabbi',
    title: 'Look-Alike Errors in Handwritten Prescription Recognition: Open-Vocabulary Recognition, National-Lexicon Grounding and Safe Abstention for Bangladeshi Prescriptions on a Laptop GPU',
    venue: 'Manuscript in preparation.',
    href: '/research/#docly',
  },
  {
    year: '2026',
    status: 'Under review',
    authors: 'With the CSE499 capstone team.',
    title: 'What You Hide, Not What You Fix: Re-Examining Training-Free Remasking in Diffusion Language Models',
    venue: 'Submitted to the MultiRobust workshop at AAAI-27.',
    href: '/research/#cocore',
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
    what: 'Care-companion robot on an STM32 Blue Pill: clap direction from timer input capture, a sonar head, pulse and SpO2 from a MAX30102, eight animated OLED faces, and cliff sensors that stop the motors inside an interrupt. A prototype, not a medical device.',
    role: 'Team, CSE331L. Wrote the firmware: drivers, signal processing, the face engine and the behaviour state machine (26.4 KB, 15 of 15 host tests passing).',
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
