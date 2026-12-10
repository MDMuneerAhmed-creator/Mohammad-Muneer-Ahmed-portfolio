import { PortfolioProfile, RoomDefinition } from '../types/portfolio';

export const GALLERY_ROOMS: RoomDefinition[] = [
  { id: 'hall', path: '/', label: 'Entrance hall', theme: 'dark' },
  { id: 'work', path: '/work', label: 'Projects', theme: 'dark' },
  { id: 'engineering', path: '/engineering', label: 'Engineering', theme: 'light' },
  {
    id: 'experience',
    path: '/experience',
    label: 'Experience & achievements',
    theme: 'dark',
  },
  { id: 'journey', path: '/journey', label: 'Chronology', theme: 'dark' },
  { id: 'notes', path: '/notes', label: 'Notes', theme: 'dark' },
  { id: 'about', path: '/about', label: 'Statement', theme: 'light' },
  { id: 'contact', path: '/contact', label: 'Contact', theme: 'dark' },
];

export const DEFAULT_PORTFOLIO: PortfolioProfile = {
  firstName: 'Mohammad',
  middleName: 'Muneer',
  lastName: 'Ahmed',
  role: 'Software Engineer & AI Systems Builder',
  metaLine: 'Warangal, Telangana · SR University, B.Tech Computer Science 2023–2027',
  heroSummary:
    'I build intelligent systems, full-stack applications and machine learning solutions at the intersection of software engineering, artificial intelligence and automation.',
  portraitCaption: 'Portrait, 2026',
  portraitCalloutLeft: 'BUILDER',
  portraitCalloutRight: 'ENGINEER',
  techRibbon: [
    'PYTHON',
    'TYPESCRIPT',
    'REACT',
    'NODE.JS',
    'EXPRESS',
    'N8N',
    'GOOGLE GEMINI',
    'TENSORFLOW.JS',
    'POSTGRESQL',
    'FIREBASE',
    'DOCKER',
    'OPENCV',
    'SQL',
    'GIT',
    'REST APIS',
    'WEBHOOKS',
  ],
  email: 'muneermohammadahmed@gmail.com',
  githubUrl: 'https://github.com/MDMuneerAhmed-creator',
  linkedinUrl: 'https://www.linkedin.com/in/mohammad-muneer-ahmed',
  socialLinks: [
    { label: 'GitHub', url: 'https://github.com/MDMuneerAhmed-creator' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mohammad-muneer-ahmed',
    },
    { label: 'LeetCode', url: 'https://leetcode.com' },
    { label: 'Email', url: 'mailto:muneermohammadahmed@gmail.com' },
  ],
  projects: [
    {
      id: 'leadops-ai',
      collection: 'COLLECTION I — INTELLIGENT SYSTEMS',
      collectionSubtitle: 'Automation, orchestration and intelligent agents.',
      collectionNumber: '01',
      title: 'LeadOps AI',
      summary:
        'An AI-powered automation platform that discovers businesses, extracts contact information, qualifies leads and generates personalized outreach while keeping a human in control of every email.',
      stack: 'n8n · Google Gemini · PostgreSQL · Docker',
      repoUrl: 'https://github.com/MDMuneerAhmed-creator/LeadOps-AI',
      diagramType: 'leadops',
      figureCaption:
        'Fig. 1 — Discovery path, safeguards, PostgreSQL state management, and the human approval gate.',
      diagramStages: [
        {
          id: 'discover',
          label: 'discover',
          sublabel: 'maps · search',
          detail:
            'Automated discovery queries business directories and search indices to seed raw prospect records.',
        },
        {
          id: 'enrich',
          label: 'enrich',
          sublabel: 'site + pages',
          detail:
            'Fetches target company websites and key landing pages to extract context before any LLM call.',
        },
        {
          id: 'extract',
          label: 'extract',
          sublabel: 'emails · phones',
          detail:
            'Parses verified contact points and immediately checks deduplication state (seen before? skip).',
        },
        {
          id: 'qualify',
          label: 'qualify',
          sublabel: 'Gemini · score + copy',
          detail:
            'Google Gemini evaluates fit score and drafts tailored outreach after opt-out safeguards pass.',
        },
        {
          id: 'postgres',
          label: 'PostgreSQL',
          sublabel: 'state · leads',
          detail:
            'Persists workflow state behind pg_advisory_lock so concurrent triggers wait instead of duplicating runs; retries errors up to 3×.',
        },
        {
          id: 'approve',
          label: 'APPROVE',
          sublabel: 'human gate',
          detail:
            'Every outbound email pauses at an explicit manual gate—speed where errors are cheap, human judgment before sending.',
        },
        {
          id: 'deliver',
          label: 'deliver',
          sublabel: 'Gmail',
          detail:
            'Dispatches approved outreach via Gmail and synchronizes pipeline status back to Google Sheets.',
        },
      ],
      problem:
        'Outbound lead generation usually fails in one of two ways: it floods prospects with generic messages, or it buries the operator in manual research. The workflow had to do the discovery and the drafting automatically, while the decision to send stayed with a human.',
      whatIBuilt: [
        'Three interconnected AI-powered automation workflows, self-hosted on Docker.',
        'Automated business discovery, website enrichment and email extraction.',
        'AI-powered lead scoring and personalized outreach generation with Google Gemini.',
        'Human-in-the-loop approval: every outbound email waits for a manual go-ahead.',
        'Duplicate prevention and opt-out filtering before anything reaches the queue.',
        'PostgreSQL-based concurrency control so overlapping executions never run twice.',
        'Automated error recovery across the pipeline.',
      ],
      decisionTitle: 'Automate lead intelligence, not human authorization.',
      decisionBody:
        'Discovery, enrichment, scoring and drafting all run unattended — but the send button is never automated. The system earns its speed where errors are cheap, and spends a human check where the cost of a mistake is a reputation.',
      outcomes: [
        { value: '3', label: 'interconnected automation workflows' },
        { value: '1', label: 'manual gate every outbound email must pass' },
      ],
      planned: {
        eyebrow: 'PLANNED',
        title: 'LeadOps AI 2.0 — planned development',
        description:
          'A distributed workflow execution engine: custom DAG scheduling, Redis task queues, asynchronous workers and fault-tolerant execution. Planned; not built yet.',
      },
    },
    {
      id: 'restaurant-chatbot',
      collection: 'COLLECTION I — INTELLIGENT SYSTEMS',
      collectionSubtitle: 'Automation, orchestration and intelligent agents.',
      collectionNumber: '01',
      title: 'AI Restaurant Chatbot',
      summary:
        'An intelligent conversational assistant co-piloted by Gemini for automated table reservations, menu exploration, and dietary inquiry handling co-integrated with restaurant databases.',
      stack: 'Python · Google Gemini API · Flask · PostgreSQL',
      repoUrl: 'https://github.com/MDMuneerAhmed-creator/AI-Restaurant-Chatbot-n8n',
      diagramType: 'chatbot',
      figureCaption:
        'Fig. 2 — Customer prompt intake, intent parsing, Gemini dialogue context, and inventory reservation query.',
      diagramStages: [
        {
          id: 'prompt-intake',
          label: 'prompt intake',
          sublabel: 'customer query',
          detail: 'Receives natural language customer queries regarding table availability, menu items, or timings.',
        },
        {
          id: 'intent-parser',
          label: 'intent parser',
          sublabel: 'Gemini context',
          detail: 'Google Gemini extracts reservation slots, party size, and dietary constraints from dialogue.',
        },
        {
          id: 'db-query',
          label: 'PostgreSQL',
          sublabel: 'inventory check',
          detail: 'Queries table inventory and menu database to verify real-time seating capacity.',
        },
        {
          id: 'confirmation',
          label: 'confirmation',
          sublabel: 'response dispatch',
          detail: 'Dispatches polite confirmation and sends booking details to the restaurant management console.',
        },
      ],
      problem:
        'Restaurant staff spend excessive time answering repetitive phone inquiries about reservations and dietary ingredients during peak hours.',
      whatIBuilt: [
        'Conversational intent parser powered by Google Gemini API.',
        'Flask backend service co-integrated with PostgreSQL table inventory.',
        'Automated booking confirmation and dietary recommendation engine.',
      ],
      decisionTitle: 'Context-aware reservation handling.',
      decisionBody:
        'The chatbot maintains conversation state across multi-turn dialogues so customers can modify party size or time seamlessly.',
      outcomes: [
        { value: '24/7', label: 'automated reservation handling' },
        { value: 'Zero', label: 'missed inquiry backlog during peak hours' },
      ],
    },
    {
      id: 'astha',
      collection: 'COLLECTION II — DIGITAL PRODUCTS',
      collectionSubtitle: 'Intelligent applications built around real-world problems.',
      collectionNumber: '02',
      title: 'Astha',
      summary:
        'An intelligent career development platform providing personalized resume scoring, skill-gap analysis, and AI-driven interview coaching co-piloted by Google Gemini.',
      stack: 'React · Google Gemini AI · Node.js · Firebase',
      repoUrl: 'https://github.com/MDMuneerAhmed-creator/Astha',
      liveUrl: 'https://astha-gkeh.onrender.com',
      diagramType: 'astha',
      figureCaption:
        'Fig. 3 — Career telemetry ingestion, resume parsing, skill matching, and Gemini interview coaching dispatch.',
      diagramStages: [
        {
          id: 'telemetry',
          label: 'telemetry',
          sublabel: 'profile + resume',
          detail: 'Parses candidate resumes and career history to build a structured skills telemetry profile.',
        },
        {
          id: 'parser',
          label: 'parser',
          sublabel: 'skill-gap matrix',
          detail: 'Compares candidate telemetry against target role benchmarks to identify technical gaps.',
        },
        {
          id: 'gemini-coach',
          label: 'Gemini Coach',
          sublabel: 'AI feedback',
          detail: 'Google Gemini generates tailored interview questions and actionable preparation roadmaps.',
        },
        {
          id: 'roadmap-gen',
          label: 'roadmap',
          sublabel: 'milestones',
          detail: 'Converts skill-gap analysis into weekly learning milestones and project recommendations.',
        },
        {
          id: 'firebase-sync',
          label: 'Firebase',
          sublabel: 'persistence',
          detail: 'Saves candidate progress, resume history, and interview mock scores securely in Firestore.',
        },
      ],
      problem:
        'Job seekers often struggle to identify exact skill gaps and receive generic interview preparation advice that fails to address their specific weak points.',
      whatIBuilt: [
        'AI-powered resume parser and intelligent skill-gap analyzer.',
        'Google Gemini-backed conversational interview coach.',
        'Personalized career milestone roadmap generator.',
        'User authentication and persistent profile storage co-backed by Firebase.',
      ],
      decisionTitle: 'Targeted coaching over generic advice.',
      decisionBody:
        'Instead of broad tutorials, Astha pinpoints exact skill deficiencies from resume parsing and trains candidates with adaptive AI interview scenarios.',
      outcomes: [
        { value: '4', label: 'core career evaluation modules' },
        { value: '100%', label: 'personalized AI feedback loops' },
      ],
    },
    {
      id: 'feedo',
      collection: 'COLLECTION II — DIGITAL PRODUCTS',
      collectionSubtitle: 'Intelligent applications built around real-world problems.',
      collectionNumber: '02',
      title: 'Feedo',
      summary:
        'A full-stack food redistribution platform connecting surplus food donors (restaurants and events) with local food banks and volunteers co-optimized for real-time logistics.',
      stack: 'React · Node.js · Express · PostgreSQL · Leaflet Maps',
      repoUrl: 'https://github.com/MDMuneerAhmed-creator/Feedo',
      liveUrl: 'https://feedo-dvfo.onrender.com/login',
      diagramType: 'feedo',
      figureCaption:
        'Fig. 4 — Donor listing ingestion, geo-spatial radius matching, volunteer dispatch, and delivery confirmation.',
      diagramStages: [
        {
          id: 'donor-intake',
          label: 'donor intake',
          sublabel: 'surplus listing',
          detail: 'Restaurants and event organizers publish surplus food batches with expiry constraints.',
        },
        {
          id: 'geo-match',
          label: 'geo-match',
          sublabel: 'radius telemetry',
          detail: 'Leaflet maps and spatial indexing match available donations with nearby recipient shelters.',
        },
        {
          id: 'volunteer-dispatch',
          label: 'volunteer',
          sublabel: 'routing',
          detail: 'Notifies active volunteers within pickup radius to claim and transport surplus goods.',
        },
        {
          id: 'confirmation',
          label: 'confirmation',
          sublabel: 'delivery audit',
          detail: 'Records pickup and drop-off timestamps co-updating community impact metrics.',
        },
      ],
      problem:
        'Tons of edible surplus food go to waste daily while local shelters struggle with logistics and timely distribution.',
      whatIBuilt: [
        'Real-time donor listing and geo-spatial matching dashboard.',
        'Volunteer dispatch and route optimization module.',
        'PostgreSQL-backed audit logging for food safety and impact metrics.',
      ],
      decisionTitle: 'Logistics over manual coordination.',
      decisionBody:
        'Feedo automates the distance-radius matching between donors and shelters so surplus food reaches tables before spoilage.',
      outcomes: [
        { value: 'Real-time', label: 'geo-spatial donor matching' },
        { value: 'Zero', label: 'waste coordination delay' },
      ],
    },
    {
      id: 'buildora',
      collection: 'COLLECTION II — DIGITAL PRODUCTS',
      collectionSubtitle: 'Intelligent applications built around real-world problems.',
      collectionNumber: '02',
      title: 'Buildora AI',
      summary:
        'A full-stack intelligent business planning platform that helps aspiring entrepreneurs discover, compare and evaluate business opportunities and generate personalized execution roadmaps.',
      stack: 'React · Google Gemini AI · Firebase Auth · Firestore',
      repoUrl: 'https://github.com/MDMuneerAhmed-creator/Buildora',
      liveUrl: 'https://buildora3-0-2vhb.vercel.app/',
      diagramType: 'buildora',
      figureCaption:
        'Fig. 5 — Application path, structured-output validation with repair, and Firebase persistence.',
      diagramStages: [
        {
          id: 'react-ui',
          label: 'React UI',
          sublabel: '12 pages',
          detail:
            'Multi-page React workspace backed by Firebase Auth for persistent founder profiles, saved ideas, and side-by-side comparison.',
        },
        {
          id: 'gemini-ai',
          label: 'Gemini AI',
          sublabel: 'copilot',
          detail:
            'Evaluates market constraints, capital requirements, and founder goals to synthesize structured opportunity assessments.',
        },
        {
          id: 'validate-json',
          label: 'validate JSON',
          sublabel: 'schema-checked',
          detail:
            'Every response passes strict schema validation; malformed payloads enter an automated repair-and-retry loop before reaching the UI.',
        },
        {
          id: 'roadmap',
          label: 'roadmap',
          sublabel: 'execution steps',
          detail:
            'Transforms validated JSON into actionable milestone checklists with tracked progress across founder sessions.',
        },
        {
          id: 'firestore',
          label: 'Firestore',
          sublabel: 'saved ideas',
          detail:
            'Persists evaluated business opportunities, search history, and roadmap progress per authenticated user.',
        },
      ],
      problem:
        'AI can generate business advice endlessly, but unstructured advice is not a plan. Entrepreneurs need validated, comparable, actionable roadmaps — not a wall of generated text.',
      whatIBuilt: [
        'AI-powered business copilot built on Google Gemini.',
        'Dynamic, personalized business roadmap generation.',
        'Structured JSON responses with schema validation before anything reaches the UI.',
        'User authentication and persistent profiles on Firebase.',
        'Business comparison, saved ideas, search history and roadmap progress tracking.',
      ],
      decisionTitle: 'Turn unstructured AI output into validated, structured data.',
      decisionBody:
        'Every model response is validated against a schema before the app renders it. If the shape is wrong, the request is repaired and retried — the interface never has to guess what the model meant.',
      outcomes: [
        { value: '9', label: 'curated business opportunities' },
        { value: '12', label: 'application pages' },
        { value: '18', label: 'reusable components' },
      ],
    },
    {
      id: 'aurevia',
      collection: 'COLLECTION II — DIGITAL PRODUCTS',
      collectionSubtitle: 'Intelligent applications built around real-world problems.',
      collectionNumber: '02',
      title: 'Aurevia',
      summary:
        'A clinical workflow and patient record management system designed for small practices co-featuring appointment scheduling, prescription tracking, and encrypted diagnostic logs.',
      stack: 'React · Django REST Framework · PostgreSQL · Tailwind CSS',
      repoUrl: 'https://github.com/MDMuneerAhmed-creator/Aurevia',
      diagramType: 'aurevia',
      figureCaption:
        'Fig. 6 — Patient intake, triage queue, Django REST endpoints, and secure PostgreSQL record storage.',
      diagramStages: [
        {
          id: 'patient-intake',
          label: 'patient intake',
          sublabel: 'telemetry form',
          detail: 'Securely collects patient history, vital signs, and appointment reason.',
        },
        {
          id: 'triage-queue',
          label: 'triage queue',
          sublabel: 'priority sorting',
          detail: 'Sorts waiting patients by urgency and scheduled doctor availability.',
        },
        {
          id: 'drf-api',
          label: 'Django REST',
          sublabel: 'secure endpoints',
          detail: 'Django REST Framework processes clinical records with strict role-based access control.',
        },
        {
          id: 'secure-storage',
          label: 'PostgreSQL',
          sublabel: 'encrypted audit',
          detail: 'Stores patient diagnostic logs and prescriptions with encrypted relational integrity.',
        },
      ],
      problem:
        'Independent medical practices often rely on fragmented paperwork or sluggish legacy software that slows down patient intake and prescription tracking.',
      whatIBuilt: [
        'React administrative dashboard for appointment and triage management.',
        'Django REST Framework backend with secure role-based permissions.',
        'Encrypted PostgreSQL schema for patient health records and prescriptions.',
      ],
      decisionTitle: 'Security and speed in clinical workflows.',
      decisionBody:
        'Aurevia combines a responsive React interface with Django’s robust authentication and PostgreSQL encryption to protect patient data.',
      outcomes: [
        { value: '100%', label: 'role-restricted clinical access' },
        { value: 'Streamlined', label: 'patient intake and triage flow' },
      ],
    },
    {
      id: 'sign-language',
      collection: 'COLLECTION III — MACHINE INTELLIGENCE',
      collectionSubtitle: 'Perception, recognition and applied machine learning.',
      collectionNumber: '03',
      title: 'Sign Language Detection',
      summary:
        'A real-time computer vision system that classifies American Sign Language (ASL) hand gestures into textual output co-trained with deep convolutional neural networks.',
      stack: 'Python · OpenCV · TensorFlow · NumPy',
      repoUrl: 'https://github.com/MDMuneerAhmed-creator/sign-language-detection',
      liveUrl: 'https://sign-language-detection-chi.vercel.app',
      diagramType: 'signlang',
      figureCaption:
        'Fig. 7 — Webcam frame capture, landmark extraction, CNN classification, and text output streaming.',
      diagramStages: [
        {
          id: 'capture',
          label: 'webcam feed',
          sublabel: 'OpenCV capture',
          detail: 'Captures live video frames at 30fps for immediate preprocessing and normalization.',
        },
        {
          id: 'landmark',
          label: 'landmark',
          sublabel: 'coordinate extraction',
          detail: 'Extracts hand skeleton joint coordinates to isolate gesture shapes from backgrounds.',
        },
        {
          id: 'cnn-model',
          label: 'CNN classifier',
          sublabel: 'TensorFlow model',
          detail: 'Deep convolutional neural network classifies gesture matrices into corresponding letters and words.',
        },
        {
          id: 'text-stream',
          label: 'text output',
          sublabel: 'sentence stream',
          detail: 'Assembles classified tokens into coherent translated sentences displayed on screen.',
        },
      ],
      problem:
        'Communication barriers between sign language users and non-signers require robust, real-time automated translation tools.',
      whatIBuilt: [
        'Real-time video processing pipeline built with OpenCV.',
        'Hand landmark feature extraction and normalization.',
        'TensorFlow/Keras CNN classifier trained on ASL sign datasets.',
      ],
      decisionTitle: 'Edge-ready landmark extraction.',
      decisionBody:
        'By focusing on joint coordinate extraction rather than raw pixel convolutions alone, the classifier achieves high accuracy across lighting variations.',
      outcomes: [
        { value: '30 FPS', label: 'real-time inference speed' },
        { value: 'High', label: 'gesture classification accuracy' },
      ],
    },
    {
      id: 'traffic-detection',
      collection: 'COLLECTION III — MACHINE INTELLIGENCE',
      collectionSubtitle: 'Perception, recognition and applied machine learning.',
      collectionNumber: '03',
      title: 'Traffic Car Colour & Object Detection',
      summary:
        'A video analytics pipeline co-implemented with OpenCV and YOLO object detection to classify vehicle types, track movement trajectories, and analyze color distribution in urban traffic streams.',
      stack: 'Python · OpenCV · YOLOv8 · Pandas',
      repoUrl: 'https://github.com/MDMuneerAhmed-creator/traffic-car-colour---object-detection-model',
      diagramType: 'traffic',
      figureCaption:
        'Fig. 8 — Frame ingestion, YOLO bounding box detection, color histogram extraction, and trajectory logging.',
      diagramStages: [
        {
          id: 'stream-ingest',
          label: 'stream ingest',
          sublabel: 'video capture',
          detail: 'Ingests high-definition traffic camera footage for frame-by-frame analysis.',
        },
        {
          id: 'yolo-detect',
          label: 'YOLOv8',
          sublabel: 'object detection',
          detail: 'Detects and bounds vehicles (cars, buses, trucks, bikes) co-tracking movement trajectories.',
        },
        {
          id: 'color-extract',
          label: 'color extract',
          sublabel: 'histogram analysis',
          detail: 'Analyzes HSV color histograms within vehicle bounding boxes to classify car colors.',
        },
        {
          id: 'analytics-export',
          label: 'analytics',
          sublabel: 'Pandas export',
          detail: 'Aggregates vehicle count, speed estimation, and color demographics into structured CSV logs.',
        },
      ],
      problem:
        'Urban traffic monitoring requires automated telemetry on vehicle volume, type, and color composition without manual counting.',
      whatIBuilt: [
        'YOLOv8-based vehicle detection and bounding box tracker.',
        'HSV color space histogram analysis for accurate vehicle color classification.',
        'Pandas-powered analytics aggregation and CSV logging pipeline.',
      ],
      decisionTitle: 'Real-time multi-attribute detection.',
      decisionBody:
        'By combining YOLO object detection with HSV color histogram profiling, the pipeline extracts rich demographic telemetry from standard traffic cameras.',
      outcomes: [
        { value: 'Multi-class', label: 'vehicle and color classification' },
        { value: 'Automated', label: 'CSV traffic telemetry export' },
      ],
    },
  ],
  engineeringLead:
    'Intelligent systems, full-stack engineering and machine learning — each grounded in the work that proves it.',
  disciplines: [
    {
      id: 'ai-automation',
      title: 'AI automation',
      description: 'Three interconnected n8n workflows with human-in-the-loop approval.',
      reference: 'LeadOps AI',
    },
    {
      id: 'conv-ai',
      title: 'Conversational AI',
      description: 'Multi-turn conversational intent parser and database inventory integration.',
      reference: 'AI Restaurant Chatbot',
    },
    {
      id: 'gen-ai',
      title: 'Generative AI applications',
      description: 'Structured LLM output validation, ATS scoring and resume parsing.',
      reference: 'Buildora and Astha',
    },
    {
      id: 'fullstack',
      title: 'Full-stack engineering',
      description: 'React frontends, Node/Express and PostgreSQL backends with responsive UX.',
      reference: 'Astha and Feedo',
    },
    {
      id: 'backend-db',
      title: 'Backend and databases',
      description: 'PostgreSQL state, concurrency control and relational data management.',
      reference: 'LeadOps AI and Buildora',
    },
    {
      id: 'orchestration',
      title: 'Workflow orchestration',
      description: 'Fault-tolerant execution pipelines today; a distributed DAG engine planned.',
      reference: 'LeadOps AI',
    },
    {
      id: 'concurrency',
      title: 'Concurrency control',
      description: 'Advisory locks so two triggers never run the same job twice.',
      reference: 'LeadOps AI',
    },
    {
      id: 'ml',
      title: 'Machine learning',
      description: 'Convolutional neural networks trained on gesture datasets for real-time classification.',
      reference: 'Sign Language Detection',
    },
    {
      id: 'cv',
      title: 'Computer vision',
      description: 'YOLO object detection, bounding box tracking and HSV color histogram analysis.',
      reference: 'Traffic Object Detection',
    },
    {
      id: 'geospatial',
      title: 'Geospatial systems',
      description: 'Leaflet maps and spatial radius matching for real-time surplus food logistics.',
      reference: 'Feedo',
    },
    {
      id: 'doc-processing',
      title: 'Document processing',
      description: 'Automated resume parsing, text normalization and skill-gap extraction matrices.',
      reference: 'Astha',
    },
    {
      id: 'fundamentals',
      title: 'Engineering fundamentals',
      description: 'Data structures and algorithms, object-oriented programming, DBMS.',
      reference: 'Coursework',
    },
  ],
  experienceSubtitle: 'TrackFuture.ai · ELEVATE 2026',
  experienceSummary:
    'Editorial & Content Intern at TrackFuture.ai since September 2026, leading a team of 12 contributors; 9th place among 1,282 teams at the ELEVATE 2026 national hackathon; Microsoft, Oracle and MongoDB certified.',
  experienceStats: [
    { value: '9th', label: 'of 1,282 teams · ELEVATE 2026 National Hackathon' },
    { value: '12', label: 'contributors led · TrackFuture.ai' },
    { value: '3', label: 'professional certifications' },
  ],
  experienceItems: [
    {
      id: 'elevate-2026',
      title: 'ELEVATE 2026 National Hackathon',
      meta: '9th of 1,282 teams',
      description: 'National hackathon organized by IdeaKode.',
    },
    {
      id: 'certifications',
      title: 'Professional certifications',
      meta: '3',
      description:
        'Microsoft Fabric Data Engineer Associate (DP-700) · Oracle Agentic AI Foundations Associate (1Z0-1157-26) · MongoDB Associate Developer.',
    },
    {
      id: 'trackfuture',
      title: 'Editorial & Content Intern',
      meta: 'TrackFuture.ai · 2026–',
      description:
        'Leads and coordinates a team of 12 contributors; manages editorial workflows, task assignments and publication readiness; researches and reviews articles on AI and machine learning.',
    },
    {
      id: 'hackerrank',
      title: 'HackerRank Campus Ambassador',
      meta: '2026',
      description: 'Campus ambassador for HackerRank.',
    },
    {
      id: 'academic-excellence',
      title: 'Certificate of Appreciation for Academic Excellence',
      meta: 'SR University · 2025',
    },
  ],
  alsoOnline: [
    {
      title: 'LeadOps AI — GitHub repo',
      url: 'https://github.com/MDMuneerAhmed-creator/LeadOps-AI',
      description: 'Intelligent lead generation and outreach automation.',
      tag: 'n8n · Gemini · PostgreSQL',
      collection: 'COLLECTION I — INTELLIGENT SYSTEMS',
    },
    {
      title: 'AI Restaurant Chatbot — GitHub repo',
      url: 'https://github.com/MDMuneerAhmed-creator/AI-Restaurant-Chatbot-n8n',
      description: 'Conversational AI and restaurant ordering automation.',
      tag: 'Python · Gemini · Flask',
      collection: 'COLLECTION I — INTELLIGENT SYSTEMS',
    },
    {
      title: 'Astha — live demo',
      url: 'https://astha-gkeh.onrender.com',
      description: 'AI career development platform.',
      tag: 'React · Gemini',
      collection: 'COLLECTION II — DIGITAL PRODUCTS',
    },
    {
      title: 'Feedo — live demo',
      url: 'https://feedo-dvfo.onrender.com/login',
      description: 'Food redistribution platform.',
      tag: 'React · Leaflet',
      collection: 'COLLECTION II — DIGITAL PRODUCTS',
    },
    {
      title: 'Buildora — live demo',
      url: 'https://buildora3-0-2vhb.vercel.app',
      description: 'AI-powered business planning platform.',
      tag: 'React · Gemini',
      collection: 'COLLECTION II — DIGITAL PRODUCTS',
    },
    {
      title: 'Sign Language Detection — live demo',
      url: 'https://sign-language-detection-chi.vercel.app',
      description: 'Browser machine learning recognition.',
      tag: 'Python · TensorFlow',
      collection: 'COLLECTION III — MACHINE INTELLIGENCE',
    },
  ],
  chronologyRange: 'Warangal, Telangana, 2021 to 2027',
  chronology: [
    {
      year: '2021',
      items: [
        {
          title: "Secondary School Certificate, St. Ann's High School",
          detail: 'CGPA 10/10.',
        },
      ],
    },
    {
      year: '2023',
      items: [
        {
          title: 'Intermediate MPC, SR EDU Center',
          detail: 'CGPA 8.3/10.',
        },
      ],
    },
    {
      year: '2025',
      items: [
        {
          title: 'Certificate of Appreciation for Academic Excellence, SR University',
        },
      ],
    },
    {
      year: '2026',
      items: [
        {
          title: '9th place among 1,282 teams, ELEVATE National Hackathon',
          detail: 'Organized by IdeaKode.',
        },
        {
          title: 'HackerRank Campus Ambassador',
        },
        {
          title: 'Microsoft, Oracle and MongoDB professional certifications',
        },
        {
          title: 'September — Editorial & Content Intern, TrackFuture.ai',
          detail: 'Coordinating a 12-member team.',
        },
      ],
    },
    {
      year: '2027',
      items: [
        {
          title: 'B.Tech Computer Science Engineering, expected, SR University',
          detail: 'Current CGPA 8.2/10.',
        },
      ],
    },
  ],
  notesIntro:
    'Engineering notes planned. Nothing is published yet; these are the seven being written.',
  notes: [
    {
      id: 'note-human-gate',
      topic: 'Automation',
      status: 'Planned',
      title: 'Why automated systems still need human approval',
      excerpt:
        'Where judgment must stay out of the loop, and what a well-designed gate actually costs.',
      outline: [
        '1. Separate low-cost reversible stages (enrichment, scoring, drafting) from irreversible external side effects.',
        '2. Keep human operators focused on approval exceptions rather than manual data entry.',
        '3. Measure gate latency as part of end-to-end throughput.',
      ],
      keyTakeaway:
        'The best automation removes drudgery while reserving human judgment for actions with real reputational cost.',
    },
    {
      id: 'note-advisory-locks',
      topic: 'Workflow engineering',
      status: 'Planned',
      title: 'Preventing duplicate execution in automation workflows',
      excerpt:
        'Advisory locks, idempotency keys, and the state that keeps two triggers from running the same job twice.',
      outline: [
        '1. Webhook retries and overlapping cron ticks naturally produce concurrent triggers.',
        '2. PostgreSQL pg_advisory_lock serializes overlapping runs without external distributed lock daemons.',
        '3. Combining persistent run tables with idempotency keys guarantees at-most-once delivery.',
      ],
      keyTakeaway:
        'Concurrency safety starts with explicit database-level mutual exclusion before a single API call fires.',
    },
    {
      id: 'note-structured-llm',
      topic: 'Generative AI',
      status: 'Planned',
      title: 'Turning LLM responses into structured application data',
      excerpt:
        'Schema validation, repair loops, and why the UI should never parse raw model output.',
      outline: [
        '1. Treat LLM output as untrusted external input, never as guaranteed JSON.',
        '2. Validate against strict runtime schemas and run targeted repair retries on mismatch.',
        '3. Surface clean typed domain models to React components so rendering stays predictable.',
      ],
      keyTakeaway:
        'A repair-and-validate boundary turns probabilistic model text into dependable product state.',
    },
    {
      id: 'note-dag-engines',
      topic: 'Distributed systems',
      status: 'Planned',
      title: 'Designing fault-tolerant distributed workflow engines',
      excerpt:
        'DAG scheduling, task queues, asynchronous workers, and failure as a first-class case.',
      outline: [
        '1. Model pipelines as explicit directed acyclic graphs with checkpointed node state.',
        '2. Decouple trigger ingestion from async Redis-backed worker pools.',
        '3. Treat partial failures, retries, and dead-letter inspection as core primitives.',
      ],
      keyTakeaway:
        'Reliable orchestration assumes every step can fail mid-flight and designs recovery into the graph itself.',
    },
    {
      id: 'note-resume-analysis',
      topic: 'Document Intelligence',
      status: 'Planned',
      title: 'Building intelligent resume analysis systems',
      excerpt:
        'Parsing unstructured candidate resumes into structured telemetry for automated skill-gap evaluation.',
      outline: [
        '1. Extracting text hierarchies and contact telemetry from diverse PDF formats.',
        '2. Mapping candidate skills to target job descriptions via semantic embeddings.',
        '3. Generating actionable interview preparation roadmaps.',
      ],
      keyTakeaway:
        'Structured resume telemetry turns subjective candidate reviews into objective skill-gap insights.',
    },
    {
      id: 'note-browser-ml',
      topic: 'Machine Learning',
      status: 'Planned',
      title: 'Running machine learning models directly in the browser',
      excerpt:
        'Webcam inference, landmark extraction, and real-time client-side gesture classification.',
      outline: [
        '1. Capturing and normalizing video frames at 30fps using browser media APIs.',
        '2. Extracting skeletal joint coordinates to isolate shape features.',
        '3. Executing classification models locally with minimal latency.',
      ],
      keyTakeaway:
        'Client-side inference eliminates server roundtrips and enables responsive real-time accessibility tools.',
    },
    {
      id: 'note-multirole-apps',
      topic: 'System Architecture',
      status: 'Planned',
      title: 'Designing multi-role applications for real-world problems',
      excerpt:
        'Access control, donor-recipient logistics, and secure clinical workflow management.',
      outline: [
        '1. Enforcing role-based permissions across distinct user dashboards.',
        '2. Optimizing spatial radius queries for real-time asset matching.',
        '3. Maintaining audit trails for critical transactional workflows.',
      ],
      keyTakeaway:
        'Robust multi-role applications require strict permission boundaries and reliable transactional logging.',
    },
  ],
  statementLead:
    'I build intelligent software that turns complex problems into reliable, practical systems.',
  statementParagraphs: [
    'My work brings together software engineering, generative AI, intelligent automation and machine learning. From designing automated business workflows and AI-powered digital products to developing computer vision applications, I focus on building technology that addresses real-world problems.',
    'I am currently pursuing Computer Science Engineering at SR University, exploring distributed systems, backend architecture, concurrent execution and scalable AI applications.',
    'I believe intelligent software should be more than functional. It should be dependable, understandable, maintainable and genuinely useful.',
  ],
  contactHeadline: 'Have something worth engineering?',
  contactSubcopy:
    'Interested in software engineering, generative AI, intelligent automation and building reliable systems.',
  colophonLocation: 'Warangal, Telangana',
  year: '2026',
};
