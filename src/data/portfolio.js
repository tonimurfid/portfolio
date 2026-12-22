export const PROFILE = {
  name: 'Fatoni Murfid Syaafii',
  role: 'AI/ML Engineer and Researcher',
  location: 'Malang, Indonesia',
  email: 'fatonimurfids@gmail.com',
  github: 'https://github.com/tonimurfid',
  linkedin: 'https://www.linkedin.com/in/fatoni-murfid-syaafii/',
  orcid: 'https://orcid.org/0009-0007-2195-9615',
  orcidId: '0009-0007-2195-9615',
  cvUrl: '/cv.pdf',
  researchCvUrl: '/cv-research.pdf',
  photoUrl: '/profile.jpeg',
  photoCaption: 'Universitas Brawijaya, Informatics Engineering (GPA 3.97 / 4.00)',
  headline:
    'I build LLM pipelines that run in production, and test whether medical imaging models hold up across institutions.',
  summary:
    'Research Assistant at Universitas Brawijaya, working on agentic LLM and RAG systems, dental and medical imaging, and multimodal VLM evaluation.',
}

export const HERO_HIGHLIGHTS = [
  {
    value: '1 wk -> 5 min',
    label: 'To draft 100+ page specification documents at PT. DOT Indonesia, with 25% lower LLM API cost',
    href: '#work',
  },
  {
    value: 'IEEE accepted',
    label: 'First author at ITIS 2026, with 2 more papers submitted (EJGD and IAPO)',
    href: '#research',
  },
  {
    value: '1st Place',
    label: 'Hackathon elevAIte Indonesia Brawijaya Hub (Microsoft IDN & Biji-biji Initiative)',
    href: '#awards',
  },
]

export const WORK_CATEGORIES = ['All', 'LLM & Agents', 'Medical & VLM', 'Production ML']

export const SELECTED_WORK = [
  {
    id: 'dot-fsd',
    category: 'LLM & Agents',
    title: 'Agentic FSD Generation Pipeline',
    organization: 'PT. DOT Indonesia',
    year: '2026',
    metric: '1 wk -> 5 min',
    metricNote: '-25% LLM API cost',
    description:
      'Built an agentic LLM workflow that automates 100+ page Functional Specification Documents across 16 modules and 3 production knowledge bases. Engineered context filtering, prompt optimization, and hash-based module caching for deterministic incremental regeneration.',
    stack: ['Agentic LLM', 'Multi-KB RAG', 'Hash Caching', 'Python'],
    links: [],
    status: 'Internal production system',
  },
  {
    id: 'code-medgemma',
    category: 'Medical & VLM',
    title: 'COde x MedGemma 1.5: Dental VLM Adaptation & Benchmark Audit',
    organization: 'Applied Multimodal Research',
    year: '2026',
    metric: '245 overlapping IDs found',
    metricNote: 'QLoRA on MedGemma-1.5-4B-IT',
    description:
      'Audited the published COde dental VLM benchmark (8,175 train / 600 test visits), uncovering 245 overlapping patient IDs across official splits and bilingual (EN/ZH) multi-label vs. singleton target mismatches. Built a patient-disjoint QLoRA fine-tuning pipeline with bilingual 6-class mapping and multi-image preflight checks while keeping the 600 official test visits quarantined.',
    stack: ['MedGemma 1.5', 'QLoRA', 'PyTorch', 'VLM Evaluation'],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/tonimurfid/medgemma-code-dental-vlm',
      },
    ],
    status: 'Open source research',
  },
  {
    id: 'kulkita',
    category: 'Production ML',
    title: 'Kulkita: Food Spoilage Prediction & MLOps',
    organization: 'Co-Founder, UB Coffee Pilot',
    year: '2025',
    metric: 'MAE 3.1',
    metricNote: 'Azure Container Apps',
    description:
      'Trained and deployed a food spoilage prediction model into a live production pilot at UB Coffee as part of a 6-person team. Owned production AI infrastructure monitoring for service availability and inference stability; awarded 1st Place at Hackathon elevAIte and Top 3 AI-Based Social Innovations.',
    stack: ['Regression', 'Azure Container Apps', 'FastAPI', 'Docker'],
    links: [],
    status: 'Live pilot deployment',
  },
  {
    id: 'krowten',
    category: 'LLM & Agents',
    title: 'Krowten: Two-Stage Academic RAG & Reranking System',
    organization: 'FILKOM Universitas Brawijaya',
    year: '2025',
    metric: 'RAG + Reranking',
    metricNote: 'Page-level citations',
    description:
      'Built a coursework Q&A assistant for Computer Networking and Cybersecurity using ChromaDB dense retrieval and cross-encoder reranking, enforcing textbook edition and page-level citations.',
    stack: ['ChromaDB', 'Cross-Encoder Reranking', 'FastAPI', 'Docker', 'Nginx'],
    links: [
      {
        label: 'Live Project',
        href: 'https://krowten-drab.vercel.app',
      },
      {
        label: 'GitHub Repository',
        href: 'https://github.com/tonimurfid/chatbot_matkul_network',
      },
    ],
    status: null,
  },
  {
    id: 'noventis',
    category: 'Production ML',
    title: 'Noventis: Automated Data Analysis Pipeline',
    organization: 'PM AI, Technical Specification',
    year: '2025',
    metric: 'Pipeline Blueprint',
    metricNote: 'Automated EDA spec',
    description:
      'Prepared technical requirements as PM AI and designed the end-to-end automated exploratory data analysis pipeline concept and execution flow implemented by the engineering team.',
    stack: ['Technical Spec', 'Pipeline Design', 'Python', 'LLM Systems'],
    links: [
      {
        label: 'Live App',
        href: 'https://noventis-fe.vercel.app/',
      },
    ],
    status: 'Architecture and PM spec',
  },
]

export const EXPERIENCES = [
  {
    period: 'Mar 2026 - Jul 2026',
    location: 'Malang, Indonesia',
    company: 'PT. DOT Indonesia',
    role: 'AI Engineer Intern',
    distinction: 'Best Intern, Engineering Category',
    highlights: [
      'Built an agentic LLM pipeline automating 100+ page FSD document generation, cutting drafting time from 1 week to 5 minutes across 16 modules and 3 production knowledge bases.',
      'Cut LLM API costs by ~25% via context filtering, prompt optimization, and hash-based module caching for deterministic incremental regeneration.',
      'Named Best Intern (Engineering Category) for the highest final evaluation score across technical delivery and attendance discipline.',
    ],
  },
  {
    period: 'Sep 2024 - Present',
    location: 'Malang, Indonesia',
    company: 'Faculty of Computer Science (FILKOM), Universitas Brawijaya',
    role: 'AI Research Assistant',
    distinction: 'Medical and Dental Imaging, Generative AI',
    highlights: [
      'Curated 1,573 adult dental panoramic radiographs across FKG UB (313) and IIUM Malaysia (1,260) via SHA-256 deduplication and perceptual-hash grouping (1,505 groups), running a 3-seed bidirectional EfficientNet-B4 thesis study with Grad-CAM audits that measured Balanced Accuracy drops from 83.24% to 76.81% on IIUM and 94.15% to 60.50% on FKG UB.',
      'Ran 18 controlled WGAN-GP runs (6 fixed seeds x 3 LR ratios) on 284 Mpox lesion images (27 group-disjoint hold-out), pairing split-aware KID (best 0.161 +/- 0.003 vs. 0.008 real-real calibration) and PRDC coverage with NN-SSIM/pHash proximity checks (IEEE ITIS 2026, first author).',
      'Led ML/DL model training and experimentation for a UB/IIUM study classifying TMJ condylar osseous changes on CT scans, submitted to the European Journal of General Dentistry (EJGD).',
    ],
  },
  {
    period: 'Dec 2025 - Feb 2026',
    location: 'Remote',
    company: 'Ramir Consulting',
    role: 'AI Engineer',
    distinction: null,
    highlights: [
      'Built an automated accounting pipeline covering journals, ledger postings, trial balances, and post-closing statements at 80% accuracy.',
      'Designed rule-and-model validation layers to enforce transaction classification accuracy, financial consistency, and accounting-standard compliance.',
    ],
  },
  {
    period: 'Sep 2025 - Dec 2025',
    location: 'Malang, Indonesia',
    company: 'Kulkita',
    role: 'ML Engineer & Co-Founder',
    distinction: null,
    highlights: [
      'Trained and deployed a food spoilage prediction model achieving MAE 3.1, running a live production pilot at UB Coffee on Azure Container Apps within a 6-person team.',
      'Maintained and monitored production AI infrastructure to keep service availability and runtime performance stable throughout the pilot phase.',
    ],
  },
  {
    period: 'Sep 2025 - Nov 2025',
    location: 'Remote',
    company: 'Agroplus.id',
    role: 'AI/ML Engineer',
    distinction: null,
    highlights: [
      'Trained a MobileNet plant disease image classification model reaching 92% accuracy.',
      'Deployed REST inference APIs to Linux VPS environments using FastAPI with custom networking for reliable endpoint access.',
    ],
  },
  {
    period: 'Oct 2024 - Feb 2025',
    location: 'Remote & Penang, Malaysia',
    company: 'School of Internet (SOI) Asia, Universiti Sains Malaysia (USM)',
    role: 'Machine Learning Researcher (CBR 2)',
    distinction: null,
    highlights: [
      'Raised cross-domain network intrusion detection by +17% F1 (reaching 0.85 F1) using the ADAPT domain adaptation library (including CORAL) across heterogeneous traffic datasets including UNSW-NB15.',
      'Ran cross-domain feature and model ablations to measure detection transfer under distribution shift.',
    ],
  },
]

export const RESEARCH_INTERESTS = [
  'Computer Vision',
  'Medical & Dental Imaging',
  'Cross-Institutional Domain Generalization & External Validation',
  'Data-Efficient Generative Modeling',
  'Multimodal Vision-Language Models (VLMs)',
  'Agentic LLM & RAG Systems',
]

// Same figures as the FILKOM entry in EXPERIENCES, structured for the chart.
export const DOMAIN_SHIFT = {
  metric: 'Balanced Accuracy',
  model: 'EfficientNet-B4',
  seeds: 3,
  radiographs: '1,573',
  sites: [
    { name: 'IIUM Malaysia', radiographs: '1,260', from: 83.24, to: 76.81 },
    { name: 'FKG UB', radiographs: '313', from: 94.15, to: 60.5 },
  ],
}

export const PUBLICATIONS = [
  {
    status: 'Accepted',
    venue: '2026 IEEE 12th Information Technology International Seminar (ITIS)',
    date: 'Oct 2026',
    authors: 'F. M. Syaafii and C. Dewi',
    title: 'Multi-Seed Evaluation of WGAN-GP for Mpox Skin-Lesion Synthesis Under Limited Data',
    summary:
      '18 controlled WGAN-GP runs (6 fixed seeds x 3 LR ratios) on 284 Mpox lesion images with a 27-image group-disjoint hold-out, pairing split-aware KID (best 0.161 +/- 0.003 vs. 0.008 real-real calibration) and PRDC coverage with NN-SSIM and pHash memorization checks.',
    linkLabel: 'View Letter of Acceptance (LOA)',
    linkUrl: 'https://drive.google.com/file/d/1LiVbCUpvtg3zurouUYihznV3sgwojrvY/view?usp=sharing',
  },
  {
    status: 'Submitted, With Editor',
    venue: 'European Journal of General Dentistry (EJGD)',
    date: 'Nov 2026',
    authors: 'A. B. Ghazali et al. (incl. F. M. Syaafii)',
    title: 'Deep Learning Classification of Temporomandibular Joint Condylar Osseous Changes on Computed Tomography',
    summary:
      'Joint UB and IIUM Malaysia clinical imaging study evaluating deep learning models for classifying TMJ condylar osseous changes on CT scans.',
    linkLabel: null,
    linkUrl: null,
  },
  {
    status: 'Submitted',
    venue: 'Bulletin of the International Association for Paleodontology',
    date: 'Dec 2026',
    authors: 'A. Swastirani et al. (incl. F. M. Syaafii)',
    title: 'Mandibular Morphometric Differences by Sex and Deep Learning-Based Sex Classification Using Panoramic Radiographs',
    summary:
      'Cross-institutional study combining mandibular morphometry with deep learning sex classification on adult dental panoramic radiographs.',
    linkLabel: null,
    linkUrl: null,
  },
]

export const EDUCATION = {
  institution: 'Universitas Brawijaya',
  faculty: 'Faculty of Computer Science (FILKOM UB)',
  degree: 'B.Sc. in Informatics Engineering',
  period: 'Aug 2023 - Expected Jan 2027',
  location: 'Malang, Indonesia',
  gpa: '3.97 / 4.00',
  thesis: 'Sex Classification Based on Adult Dental Panoramic Radiographs Using EfficientNet-B4',
  coursework: 'Machine Learning, Deep Learning, Computer Vision, Data Mining, Probability & Statistics, Networks.',
}

export const CERTIFICATION = {
  title: 'Associate Data Scientist',
  issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
  date: 'July 2025',
  credentialUrl: 'https://drive.google.com/file/d/1VemOJFAB0nfFEZqtd1YzNkRwx34rH76G/view?usp=drive_link',
}

// Ordered by result. The first entry is shown large.
export const COMPETITIONS = [
  {
    date: 'Jun 2025',
    award: '1st Place',
    event: 'Hackathon elevAIte Indonesia Brawijaya Hub',
    scope: 'AI/ML Engineer, food spoilage prediction system (Kulkita)',
    organizer: 'Microsoft IDN & Biji-biji Initiative',
  },
  {
    date: 'Oct 2025',
    award: '2nd Winner',
    event: 'Samsung Solve for Tomorrow 2025',
    scope: 'AI/ML Engineer, IoT-based fruit freshness prediction system',
    organizer: 'Samsung Indonesia',
  },
  {
    date: 'Aug 2025',
    award: 'Top 3 Winner',
    event: 'AI-Based Social Innovations',
    scope: 'AI/ML Engineer, maintaining Kulkita production pilot',
    organizer: 'Yayasan BUMN & Microsoft IDN',
  },
  {
    date: '2024 - 2026',
    award: '3x National Finalist',
    event: 'Data Mining: GEMASTIK XVII, XVIII, XIX',
    scope: 'Cross-domain YOLOv8, health consultation ASR, facial gesture recognition',
    organizer: 'KEMENDIKTI',
  },
  {
    date: 'Jun 2025',
    award: '4th Place',
    event: 'Data Mining FIT Competition 2025',
    scope: 'R&D, marine waste object detection from scratch',
    organizer: 'UKSW',
  },
]

export const SKILL_GROUPS = [
  {
    category: 'Programming',
    items: ['Python', 'SQL', 'Java'],
  },
  {
    category: 'Deep Learning & Research',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Hugging Face',
      'VLMs (MedGemma, QLoRA)',
      'Computer Vision (EfficientNet, ResNet, YOLOv8, MobileNet, Grad-CAM)',
      'WGAN-GP',
      'Domain Adaptation & External Validation',
    ],
  },
  {
    category: 'LLM & Retrieval Systems',
    items: [
      'Agentic LLM Pipelines',
      'Multi-KB RAG',
      'Cross-Encoder Reranking',
      'Prompt Optimization',
      'Context Filtering',
      'Hash Caching',
    ],
  },
  {
    category: 'MLOps, Backend & Data',
    items: [
      'FastAPI',
      'Docker',
      'Nginx',
      'Azure Container Apps',
      'Linux VPS',
      'MLflow',
      'Weights & Biases',
      'PostgreSQL',
      'MongoDB',
      'ChromaDB',
    ],
  },
  {
    category: 'Environment & Tooling',
    items: ['Linux (Ubuntu)', 'Git / GitHub', 'Claude Code', 'Codex CLI'],
  },
]
