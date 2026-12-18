// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Miskat Ahmmed',
  firstName: 'Miskat',
  role: 'Researcher & AI/ML Engineer',
  tagline:
    'Researcher building intelligent systems across machine learning, deep learning, and NLP — with recent work in network security and LLM safety.',
  location: 'Bangladesh',
  email: 'memiskat362@gmail.com',
  resumeUrl: '/Miskat_Ahmmed_Resume.pdf', // add a link to your CV/resume PDF if you have one
  status: 'Two papers accepted at ECCT 2026',
  // Paste your ORCID here, e.g. '0000-0002-1825-0097'. Leave empty to hide it.
  orcid: '',
}

export const socials = [
  { label: 'GitHub', handle: '@Miskat362', url: 'https://github.com/Miskat362', icon: 'github' },
  { label: 'LinkedIn', handle: 'miskat-ahmmed', url: 'https://www.linkedin.com/in/miskat-ahmmed/', icon: 'linkedin' },
  { label: 'LeetCode', handle: 'miskat362', url: 'https://leetcode.com/miskat362', icon: 'leetcode' },
  { label: 'Phone', handle: '+8801758044579', url: 'tel:+8801758044579', icon: 'phone' },
  { label: 'Email', handle: 'memiskat362@gmail.com', url: 'mailto:memiskat362@gmail.com', icon: 'mail' },
]

export const about = {
  paragraphs: [
    "I'm a researcher and AI/ML engineer with a deep passion for turning data into intelligent systems. My work spans machine learning, deep learning, natural language processing, and computer vision.",
    "I enjoy the full arc of a problem: reading the literature, forming a hypothesis, building models, and shipping something that actually works. My recent research spans network intrusion detection and LLM security, with two papers accepted at ECCT 2026 (Atlantis Press, Springer Nature).",
    "When I'm not training models or reading papers, I'm sharpening fundamentals through competitive programming and building projects that push me into new territory.",
  ],
}

// Grouped skills: ruled glossary rows (category left, stack right).
export const skills = [
  {
    category: 'Languages',
    items: ['Python', 'C', 'C++', 'Java', 'TypeScript', 'SQL', 'Bash', 'LaTeX', 'HTML5', 'CSS3'],
  },
  {
    category: 'ML & Data Science',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Plotly', 'OpenCV', 'MLflow', 'RAG', 'LLMs', 'Text-to-SQL', 'FastEmbed'],
  },
  {
    category: 'Frameworks & Web',
    items: ['FastAPI', 'Flask', 'Jinja', 'Streamlit', 'React', 'Vite', 'Tailwind CSS', 'Fastify', 'Socket.IO', 'MapLibre GL JS', 'Zustand', 'Recharts', 'Drizzle ORM', 'Zod', 'BullMQ', 'Node.js'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL', 'SQLite', 'PostgreSQL', 'PostGIS', 'Redis', 'Qdrant'],
  },
  {
    category: 'DevOps & Cloud',
    items: ['AWS', 'Docker', 'Docker Compose', 'Git', 'GitHub Actions', 'Anaconda', 'Vitest'],
  },
  {
    category: 'Other Tools',
    items: ['VS Code', 'Jupyter Notebook', 'Google Colab', 'Linux', 'Windows', 'Markdown', 'Raspberry Pi', 'Canva', 'Microsoft Office'],
  }
]

// Featured projects — pulled from real GitHub repos.
// `images`: local files in /public; the first is the card image. More than one
// image renders as a manual slideshow.
export const projects = [
  {
    title: 'Hyperlocal Dispatch Engine',
    description:
      'A race-condition-free delivery dispatch engine: Redis Lua locking, geo-indexed rider matching over PostGIS, BullMQ timeout handling, and a live Dhaka rider simulator.',
    tags: ['TypeScript', 'Redis', 'PostGIS'],
    url: 'https://github.com/Miskat362/hyperlocal-dispatch-engine',
    images: ['/projects/hyperlocal-dispatch-engine.webp'],
  },
  {
    title: 'LabourLaw AI',
    description:
      'A zero-hallucination legal assistant for the Bangladesh Labour Act, 2006 — retrieval over 317 sections with verbatim Section and Page citations in English and Bangla.',
    tags: ['RAG', 'FastAPI', 'Python'],
    url: 'https://github.com/Miskat362/bd-labour-rag',
    images: ['/projects/labourlaw-ai.webp'],
  },
  {
    title: 'DataPulse AI',
    description:
      'An autonomous analytics agent that turns plain-English questions into read-only SQL, self-corrects on failure, and renders the result as charts with guardrails.',
    tags: ['Text-to-SQL', 'React', 'LLM'],
    url: 'https://github.com/Miskat362/sql-analyst-agent',
    images: ['/projects/datapulse-ai-1.webp', '/projects/datapulse-ai-2.webp'],
  },
  {
    title: 'Scalable Recommendation Engine',
    description:
      'A recommendation system designed with scalability in mind — collaborative and content-based filtering built to serve results efficiently at scale.',
    tags: ['Python', 'ML', 'Recommenders'],
    url: 'https://github.com/Miskat362/scalable-recomendation-engine',
    images: ['/projects/recommendation.svg'],
  },
  {
    title: 'voice2gov',
    description:
      'A voice-driven model bridging citizens and government services — speech processing meets practical NLP for civic tech.',
    tags: ['Python', 'NLP', 'Speech'],
    url: 'https://github.com/Miskat362/voice2gov-model',
    images: ['/projects/voice2gov.svg'],
  },
  {
    title: 'Network Security ML',
    description:
      'Machine learning applied to network security — detecting anomalies and threats in network traffic using data-driven models.',
    tags: ['Python', 'ML', 'Security'],
    url: 'https://github.com/Miskat362/network-security-ml',
    images: ['/projects/network-security.svg'],
  },
  {
    title: 'Student Performance ML',
    description:
      'A predictive modeling project analyzing the factors behind student performance, with a full ML pipeline and evaluation.',
    tags: ['Jupyter', 'ML', 'Analytics'],
    url: 'https://github.com/Miskat362/student-performance-ml-project',
    images: ['/projects/student-performance.svg'],
  },
  {
    title: 'Farm Management System',
    description:
      'A comprehensive database management system for agricultural operations, developed as a university project for a DBMS (Database Management System) course.',
    tags: ['SQL', 'UML', 'ERD'],
    url: 'https://github.com/Miskat362/farm-management-system',
    images: ['/projects/farm-management.svg'],
  },
  {
    title: 'Algerian Forest Fire',
    description:
      'Regression and classification models predicting forest fire risk from meteorological data — practical applied ML.',
    tags: ['Jupyter', 'Regression', 'EDA'],
    url: 'https://github.com/Miskat362/algerian-forest-fire',
    images: ['/projects/forest-fire.svg'],
  },
  {
    title: 'School Management System',
    description:
      'A robust, terminal-based project built in Java using core Object-Oriented Programming (OOP) principles to streamline administrative tasks for educational institutions.',
    tags: ['Java', 'OOP', 'CLI'],
    url: 'https://github.com/Miskat362/SchoolManagementSystem',
    images: ['/projects/school-management.svg'],
  },
  {
    title: 'Algorithms 101',
    description:
      'A curated collection of data structures and algorithms in C++ — the foundation behind competitive programming.',
    tags: ['C++', 'DSA', 'CP'],
    url: 'https://github.com/Miskat362/algorithms101',
    images: ['/projects/algorithms.svg'],
  },
]

// ─── Research ───────────────────────────────────────────────────────────
// Your name is auto-bolded in the author list. A trailing '*' marks the
// corresponding author (kept and footnoted in Research). No images here.
export const research = [
  {
    title:
      'Semantic Feature Mapping for Enhanced Cross-Dataset Generalization in Network Intrusion Detection Systems',
    authors: [
      'Md Miskat Ahmmed Emon*',
      'Md. Asikur Rahman Khan',
      'Md Habibul Arif',
      'Md. Zarafat Islam',
      'Md. Abdul Based',
    ],
    venue:
      'International Conference on Electrical, Computer and Communication Technologies (ECCT 2026) · ACSR, Atlantis Press (Springer Nature)',
    year: '2026',
    status: 'Accepted',
    abstract:
      'A semantic feature-mapping approach that improves how network intrusion detection systems generalize across different datasets — closing the gap between the data a model is trained on and the traffic it faces in the wild.',
    tags: ['Network Security', 'Intrusion Detection', 'Machine Learning', 'Generalization'],
    url: '',
  },
  {
    title:
      'Risk-Aware Prompt Injection Detection via Safe Abstraction and Generative Augmentation',
    authors: [
      'Md. Asikur Rahman Khan',
      'Md Miskat Ahmmed Emon*',
      'Md Habibul Arif',
      'Md. Abdul Based',
      'Md. Zarafat Islam',
    ],
    venue:
      'International Conference on Electrical, Computer and Communication Technologies (ECCT 2026) · ACSR, Atlantis Press (Springer Nature)',
    year: '2026',
    status: 'Accepted',
    abstract:
      'A risk-aware framework for detecting prompt injection attacks on LLMs, combining safe abstraction with generative data augmentation to catch adversarial inputs while limiting exposure to unsafe content.',
    tags: ['LLM Security', 'Prompt Injection', 'NLP', 'Generative Augmentation'],
    url: '',
  },
]

export const experience = [
  {
    period: 'Present',
    title: 'AI/ML Engineer & Researcher',
    org: 'Independent · Research & Projects',
    description:
      'Building end-to-end machine learning systems — from data pipelines to deployable models — with active research work.',
  },
  {
    period: '2026',
    title: 'Researcher · Two Papers Accepted at ECCT 2026',
    org: 'ACSR · Atlantis Press (Springer Nature)',
    description:
      'Co-authored two papers accepted at ECCT 2026 — one on cross-dataset generalization for network intrusion detection, and one on risk-aware prompt injection detection for LLMs. Corresponding author on the intrusion detection work.',
  },
  {
    period: 'Ongoing',
    title: 'Competitive Programmer',
    org: 'LeetCode · Codeforces · HackerRank',
    description:
      'Sharpening algorithmic and problem-solving skills across major competitive programming platforms.',
  },
]

export const education = [
  {
    period: '2023 — Present',
    degree: 'B.Sc. in Computer Science and Engineering',
    school: 'Dhaka International University',
    detail: 'Currently focusing on Programming, Cyber Security, Networking, and AI/ML through academic coursework and practical lab projects.',
  },
  {
    period: 'Aug 2020 — Dec 2022',
    degree: 'HSC, Science',
    school: 'Government Science College',
    detail: 'GPA 5.00',
  },
  {
    period: 'Jan 2017 — Feb 2020',
    degree: 'SSC, Science',
    school: 'Sholi Banani High School',
    detail: 'GPA 5.00',
  },
]

export const certificates = [
  // ── 1. Conference Papers (ECCT 2026) ────────────────────────
  {
    title: 'ECCT 2026 Presentation Certificate (Paper ID: 400)',
    issuer: 'ECCT 2026 · Atlantis Press (Springer Nature)',
    category: 'Conference',
    date: 'May 2026',
    image: '/certificates/400.webp',
    description:
      'Certificate of Appreciation for presenting the research paper "Semantic Feature Mapping for Enhanced Cross-Dataset Generalization in Network Intrusion Detection Systems". Focuses on closing dataset generalization gaps in intrusion detection.',
  },
  {
    title: 'ECCT 2026 Presentation Certificate (Paper ID: 399)',
    issuer: 'ECCT 2026 · Atlantis Press (Springer Nature)',
    category: 'Conference',
    date: 'May 2026',
    image: '/certificates/399.webp',
    description:
      'Certificate of Appreciation for presenting the research paper "Risk-Aware Prompt Injection Detection via Safe Abstraction and Generative Augmentation". Focuses on novel defense architectures for LLM prompt injection security.',
  },

  // ── 2. Solvio Hackathon ─────────────────────────────────────
  {
    title: 'Top 50 Teams — SOLVIO AI Hackathon 2025',
    issuer: 'Sheba Platform & SheSTEM',
    category: 'Competitions & Industry',
    date: 'Nov 2025',
    image: '/certificates/SOLVIO_Top50_Certificate_Team_381.webp',
    description:
      'Certificate of Excellence awarded to team NextGen NeuraSolve (Team ID: 381) for securing a top 50 national ranking. Recognized for outstanding AI innovation and practical problem-solving in Bangladesh\'s largest AI hackathon.',
  },

  // ── 3. NetCom Learning ──────────────────────────────────────
  {
    title: 'Agent X Certificate of Achievement',
    issuer: 'NetCom Learning',
    category: 'Competitions & Industry',
    date: 'Sep 2025',
    image: '/certificates/Certificate Final.webp',
    description:
      'Accreditation for successfully completing the Agent X autonomous AI agent development program. Demonstrates practical mastery of agentic automation pipelines and workflow execution.',
  },

  // ── 4. AI-CERTS ─────────────────────────────────────────────
  {
    title: 'AI+ Prompt Engineer Level 1™',
    issuer: 'AI CERTs™',
    category: 'Competitions & Industry',
    date: 'Jun 2025',
    image: '/certificates/Certificate.webp',
    description:
      'Globally recognized blockchain-verified credential validating foundational and applied prompt engineering competencies. Covers prompt optimization, systemic framing, and LLM output steering.',
  },

  // ── 5. Cyber Security Club DIU ──────────────────────────────
  {
    title: 'Enterprise Network Infrastructure: Configuration, Administration & Management',
    issuer: 'Cyber Security Club DIU',
    category: 'Competitions & Industry',
    date: 'Oct 2026',
    image: '/certificates/cyberSec.webp',
    description:
      'Certificate of Participation awarded for successfully completing the seminar on enterprise network architecture, administration protocols, and infrastructure security at Dhaka International University.',
  },

  // ── 6. Anthropic ────────────────────────────────────────────
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    category: 'Anthropic',
    date: '2025',
    image: '/certificates/claude-101.webp',
    description:
      'Certificate of Completion covering terminal-first agentic coding workflows with Claude Code. Focuses on accelerated codebase comprehension, automated edits, and command orchestration.',
  },
  {
    title: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    category: 'Anthropic',
    date: '2025',
    image: '/certificates/claude-agent-skills.webp',
    description:
      'Covers the principles of extending Claude agents using custom tools and standardized agent skills. Teaches modular system prompt authoring and reproducible tool integration.',
  },
  {
    title: 'Introduction to Subagents',
    issuer: 'Anthropic',
    category: 'Anthropic',
    date: '2025',
    image: '/certificates/claude-subagents.webp',
    description:
      'Comprehensive study of multi-agent architectures, specialized subagent dispatching, and task delegation. Focuses on isolating context windows to solve complex multi-step problems.',
  },
  {
    title: 'Deploying Claude Enterprise with Confidence',
    issuer: 'Anthropic',
    category: 'Anthropic',
    date: '2025',
    image: '/certificates/claude-enterprise.webp',
    description:
      'Validates proficiency in deploying enterprise Claude workspaces with stringent data governance, safety boundaries, and organizational access controls.',
  },
  {
    title: 'AI Fluency for Students',
    issuer: 'Anthropic · UCC · HEA',
    category: 'Anthropic',
    date: '2025',
    image: '/certificates/claude-ai-for-students.webp',
    description:
      'Foundational certification covering responsible AI usage, generative model limitations, and effective academic prompting techniques.',
  },

  // ── 6. Kaggle ───────────────────────────────────────────────
  {
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    category: 'Kaggle',
    date: 'Oct 2026',
    image: '/certificates/kaggle-Intro-to-Machine-Learning.webp',
    imageFit: 'contain',
    description:
      'Certificate of Completion for Kaggle\'s Intro to Machine Learning course. Covers core supervised learning workflows, model validation, decision trees, random forests, and submitting predictions to Kaggle competitions.',
  },

  // ── 7. Microsoft ────────────────────────────────────────────
  {
    title: 'Get Started with Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0010.webp',
    description:
      'Introduces core architecture, data security frameworks, and everyday productivity scenarios enabled by Microsoft 365 Copilot.',
  },
  {
    title: 'Introduction to Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0002.webp',
    description:
      'Deep dive into Copilot integrations across Word, Excel, PowerPoint, and Teams to supercharge office workflows.',
  },
  {
    title: 'Explore the Possibilities with Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0003.webp',
    description:
      'Covers cross-app business intelligence, contextual organizational graphs, and automated synthesis across enterprise assets.',
  },
  {
    title: 'Craft Effective Prompts for Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0001.webp',
    description:
      'Hands-on techniques for crafting robust prompts with explicit goals, context, expectations, and source references.',
  },
  {
    title: 'Craft Effective Prompts for Microsoft 365 Copilot (Achievement Milestone)',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0012.webp',
    description:
      'Milestone trophy credential earned for demonstrating practical mastery in prompt design and conversational steerability.',
  },
  {
    title: 'Create and Draft with Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0006.webp',
    description:
      'Techniques for ideating, structuring, and drafting complex documents and slide decks from scratch with AI assistance.',
  },
  {
    title: 'Summarize and Simplify Information with Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0005.webp',
    description:
      'Extracting essential decisions, action items, and executive summaries from dense meeting transcripts and document libraries.',
  },
  {
    title: 'Edit and Transform Content with Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0007.webp',
    description:
      'Refining written communications by adjusting tone, restructuring tables, and converting unstructured notes into polished reports.',
  },
  {
    title: 'Ask Questions and Analyze Content with Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0009.webp',
    description:
      'Querying and synthesizing insights across corporate emails, chats, and internal documentation using natural language queries.',
  },
  {
    title: 'Optimize and Extend Microsoft 365 Copilot',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0004.webp',
    description:
      'Exploring Copilot extensibility, Graph connectors, and custom plugins to integrate proprietary business systems.',
  },
  {
    title: 'Introduction to AI Skills for Nonprofits',
    issuer: 'Microsoft',
    category: 'Microsoft',
    date: 'Jun 2025',
    image: '/certificates/1_page-0011.webp',
    description:
      'Leveraging AI capabilities to maximize social impact, automate donor outreach, and streamline mission-critical operations.',
  },
]

// About facts list. Counts are derived from the data above so they stay in
// sync when papers, projects or certificates are added. "Public repositories"
// is the one hand-kept figure — it counts the GitHub account, not this file.
export const highlights = [
  { value: String(research.length), label: 'Accepted papers (ECCT 2026)' },
  { value: '35+', label: 'Public repositories' },
  { value: String(projects.length), label: 'Featured projects' },
  { value: String(certificates.length), label: 'Certificates' },
  { value: 'Security · NLP', label: 'Research focus' },
]
