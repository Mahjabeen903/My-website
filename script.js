/* ==========================================================================
   Mahjabeen — Academic Portfolio Data & Scripts
   Edit SITE_CONFIG below to update your details, links, stats, and projects.
   ========================================================================== */

const SITE_CONFIG = {
  profile: {
    name: "Mahjabeen",
    title: "BS Mathematics · CASPAM, Bahauddin Zakariya University, Multan",
    eyebrow: "Mathematics · Machine Learning · Optimization",
    university: "CASPAM, Bahauddin Zakariya University, Multan",
    cityCountry: "Multan, Pakistan",
    email: "mahjbeen6122@gmail.com",
    cvPdfUrl: "", // Optional: e.g. "assets/Mahjabeen_CV.pdf" (if blank, Print/Save PDF is used)
    formspreeAction: "", // Optional: e.g. "https://formspree.io/f/yourid"
    lastUpdated: "November 2026",
    researchStatement:
      "I use optimization, linear algebra, and machine learning to solve everyday problems through practical code. My focus connects clear mathematical ideas with working applications people can use.",
    shortBio:
      "I am pursuing a BS in Mathematics (7th Semester, 2023–2027) at the Centre for Advanced Studies in Pure & Applied Mathematics (CASPAM), Bahauddin Zakariya University, Multan, and have completed an internship in the Finance Department at MEPCO, Multan. I enjoy turning mathematical concepts into real-life software, machine learning models, and interactive tools."
  },

  socialLinks: [
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/mahjabeen-516b14294/" },
    { id: "github", label: "GitHub", url: "https://github.com/Mahjabeen903" }
  ],

  stats: [
    { value: "3.90/4.0", label: "CGPA" },
    { value: "11", label: "Core & 7th-sem courses" },
    { value: "17", label: "GitHub repositories" },
    { value: "4", label: "Verified AI credentials" },
    { value: "2027", label: "Expected graduation" }
  ],

  highlights: [
    {
      kicker: "01 · Mathematical Focus",
      title: "From math concepts to working software",
      description:
        "Using optimization, linear algebra, and probability in clear, practical projects.",
      ctaLabel: "Open Project Lab",
      ctaPage: "lab/index.html",
      illustration: "optimization"
    },
    {
      kicker: "02 · Featured GitHub Project",
      title: "Examora — AI Exam & Analytics Platform",
      description:
        "Built an AI-powered online examination platform featuring dual portals, timed assessments, an AI tutor, voice support, and result summaries.",
      ctaLabel: "View all projects",
      ctaPage: "projects.html",
      illustration: "network"
    },
    {
      kicker: "03 · Project Lab",
      title: "Interactive simulations built directly in the browser",
      description:
        "Experiment with live Economic Order Quantity curves, demand smoothing forecasters, ordinary least squares regression, and Monte Carlo convergence in pure vanilla JavaScript.",
      ctaLabel: "Open Project Lab",
      ctaPage: "lab/index.html",
      illustration: "lab"
    },
    {
      kicker: "04 · Academic Foundation",
      title: "Strong grounding in proof, computation, and data",
      description:
        "Combining BS Mathematics coursework—linear algebra, probability, optimization, and machine learning—with Python, NumPy, and scikit-learn.",
      ctaLabel: "Explore coursework",
      ctaPage: "courses.html",
      illustration: "matrix"
    },
    {
      kicker: "05 · Practical Experience",
      title: "Finance Department Internship at MEPCO, Multan",
      description:
        "Completed an internship in the Finance Department at Multan Electric Power Company (MEPCO), Multan, gaining hands-on exposure to organizational finance workflows.",
      ctaLabel: "View Curriculum Vitae",
      ctaPage: "cv.html",
      illustration: "analytics"
    },
    {
      kicker: "06 · Real-World Goal",
      title: "Using mathematics through real-life projects",
      description:
        "Applying mathematical foundations to build practical software, ML models, and everyday problem-solving tools.",
      ctaLabel: "Explore projects",
      ctaPage: "projects.html",
      illustration: "compass"
    }
  ],

  areasOfInterest: [
    {
      number: "01",
      title: "Optimization Theory",
      description:
        "Finding optimal solutions under real-world limits like cost, time, and capacity.",
      topics: "Linear programming · Convex analysis · Gradient descent · Inventory models",
      plainExplanation:
        "Optimization helps answer practical questions: given limited time, budget, or resources, what is the best possible choice?",
      diagram: "optimization"
    },
    {
      number: "02",
      title: "Linear Algebra & Numerical Methods",
      description:
        "Vectors, matrices, eigenvalues, and stable step-by-step computing methods.",
      topics: "Matrices · Eigenvalues · Iterative solvers · Numerical accuracy",
      plainExplanation:
        "Behind almost every modern computation sits a matrix problem. Linear algebra and numerical methods make those calculations fast and reliable.",
      diagram: "matrix"
    },
    {
      number: "03",
      title: "Machine Learning & Generative AI",
      description:
        "Training supervised models, evaluating predictions, and building helpful AI tools.",
      topics: "Regression · Random Forest · Neural networks · Generative AI",
      plainExplanation:
        "Machine learning connects calculus, linear algebra, and probability to build tools that learn patterns from data.",
      diagram: "learning"
    },
    {
      number: "04",
      title: "Applied Mathematics & Practical AI",
      description:
        "Forecasting, data modeling, and turning equations into working browser and Python apps.",
      topics: "Time-series smoothing · Inventory math · Regression · Real-world apps",
      plainExplanation:
        "Applied mathematics turns formulas into practical tools—from demand forecasting to interactive web calculators.",
      diagram: "analytics"
    }
  ],

  skillsMarquee: [
    "Linear Algebra",
    "Calculus",
    "Probability & Statistics",
    "Optimization Theory",
    "Game Theory",
    "Cryptography",
    "Real Analysis",
    "Numerical Methods",
    "Supervised Learning",
    "Neural Networks",
    "LLMs & RAG",
    "Model Evaluation",
    "Python",
    "NumPy",
    "Pandas",
    "scikit-learn",
    "PyTorch",
    "SQL",
    "Git",
    "LaTeX"
  ],

  projects: [
    {
      title: "SnapSolve — AI Math Tutor with Step-by-Step Solutions",
      category: "Machine Learning",
      year: "2026",
      summary:
        "Intelligent math tutor that solves handwritten or printed math problems from photos, renders step-by-step KaTeX/LaTeX reasoning, highlights core intuition, and generates adaptive practice problems.",
      tech: ["TypeScript", "KaTeX / LaTeX", "Gemini API", "Express"],
      codeUrl: "https://github.com/Mahjabeen903/SnapSolve",
      reportUrl: "",
      featured: true
    },
    {
      title: "Examora — AI Exam & Analytics Platform",
      category: "Machine Learning",
      year: "2026",
      summary:
        "AI-powered online exam platform featuring educator and learner portals, timed exams, an AI tutor, read-aloud and voice answers, and result analytics.",
      tech: ["HTML", "JavaScript", "AI Tutor", "Analytics"],
      codeUrl: "https://github.com/Mahjabeen903/Examora",
      reportUrl: "",
      featured: true
    },
    {
      title: "Madadgar AI — Live Disaster Relief Dashboard",
      category: "Analytics",
      year: "2026",
      summary:
        "Frontend Lead on a team-built disaster relief transparency platform; designed and deployed the public live dashboard reading Firebase Firestore delivery logs, map views, and verification stats.",
      tech: ["HTML", "JavaScript", "Firebase Firestore", "Vercel"],
      codeUrl: "https://github.com/Mahjabeen903/madadgar-ai",
      reportUrl: "",
      featured: true
    },
    {
      title: "Telecom Customer Churn Prediction",
      category: "Analytics",
      year: "2026",
      summary:
        "Supervised machine learning classification workflow predicting telecom customer churn across service providers.",
      tech: ["Python", "Classification", "Machine Learning"],
      codeUrl: "https://github.com/Mahjabeen903/Telecom-Customer-Churn-prediction",
      reportUrl: "",
      featured: false
    },
    {
      title: "Interactive Mathematical Models (Project Lab)",
      category: "Optimization",
      year: "2026",
      summary:
        "Browser-based vanilla JavaScript implementations of EOQ & reorder-point analysis, demand smoothing, OLS linear regression, and Monte Carlo pi convergence.",
      tech: ["Vanilla JS", "HTML5 Canvas", "Mathematical Modeling"],
      codeUrl: "lab/index.html",
      reportUrl: "lab/index.html",
      featured: false,
      isInternal: true
    }
  ],

  artifacts: [
    {
      title: "Stockwise — FMCG Inventory Forecasting & Intelligence",
      category: "Analytics & Dashboards",
      date: "2026",
      summary:
        "Interactive FMCG demand forecasting and inventory replenishment app featuring Random Forest stockout-risk prediction, 90-day safety-stock policy simulation, a shock-testing what-if lab, and CSV/PDF sales-sheet import.",
      tech: ["HTML", "JavaScript", "Random Forest", "Inventory Policy"],
      actionLabel: "Open Live App",
      url: "https://mahjabeen903.github.io/FMCG-Inventory-Forecasting/",
      repoUrl: "https://github.com/Mahjabeen903/FMCG-Inventory-Forecasting",
      isInternal: false
    },
    {
      title: "SnapSolve — Photo Math OCR & LaTeX Step Tutor",
      category: "AI & Educational Apps",
      date: "2026",
      summary:
        "Full-stack TypeScript application extracting math problems from photos and producing KaTeX-rendered step-by-step explanations and adaptive practice exercises.",
      tech: ["TypeScript", "KaTeX", "@google/genai", "Express"],
      actionLabel: "GitHub Repository",
      url: "https://github.com/Mahjabeen903/SnapSolve",
      isInternal: false
    },
    {
      title: "Examora — Timed Assessment & Voice Exam System",
      category: "AI & Educational Apps",
      date: "2026",
      summary:
        "Interactive examination artifact supporting dual login portals, timed tests, voice answers, read-aloud accessibility, and automated score analytics.",
      tech: ["HTML", "JavaScript", "Voice API", "Analytics"],
      actionLabel: "GitHub Repository",
      url: "https://github.com/Mahjabeen903/Examora",
      isInternal: false
    },
    {
      title: "Madadgar AI — Live Firestore Relief Dashboard",
      category: "Analytics & Dashboards",
      date: "2026",
      summary:
        "Real-time humanitarian logistics artifact synchronizing Firebase Firestore delivery records with summary KPIs, duplicate/verification checks, and map views.",
      tech: ["HTML", "Firebase Firestore", "Live Data", "Maps"],
      actionLabel: "GitHub Repository",
      url: "https://github.com/Mahjabeen903/madadgar-ai",
      isInternal: false
    },
    {
      title: "EOQ & Reorder-Point Cost Curve Simulator",
      category: "Mathematical Models",
      date: "2026",
      summary:
        "Interactive inventory optimization artifact plotting ordering, holding, and total cost curves to locate the optimal order quantity Q* and reorder point.",
      tech: ["Vanilla JS", "HTML5 Canvas", "Inventory Theory"],
      actionLabel: "Launch Artifact",
      url: "lab/index.html#eoq-heading",
      isInternal: true
    },
    {
      title: "SMA & Exponential Smoothing Demand Forecaster",
      category: "Mathematical Models",
      date: "2026",
      summary:
        "Interactive time-series forecasting artifact comparing k-period moving averages against exponential smoothing with live RMSE diagnostics.",
      tech: ["Vanilla JS", "HTML5 Canvas", "Forecasting"],
      actionLabel: "Launch Artifact",
      url: "lab/index.html#fc-heading",
      isInternal: true
    },
    {
      title: "Ordinary Least Squares Regression Playground",
      category: "Mathematical Models",
      date: "2026",
      summary:
        "Interactive scatter-plot artifact allowing direct point placement and editing to observe slope, intercept, R², and residual changes in real time.",
      tech: ["Vanilla JS", "HTML5 Canvas", "Statistical Learning"],
      actionLabel: "Launch Artifact",
      url: "lab/index.html#reg-heading",
      isInternal: true
    },
    {
      title: "Monte Carlo π & Convergence Simulator",
      category: "Mathematical Models",
      date: "2026",
      summary:
        "Animated stochastic sampling simulation estimating π from quarter-circle hits and plotting empirical convergence error in real time.",
      tech: ["Vanilla JS", "HTML5 Canvas", "Probability"],
      actionLabel: "Launch Artifact",
      url: "lab/index.html#mc-heading",
      isInternal: true
    },
    {
      title: "Google AI Portfolio Artifacts (20+ Applied Workflows)",
      category: "AI & Educational Apps",
      date: "Jul 2026",
      summary:
        "Portfolio of 20+ structured AI artifacts spanning academic synthesis, data analysis, technical writing, and custom app building from the Google AI Professional Certificate.",
      tech: ["Prompt Engineering", "Data Analysis", "AI Workflows"],
      actionLabel: "View Credential",
      url: "certifications.html",
      isInternal: true
    }
  ],

  certificates: [
    {
      title: "Generative and Agentic AI Application Developer",
      badge: "Top Performer Certificate",
      issuer: "Pak Angels, iCodeGuru & Aspire Pakistan (NCEAC · HEC · PEC)",
      issuedTo: "Mahjabeen",
      date: "October 17, 2026",
      credentialId: "PAGAI-TP-1295",
      verifyUrl: "",
      verifyLabel: "",
      credentialPdf: "",
      isBadge: false,
      image: "assets/aistudio/hackathon_24163777.jpeg",
      description:
        "Awarded Top Performer recognition upon completing Pak Angels Generative & Agentic AI Training (Cohort 11, Aug–Oct 2026)."
    },
    {
      title: "Google AI Professional Certificate",
      badge: "Credly Verified Badge",
      issuer: "Google · Issued by Coursera",
      issuedTo: "Mahjabeen",
      date: "July 7, 2026",
      credentialId: "e5e8b976-5192-435d-b3b9-74edefe4fbd0 (Cert ID: 06232GEQ26GX)",
      verifyUrl: "https://www.credly.com/badges/e5e8b976-5192-435d-b3b9-74edefe4fbd0/public_url",
      verifyShortUrl: "https://www.credly.com/go/4yp8GIYF",
      credentialPdf: "assets/aistudio/GoogleAIProfessionalCertificate_Badge20261203-20-68qfon_5e9db148.pdf",
      isBadge: true,
      image: "assets/aistudio/google-ai-professional-certificate_b7519191.png",
      description:
        "Completed 8 courses demonstrating fluency in applying AI across brainstorming, research, communication, content creation, data analysis, and app building—delivering 20+ artifacts and a custom AI solution."
    },
    {
      title: "Programming Generative AI",
      badge: "Credly Verified Badge",
      issuer: "Pearson Enterprise Learning and Skills · Issued by Coursera",
      issuedTo: "Mahjabeen",
      date: "July 16, 2026",
      credentialId: "bd9bde1a-afc9-47d4-ad56-ecbd3cbf38e9 (Cert ID: UTZ7XLOW50RR)",
      verifyUrl: "https://www.credly.com/badges/bd9bde1a-afc9-47d4-ad56-ecbd3cbf38e9/public_url",
      verifyShortUrl: "https://www.credly.com/go/403MsAgG",
      credentialPdf: "assets/aistudio/ProgrammingGenerativeAI_Badge20261203-20-v1t13b_aeedbc2b.pdf",
      isBadge: true,
      image: "assets/aistudio/programming-generative-ai_6bc72f78.png",
      description:
        "Mastered building multimodal generative AI systems with PyTorch and Hugging Face, covering neural network training, text-to-image generation, and fine-tuning pre-trained generative models."
    },
    {
      title: "Google AI Fundamentals",
      badge: "Credly Verified Badge",
      issuer: "Google · Issued by Coursera",
      issuedTo: "Mahjabeen",
      date: "July 7, 2026",
      credentialId: "22061def-aeaa-48d9-9ef7-137b8798c103",
      verifyUrl: "https://www.credly.com/badges/22061def-aeaa-48d9-9ef7-137b8798c103/public_url",
      verifyShortUrl: "https://www.credly.com/go/LxeFcBxo",
      credentialPdf: "assets/aistudio/GoogleAIFundamentals_Badge20261203-20-anloz2_1d2339a4.pdf",
      isBadge: true,
      image: "assets/aistudio/google-ai-fundamentals_b330c6bb.png",
      description:
        "Adopted an AI-as-a-Collaborator workflow, mastered structured prompting techniques, and applied the ACT framework (Ask, Check, Tell) to evaluate AI outputs for accuracy, bias, and privacy."
    }
  ],

  learningTimeline: [
    {
      date: "2023 – 2027",
      title: "BS Mathematics (7th Semester)",
      organization: "CASPAM, Bahauddin Zakariya University, Multan",
      description:
        "Coursework spanning Fundamentals of Machine Learning, Generative AI, Optimization Theory, Game Theory, Cryptography, and core pure & applied mathematics."
    },
    {
      date: "Oct 17, 2026",
      title: "Generative and Agentic AI Application Developer (Top Performer)",
      organization: "Pak Angels · iCodeGuru · Aspire Pakistan (ID: PAGAI-TP-1295)",
      description:
        "Awarded Top Performer upon completing Cohort 11 intensive training (Aug–Oct 2026) in generative and agentic AI application development."
    },
    {
      date: "Jul 16, 2026",
      title: "Programming Generative AI (Credly Verified Badge)",
      organization: "Pearson Enterprise Learning and Skills via Coursera",
      description:
        "Built multimodal generative models using PyTorch and Hugging Face, including text-to-image generation and fine-tuning large pre-trained models."
    },
    {
      date: "Jul 7, 2026",
      title: "Google AI Professional Certificate & AI Fundamentals (Credly Verified)",
      organization: "Google via Coursera",
      description:
        "Completed applied AI courses spanning AI fundamentals, prompting with the ACT framework, data analysis, and custom AI app building with 20+ portfolio artifacts."
    }
  ],

  experience: [
    {
      role: "Finance Department Intern",
      organization: "Multan Electric Power Company (MEPCO), Multan",
      location: "Multan, Pakistan",
      summary:
        "Completed an internship in the Finance Department at MEPCO Multan, gaining practical exposure to institutional financial operations and quantitative workflows."
    }
  ],

  goals: {
    heading: "Applying mathematics to real-life projects",
    paragraphs: [
      "My goal after completing my BS in Mathematics in 2027 is to use mathematical thinking directly in real life—building practical software, machine learning, and data-driven projects that solve concrete problems.",
      "Rather than keeping linear algebra, probability, and optimization confined to textbooks, I want to turn those ideas into working applications—from smart study tools and forecasting models to real-time web systems people can actually use."
    ],
    pillars: [
      {
        title: "Real-Life Applications",
        detail: "Turn mathematical concepts into practical tools and working web applications."
      },
      {
        title: "Clear Modeling & Code",
        detail: "Pair solid mathematical intuition with clean, well-tested Python and JavaScript code."
      },
      {
        title: "Continuous Building",
        detail: "Keep growing through hands-on optimization, data, and AI engineering projects."
      }
    ]
  },

  courses: [
    {
      code: "7th Sem",
      title: "Fundamentals of Machine Learning",
      domain: "Machine Learning & AI",
      skills: "Supervised & unsupervised learning, Regression, KNN, Decision Trees, Random Forest, Python",
      grade: "In Progress · Dr. Imran Javed"
    },
    {
      code: "7th Sem",
      title: "Generative AI",
      domain: "Machine Learning & AI",
      skills: "Large Language Models, prompt engineering, RAG workflows, PyTorch, AI app building",
      grade: "In Progress · Dr. Fiza Zafar"
    },
    {
      code: "7th Sem",
      title: "Optimization Theory",
      domain: "Applied Mathematics",
      skills: "Linear programming, simplex method, convex sets, KKT conditions, gradient descent",
      grade: "In Progress · Dr. Muhammad Ashraf"
    },
    {
      code: "7th Sem",
      title: "Game Theory",
      domain: "Applied Mathematics",
      skills: "Payoff matrices, dominant strategies, Nash equilibrium, strategic modeling",
      grade: "In Progress"
    },
    {
      code: "7th Sem",
      title: "Cryptography",
      domain: "Computing & Security",
      skills: "Modular arithmetic, prime numbers, classical & modern ciphers, RSA encryption",
      grade: "In Progress"
    },
    {
      code: "Core BS",
      title: "Linear Algebra",
      domain: "Core Mathematics",
      skills: "Vector spaces, matrices, eigenvalues, diagonalization, inner products",
      grade: "Completed"
    },
    {
      code: "Core BS",
      title: "Calculus & Multivariable Analysis",
      domain: "Core Mathematics",
      skills: "Limits, derivatives, integrals, gradients, Taylor series",
      grade: "Completed"
    },
    {
      code: "Core BS",
      title: "Probability & Statistics",
      domain: "Core Mathematics",
      skills: "Probability distributions, expectation, variance, Bayes' theorem, hypothesis testing",
      grade: "Completed"
    },
    {
      code: "Core BS",
      title: "Real Analysis",
      domain: "Core Mathematics",
      skills: "Sequences, series, continuity, integration, mathematical proofs",
      grade: "Completed"
    },
    {
      code: "Core BS",
      title: "Differential Equations",
      domain: "Core Mathematics",
      skills: "ODEs, PDEs, stability analysis, boundary value problems",
      grade: "Completed"
    },
    {
      code: "Core BS",
      title: "Numerical Methods",
      domain: "Computing & Security",
      skills: "Root finding, interpolation, numerical integration, MATLAB & Python",
      grade: "Completed"
    }
  ]
};

/* ==========================================================================
   Core Helpers & Shared Shell Rendering
   ========================================================================== */

(function () {
  const BASE = document.body.dataset.base || "";
  const CURRENT_PAGE = document.body.dataset.page || "home";
  const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resolvePath(pagePath) {
    if (!pagePath) return "#";
    if (
      pagePath.startsWith("http") ||
      pagePath.startsWith("mailto:") ||
      pagePath.startsWith("[") ||
      pagePath === "#"
    ) {
      return pagePath;
    }
    return BASE + pagePath;
  }

  function isPlaceholderUrl(url) {
    return !url || url.startsWith("[") || url === "#";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSocialIcon(id) {
    const icons = {
      linkedin:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3"/></svg>',
      github:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>'
    };
    return icons[id] || "";
  }

  function getDiagramSvg(key) {
    const diagrams = {
      optimization: `
        <svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Convex bowl and minimum point diagram">
          <path d="M24 152 H256 M36 164 V20" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.4"/>
          <path d="M48 36 Q140 198 232 36" fill="none" stroke="var(--accent)" stroke-width="2.6"/>
          <path d="M78 116 L202 116" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="4 4" stroke-width="1.4"/>
          <circle cx="140" cy="117" r="6" fill="var(--accent)"/>
          <text x="150" y="136" fill="currentColor" font-size="11" font-family="JetBrains Mono, monospace">x* = argmin f(x)</text>
          <text x="196" y="34" fill="currentColor" fill-opacity="0.65" font-size="11" font-family="Plus Jakarta Sans, sans-serif">Convex f(x)</text>
        </svg>`,
      network: `
        <svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Graph network nodes and weighted edges">
          <g stroke="currentColor" stroke-opacity="0.3" stroke-width="1.6">
            <line x1="56" y1="90" x2="128" y2="42"/>
            <line x1="56" y1="90" x2="128" y2="138"/>
            <line x1="128" y1="42" x2="220" y2="62"/>
            <line x1="128" y1="138" x2="220" y2="122"/>
            <line x1="128" y1="42" x2="128" y2="138"/>
            <line x1="128" y1="42" x2="220" y2="122"/>
          </g>
          <line x1="56" y1="90" x2="128" y2="42" stroke="var(--accent)" stroke-width="2.6"/>
          <line x1="128" y1="42" x2="220" y2="62" stroke="var(--accent)" stroke-width="2.6"/>
          <circle cx="56" cy="90" r="10" fill="var(--bg-navy)" stroke="var(--accent)" stroke-width="2"/>
          <circle cx="128" cy="42" r="10" fill="var(--accent)"/>
          <circle cx="128" cy="138" r="9" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2"/>
          <circle cx="220" cy="62" r="10" fill="var(--bg-navy)" stroke="var(--accent)" stroke-width="2"/>
          <circle cx="220" cy="122" r="9" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2"/>
        </svg>`,
      lab: `
        <svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Interactive scatter plot and fitted line">
          <path d="M28 150 H254 M38 158 V24" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.4"/>
          <line x1="48" y1="132" x2="236" y2="42" stroke="var(--accent)" stroke-width="2.5"/>
          <circle cx="64" cy="120" r="4.5" fill="currentColor"/>
          <circle cx="96" cy="112" r="4.5" fill="currentColor"/>
          <circle cx="126" cy="88" r="4.5" fill="currentColor"/>
          <circle cx="158" cy="82" r="4.5" fill="currentColor"/>
          <circle cx="190" cy="60" r="4.5" fill="currentColor"/>
          <circle cx="220" cy="52" r="4.5" fill="currentColor"/>
        </svg>`,
      matrix: `
        <svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Matrix factorization A equals U Sigma V transpose">
          <rect x="26" y="42" width="52" height="96" rx="4" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.8"/>
          <text x="52" y="95" text-anchor="middle" fill="currentColor" font-size="16" font-family="Fraunces, serif">A</text>
          <text x="94" y="95" text-anchor="middle" fill="currentColor" font-size="16">=</text>
          <rect x="110" y="42" width="38" height="96" rx="4" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="129" y="95" text-anchor="middle" fill="var(--accent)" font-size="15" font-family="Fraunces, serif">U</text>
          <rect x="158" y="54" width="44" height="44" rx="4" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.8"/>
          <line x1="164" y1="60" x2="196" y2="92" stroke="var(--accent)" stroke-width="2"/>
          <rect x="212" y="54" width="44" height="44" rx="4" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.8"/>
          <text x="234" y="81" text-anchor="middle" fill="currentColor" font-size="14" font-family="Fraunces, serif">Vᵀ</text>
        </svg>`,
      learning: `
        <svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Loss minimization curve and generalization boundary">
          <path d="M28 148 H254 M38 156 V24" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.4"/>
          <path d="M46 36 C78 122, 148 134, 240 136" fill="none" stroke="currentColor" stroke-width="2.2"/>
          <path d="M46 48 C82 110, 140 94, 240 112" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5 4"/>
          <text x="160" y="94" fill="var(--accent)" font-size="11" font-family="Plus Jakarta Sans, sans-serif">Validation</text>
          <text x="166" y="128" fill="currentColor" fill-opacity="0.7" font-size="11" font-family="Plus Jakarta Sans, sans-serif">Training</text>
        </svg>`,
      analytics: `
        <svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="EOQ total cost trade-off curve">
          <path d="M28 148 H254 M38 156 V24" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.4"/>
          <path d="M52 40 Q122 126 236 138" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.6"/>
          <line x1="48" y1="142" x2="236" y2="54" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.6"/>
          <path d="M56 30 Q124 128 236 42" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
          <circle cx="136" cy="96" r="5" fill="var(--accent)"/>
          <text x="128" y="164" fill="currentColor" font-size="11" font-family="JetBrains Mono, monospace">Q*</text>
        </svg>`,
      compass: `
        <svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Academic trajectory and compass geometry">
          <circle cx="140" cy="90" r="58" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.5"/>
          <circle cx="140" cy="90" r="42" fill="none" stroke="var(--accent)" stroke-opacity="0.45" stroke-dasharray="4 4" stroke-width="1.5"/>
          <polygon points="140,42 152,90 140,138 128,90" fill="none" stroke="var(--accent)" stroke-width="2"/>
          <polygon points="140,42 152,90 128,90" fill="var(--accent)" fill-opacity="0.85"/>
          <circle cx="140" cy="90" r="4" fill="var(--bg-surface)"/>
        </svg>`
    };
    return diagrams[key] || diagrams.optimization;
  }

  /* ========================================================================
     Theme Toggle (Light / Dark)
     ======================================================================== */

  const THEME_STORAGE_KEY = "mahjabeen_theme_preference";

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML = isDark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    }
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
  }

  applyTheme(getPreferredTheme());

  /* ========================================================================
     Render Shared Header, Utility Bar & Footer
     ======================================================================== */

  function renderHeaderAndFooter() {
    const headerHost = document.getElementById("site-header-host");
    if (headerHost) {
      const isLearning = CURRENT_PAGE === "courses" || CURRENT_PAGE === "certifications";

      const socialHtml = SITE_CONFIG.socialLinks
        .map((item) => {
          const href = isPlaceholderUrl(item.url) ? resolvePath("contact.html") : item.url;
          const externalAttrs = isPlaceholderUrl(item.url)
            ? `title="${escapeHtml(item.label)} — add URL in script.js"`
            : `target="_blank" rel="noopener noreferrer"`;
          return `<a class="utility-icon-link" href="${escapeHtml(href)}" ${externalAttrs} aria-label="${escapeHtml(item.label)}">
            ${getSocialIcon(item.id)}
            <span>${escapeHtml(item.label)}</span>
          </a>`;
        })
        .join("");

      headerHost.innerHTML = `
        <div class="utility-bar">
          <div class="container utility-bar__inner">
            <span class="utility-bar__note">${escapeHtml(SITE_CONFIG.profile.title)}</span>
            <div class="utility-bar__links" aria-label="Academic profiles">${socialHtml}</div>
          </div>
        </div>
        <header class="site-header">
          <div class="container nav-bar">
            <a class="brand-wordmark" href="${resolvePath("index.html")}">${escapeHtml(SITE_CONFIG.profile.name)}</a>
            <nav class="nav-desktop" aria-label="Primary navigation">
              <a class="nav-link" href="${resolvePath("index.html")}" ${CURRENT_PAGE === "home" ? 'aria-current="page"' : ""}>Home</a>
              <a class="nav-link" href="${resolvePath("cv.html")}" ${CURRENT_PAGE === "cv" ? 'aria-current="page"' : ""}>CV</a>
              <a class="nav-link" href="${resolvePath("projects.html")}" ${CURRENT_PAGE === "projects" ? 'aria-current="page"' : ""}>Projects</a>
              <div class="nav-item" data-dropdown>
                <button class="nav-trigger" type="button" aria-expanded="false" data-active="${isLearning}">
                  Learning
                  <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div class="nav-dropdown" role="menu">
                  <a href="${resolvePath("courses.html")}" role="menuitem" ${CURRENT_PAGE === "courses" ? 'aria-current="page"' : ""}>Courses</a>
                  <a href="${resolvePath("certifications.html")}" role="menuitem" ${CURRENT_PAGE === "certifications" ? 'aria-current="page"' : ""}>Certifications</a>
                </div>
              </div>
              <a class="nav-link" href="${resolvePath("lab/index.html")}" ${CURRENT_PAGE === "lab" ? 'aria-current="page"' : ""}>Project Lab</a>
              <a class="nav-link" href="${resolvePath("artifacts.html")}" ${CURRENT_PAGE === "artifacts" ? 'aria-current="page"' : ""}>Artifacts</a>
              <a class="nav-link" href="${resolvePath("contact.html")}" ${CURRENT_PAGE === "contact" ? 'aria-current="page"' : ""}>Contact</a>
            </nav>
            <div class="nav-actions">
              <button id="theme-toggle-btn" class="theme-toggle" type="button" aria-label="Toggle color theme" aria-pressed="false"></button>
              <button id="mobile-menu-btn" class="mobile-menu-btn" type="button" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Open navigation menu">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
              </button>
            </div>
          </div>
          <div id="mobile-drawer" class="mobile-drawer" hidden>
            <ul class="mobile-nav-list">
              <li><a href="${resolvePath("index.html")}" ${CURRENT_PAGE === "home" ? 'aria-current="page"' : ""}>Home</a></li>
              <li><a href="${resolvePath("cv.html")}" ${CURRENT_PAGE === "cv" ? 'aria-current="page"' : ""}>Curriculum Vitae</a></li>
              <li class="mobile-nav-group-label">Learning</li>
              <li><a href="${resolvePath("courses.html")}" ${CURRENT_PAGE === "courses" ? 'aria-current="page"' : ""}>Courses</a></li>
              <li><a href="${resolvePath("certifications.html")}" ${CURRENT_PAGE === "certifications" ? 'aria-current="page"' : ""}>Certifications</a></li>
              <li class="mobile-nav-group-label">Projects &amp; Simulations</li>
              <li><a href="${resolvePath("projects.html")}" ${CURRENT_PAGE === "projects" ? 'aria-current="page"' : ""}>Projects</a></li>
              <li><a href="${resolvePath("lab/index.html")}" ${CURRENT_PAGE === "lab" ? 'aria-current="page"' : ""}>Project Lab</a></li>
              <li><a href="${resolvePath("artifacts.html")}" ${CURRENT_PAGE === "artifacts" ? 'aria-current="page"' : ""}>Artifacts</a></li>
              <li><a href="${resolvePath("contact.html")}" ${CURRENT_PAGE === "contact" ? 'aria-current="page"' : ""}>Contact</a></li>
            </ul>
            <div class="mobile-social-row">
              ${SITE_CONFIG.socialLinks
                .map((s) => {
                  const href = isPlaceholderUrl(s.url) ? resolvePath("contact.html") : s.url;
                  return `<a href="${escapeHtml(href)}">${escapeHtml(s.label)}</a>`;
                })
                .join("")}
            </div>
          </div>
        </header>
      `;

      applyTheme(document.documentElement.getAttribute("data-theme") || getPreferredTheme());

      document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_STORAGE_KEY, next);
        applyTheme(next);
      });

      const mobileBtn = document.getElementById("mobile-menu-btn");
      const mobileDrawer = document.getElementById("mobile-drawer");
      mobileBtn?.addEventListener("click", () => {
        const isOpen = mobileDrawer.classList.toggle("is-open");
        mobileDrawer.hidden = !isOpen;
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });

      const dropdownItems = Array.from(headerHost.querySelectorAll("[data-dropdown]"));
      dropdownItems.forEach((item) => {
        const trigger = item.querySelector(".nav-trigger");
        trigger?.addEventListener("click", (e) => {
          e.stopPropagation();
          const willOpen = !item.classList.contains("is-open");
          dropdownItems.forEach((other) => {
            other.classList.remove("is-open");
            other.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
          });
          if (willOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
          }
        });
      });

      document.addEventListener("click", (e) => {
        if (!headerHost.contains(e.target)) {
          dropdownItems.forEach((item) => {
            item.classList.remove("is-open");
            item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
          });
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          dropdownItems.forEach((item) => {
            item.classList.remove("is-open");
            item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
          });
          if (mobileDrawer?.classList.contains("is-open")) {
            mobileDrawer.classList.remove("is-open");
            mobileDrawer.hidden = true;
            mobileBtn?.setAttribute("aria-expanded", "false");
            mobileBtn?.focus();
          }
        }
      });
    }

    const footerHost = document.getElementById("site-footer-host");
    if (footerHost) {
      const profileLinksHtml = SITE_CONFIG.socialLinks
        .map((s) => {
          const href = isPlaceholderUrl(s.url) ? resolvePath("contact.html") : s.url;
          const externalAttrs = isPlaceholderUrl(s.url) ? "" : 'target="_blank" rel="noopener noreferrer"';
          return `<li><a href="${escapeHtml(href)}" ${externalAttrs}>${escapeHtml(s.label)}</a></li>`;
        })
        .join("");

      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <div class="footer-brand">${escapeHtml(SITE_CONFIG.profile.name)}</div>
                <p class="footer-summary">
                  ${escapeHtml(SITE_CONFIG.profile.title)}. Applying mathematics, optimization, and machine learning to practical real-life projects.
                </p>
              </div>
              <div>
                <h2 class="footer-col-title">Navigation</h2>
                <ul class="footer-links">
                  <li><a href="${resolvePath("cv.html")}">Curriculum Vitae</a></li>
                  <li><a href="${resolvePath("projects.html")}">Projects</a></li>
                  <li><a href="${resolvePath("courses.html")}">Courses</a></li>
                  <li><a href="${resolvePath("certifications.html")}">Certifications</a></li>
                  <li><a href="${resolvePath("lab/index.html")}">Project Lab</a></li>
                  <li><a href="${resolvePath("artifacts.html")}">Artifacts</a></li>
                  <li><a href="${resolvePath("contact.html")}">Contact</a></li>
                </ul>
              </div>
              <div>
                <h2 class="footer-col-title">Academic Profiles</h2>
                <ul class="footer-links">
                  ${profileLinksHtml}
                  <li><a href="${resolvePath("contact.html")}">${escapeHtml(SITE_CONFIG.profile.email)}</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>&copy; <span id="footer-year">2026</span> ${escapeHtml(SITE_CONFIG.profile.name)}. Built with plain HTML, CSS, and vanilla JavaScript.</span>
              <span>Last updated: ${escapeHtml(SITE_CONFIG.profile.lastUpdated)}</span>
            </div>
          </div>
        </footer>
      `;
    }
  }

  /* ========================================================================
     Scroll Reveal Observer
     ======================================================================== */

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    items.forEach((el, idx) => {
      el.style.setProperty("--reveal-delay", `${(idx % 4) * 70}ms`);
    });
    if (PREFERS_REDUCED_MOTION || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     Home Page Hydrators, Animations & Hero Simulation
     ======================================================================== */

  function initHomePage() {
    const heroEyebrow = document.getElementById("hero-eyebrow");
    const heroName = document.getElementById("hero-name");
    const heroTitle = document.getElementById("hero-title");
    const heroStatement = document.getElementById("hero-statement");
    const cvBtn = document.getElementById("hero-cv-btn");

    if (heroEyebrow) heroEyebrow.textContent = SITE_CONFIG.profile.eyebrow;
    if (heroName) heroName.textContent = SITE_CONFIG.profile.name;
    if (heroTitle) heroTitle.textContent = SITE_CONFIG.profile.title;
    if (heroStatement) heroStatement.textContent = SITE_CONFIG.profile.researchStatement;
    if (cvBtn && SITE_CONFIG.profile.cvPdfUrl) {
      cvBtn.href = SITE_CONFIG.profile.cvPdfUrl;
      cvBtn.setAttribute("download", "");
    }

    const statsGrid = document.getElementById("home-stats-grid");
    if (statsGrid) {
      statsGrid.innerHTML = SITE_CONFIG.stats
        .map(
          (stat) => `
          <article class="stat-card reveal">
            <div class="stat-card__value tabular-nums" data-stat-value="${escapeHtml(stat.value)}">${escapeHtml(stat.value)}</div>
            <div class="stat-card__label">${escapeHtml(stat.label)}</div>
          </article>
        `
        )
        .join("");
      animateStatCounters(statsGrid);
    }

    initHeroSimulation();

    // Highlights Carousel
    const track = document.getElementById("highlights-track");
    const dotsWrap = document.getElementById("highlights-dots");
    const counter = document.getElementById("highlights-counter");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const pauseBtn = document.getElementById("carousel-pause");

    if (track && dotsWrap) {
      track.innerHTML = SITE_CONFIG.highlights
        .map(
          (slide) => `
          <article class="carousel-slide">
            <div>
              <div class="carousel-slide__meta">${escapeHtml(slide.kicker)}</div>
              <h3 class="carousel-slide__title">${escapeHtml(slide.title)}</h3>
              <p class="carousel-slide__desc">${escapeHtml(slide.description)}</p>
              <a class="btn btn--secondary" href="${resolvePath(slide.ctaPage)}">${escapeHtml(slide.ctaLabel)} &rarr;</a>
            </div>
            <div class="carousel-slide__visual">
              ${getDiagramSvg(slide.illustration)}
            </div>
          </article>
        `
        )
        .join("");

      dotsWrap.innerHTML = SITE_CONFIG.highlights
        .map(
          (_, idx) =>
            `<button class="carousel-dot" type="button" role="tab" aria-selected="${idx === 0}" aria-label="Show slide ${idx + 1} of ${SITE_CONFIG.highlights.length}" data-slide="${idx}"></button>`
        )
        .join("");

      let activeIndex = 0;
      let isPaused = PREFERS_REDUCED_MOTION;
      let timerId = null;

      function updateCarousel(index) {
        const total = SITE_CONFIG.highlights.length;
        activeIndex = ((index % total) + total) % total;
        track.style.transform = `translateX(-${activeIndex * 100}%)`;
        if (counter) {
          counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
        }
        dotsWrap.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
          dot.setAttribute("aria-selected", String(idx === activeIndex));
        });
      }

      function stopTimer() {
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
      }

      function startTimer() {
        stopTimer();
        if (!isPaused && !PREFERS_REDUCED_MOTION) {
          timerId = setInterval(() => updateCarousel(activeIndex + 1), 6000);
        }
      }

      function syncPauseButton() {
        if (!pauseBtn) return;
        pauseBtn.setAttribute("aria-pressed", String(isPaused));
        pauseBtn.textContent = isPaused ? "Play" : "Pause";
      }

      prevBtn?.addEventListener("click", () => {
        updateCarousel(activeIndex - 1);
        startTimer();
      });

      nextBtn?.addEventListener("click", () => {
        updateCarousel(activeIndex + 1);
        startTimer();
      });

      pauseBtn?.addEventListener("click", () => {
        isPaused = !isPaused;
        syncPauseButton();
        if (isPaused) stopTimer();
        else startTimer();
      });

      dotsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-slide]");
        if (!btn) return;
        updateCarousel(Number(btn.dataset.slide));
        startTimer();
      });

      updateCarousel(0);
      syncPauseButton();
      startTimer();
    }

    // Areas of Interest
    const areasGrid = document.getElementById("home-areas-grid");
    if (areasGrid) {
      areasGrid.innerHTML = SITE_CONFIG.areasOfInterest
        .map(
          (area) => `
          <article class="interest-card reveal">
            <div class="interest-card__num tabular-nums">${escapeHtml(area.number)}</div>
            <h3 class="interest-card__title">${escapeHtml(area.title)}</h3>
            <p class="interest-card__desc">${escapeHtml(area.description)}</p>
            <div class="interest-card__topics">${escapeHtml(area.topics)}</div>
          </article>
        `
        )
        .join("");
    }

    // Coursework & Skills Marquee
    const marqueeTrack = document.getElementById("skills-marquee-track");
    if (marqueeTrack) {
      const itemsHtml = SITE_CONFIG.skillsMarquee
        .map((skill) => `<span class="marquee-item">${escapeHtml(skill)}</span><span class="marquee-sep" aria-hidden="true">&middot;</span>`)
        .join("");
      marqueeTrack.innerHTML = PREFERS_REDUCED_MOTION ? itemsHtml : itemsHtml + itemsHtml;
    }

    // Selected Projects
    const projectsGrid = document.getElementById("home-projects-grid");
    if (projectsGrid) {
      const selected = SITE_CONFIG.projects.slice(0, 3);
      projectsGrid.innerHTML = selected.map((p) => renderProjectCard(p)).join("");
    }

    // Learning Timeline
    const learningList = document.getElementById("home-learning-timeline");
    if (learningList) {
      learningList.innerHTML = SITE_CONFIG.learningTimeline
        .map(
          (item) => `
          <li class="timeline-item reveal">
            <div class="timeline-item__date">${escapeHtml(item.date)}</div>
            <div>
              <h3 class="timeline-item__title">${escapeHtml(item.title)}</h3>
              <div class="timeline-item__org">${escapeHtml(item.organization)}</div>
              <p class="timeline-item__desc">${escapeHtml(item.description)}</p>
            </div>
          </li>
        `
        )
        .join("");
    }

    // Goals
    const goalsCopy = document.getElementById("home-goals-copy");
    const goalsPillars = document.getElementById("home-goals-pillars");
    if (goalsCopy) {
      goalsCopy.innerHTML = SITE_CONFIG.goals.paragraphs
        .map((p) => `<p class="lead">${escapeHtml(p)}</p>`)
        .join("");
    }
    if (goalsPillars) {
      goalsPillars.innerHTML = `
        <ul>
          ${SITE_CONFIG.goals.pillars
            .map(
              (pillar) => `
              <li>
                <strong>${escapeHtml(pillar.title)}</strong>
                <span>${escapeHtml(pillar.detail)}</span>
              </li>
            `
            )
            .join("")}
        </ul>
      `;
    }

    // Contact CTA Band
    const ctaEmailLink = document.getElementById("cta-email-link");
    if (ctaEmailLink) {
      const email = SITE_CONFIG.profile.email;
      if (email.startsWith("[")) {
        ctaEmailLink.href = resolvePath("contact.html");
        ctaEmailLink.textContent = email;
      } else {
        ctaEmailLink.href = `mailto:${email}`;
        ctaEmailLink.textContent = email;
      }
    }
  }

  function renderProjectCard(project) {
    const codeHref = project.isInternal
      ? resolvePath(project.codeUrl)
      : isPlaceholderUrl(project.codeUrl)
      ? resolvePath("projects.html")
      : project.codeUrl;
    const codeTarget = !project.isInternal && !isPlaceholderUrl(project.codeUrl) ? 'target="_blank" rel="noopener noreferrer"' : "";
    const codeLabel = project.isInternal ? "Open Lab &#8599;" : "GitHub Code &#8599;";

    let secondaryLink = "";
    if (project.reportUrl && !isPlaceholderUrl(project.reportUrl) && project.reportUrl !== project.codeUrl) {
      const reportHref = project.isInternal ? resolvePath(project.reportUrl) : project.reportUrl;
      const reportTarget = !project.isInternal ? 'target="_blank" rel="noopener noreferrer"' : "";
      secondaryLink = `<a class="inline-link" href="${escapeHtml(reportHref)}" ${reportTarget}>Report &#8599;</a>`;
    }

    return `
      <article class="project-card reveal">
        <div>
          <div class="meta-line"><strong>${escapeHtml(project.category)}</strong> <span aria-hidden="true">&middot;</span> ${escapeHtml(project.year)}</div>
          <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
          <p class="project-card__summary">${escapeHtml(project.summary)}</p>
          <div class="tech-line">${escapeHtml(project.tech.join(" · "))}</div>
        </div>
        <div class="card-links">
          <a class="inline-link" href="${escapeHtml(codeHref)}" ${codeTarget}>${codeLabel}</a>
          ${secondaryLink}
        </div>
      </article>
    `;
  }

  /* ========================================================================
     Secondary Pages Hydrators
     ======================================================================== */

  function initCvPage() {
    const cvPrintBtn = document.getElementById("cv-print-btn");
    const cvMeta = document.getElementById("cv-contact-meta");
    const cvEducation = document.getElementById("cv-education-list");
    const cvExperience = document.getElementById("cv-experience-list");
    const cvProjects = document.getElementById("cv-projects-list");
    const cvCerts = document.getElementById("cv-certs-list");
    const cvSkills = document.getElementById("cv-skills-list");

    if (cvPrintBtn) {
      if (SITE_CONFIG.profile.cvPdfUrl) {
        cvPrintBtn.addEventListener("click", () => {
          window.location.href = SITE_CONFIG.profile.cvPdfUrl;
        });
      } else {
        cvPrintBtn.addEventListener("click", () => window.print());
      }
    }

    if (cvMeta) {
      cvMeta.textContent = `${SITE_CONFIG.profile.title} · ${SITE_CONFIG.profile.email}`;
    }

    if (cvEducation) {
      cvEducation.innerHTML = `
        <div class="cv-entry">
          <div class="cv-entry__title">BS Mathematics — ${escapeHtml(SITE_CONFIG.profile.university)}</div>
          <div class="cv-entry__date">7th Semester (2023 – 2027)</div>
          <p class="cv-entry__detail">Coursework spanning Fundamentals of Machine Learning, Generative AI, Optimization Theory, Game Theory, Cryptography, Linear Algebra, and Real Analysis.</p>
        </div>
      `;
    }

    if (cvExperience) {
      cvExperience.innerHTML = SITE_CONFIG.experience
        .map(
          (exp) => `
          <div class="cv-entry">
            <div class="cv-entry__title">${escapeHtml(exp.role)} — ${escapeHtml(exp.organization)}</div>
            <div class="cv-entry__date">${escapeHtml(exp.location)}</div>
            <p class="cv-entry__detail">${escapeHtml(exp.summary)}</p>
          </div>
        `
        )
        .join("");
    }

    if (cvProjects) {
      cvProjects.innerHTML = SITE_CONFIG.projects
        .map(
          (p) => `
          <div class="cv-entry">
            <div class="cv-entry__title">${escapeHtml(p.title)}</div>
            <div class="cv-entry__date">${escapeHtml(p.category)} · ${escapeHtml(p.year)}</div>
            <p class="cv-entry__detail">${escapeHtml(p.summary)} (${escapeHtml(p.tech.join(", "))})</p>
          </div>
        `
        )
        .join("");
    }

    if (cvCerts) {
      cvCerts.innerHTML = SITE_CONFIG.learningTimeline
        .slice(1)
        .map(
          (c) => `
          <div class="cv-entry">
            <div class="cv-entry__title">${escapeHtml(c.title)} — ${escapeHtml(c.organization)}</div>
            <div class="cv-entry__date">${escapeHtml(c.date)}</div>
            <p class="cv-entry__detail">${escapeHtml(c.description)}</p>
          </div>
        `
        )
        .join("");
    }

    if (cvSkills) {
      cvSkills.textContent = SITE_CONFIG.skillsMarquee.join(" · ");
    }
  }

  function animateStatCounters(container) {
    if (PREFERS_REDUCED_MOTION) return;
    const nodes = Array.from(container.querySelectorAll("[data-stat-value]"));
    if (!nodes.length) return;

    function runCount() {
      const duration = 850;
      const startTime = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);

        nodes.forEach((node) => {
          const raw = node.dataset.statValue || "";
          const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
          if (!match) return;
          const target = Number(match[1]);
          const suffix = match[2] || "";
          const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
          const current = target * eased;
          node.textContent = current.toFixed(decimals) + suffix;
          if (t >= 1) node.textContent = raw;
        });

        if (t < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            obs.disconnect();
            runCount();
          }
        },
        { threshold: 0.25 }
      );
      obs.observe(container);
    } else {
      runCount();
    }
  }

  function initHeroSimulation() {
    const canvas = document.getElementById("hero-sim-canvas");
    const readout = document.getElementById("hero-sim-readout");
    const lrSlider = document.getElementById("hero-sim-lr");
    const lrVal = document.getElementById("hero-sim-lr-val");
    const toggleBtn = document.getElementById("hero-sim-toggle");
    const resetBtn = document.getElementById("hero-sim-reset");
    if (!canvas) return;

    const START_PRESETS = [
      { x: -2.4, y: 1.45 },
      { x: 2.35, y: 1.35 },
      { x: -2.25, y: -1.4 },
      { x: 2.2, y: -1.3 }
    ];
    let presetIdx = 0;
    let lr = Number(lrSlider?.value || 0.14);
    let path = [{ ...START_PRESETS[0] }];
    let isRunning = !PREFERS_REDUCED_MOTION;
    let lastStepAt = 0;
    let convergedAt = 0;
    let rafId = null;

    const obj = (x, y) => 0.7 * x * x + 2.4 * y * y;
    const grad = (x, y) => ({ gx: 1.4 * x, gy: 4.8 * y });

    if (PREFERS_REDUCED_MOTION) {
      for (let i = 0; i < 18; i++) {
        const cur = path[path.length - 1];
        const g = grad(cur.x, cur.y);
        path.push({
          x: Math.max(-3.2, Math.min(3.2, cur.x - lr * g.gx)),
          y: Math.max(-2.2, Math.min(2.2, cur.y - lr * g.gy))
        });
      }
      if (toggleBtn) toggleBtn.textContent = "Play";
    }

    function restart(startPt) {
      const origin = startPt || START_PRESETS[presetIdx % START_PRESETS.length];
      path = [{ x: origin.x, y: origin.y }];
      convergedAt = 0;
      lastStepAt = performance.now();
      draw();
    }

    function stepOnce() {
      const cur = path[path.length - 1];
      if (obj(cur.x, cur.y) < 0.0025 || path.length >= 65) {
        if (!convergedAt) convergedAt = performance.now();
        return;
      }
      const g = grad(cur.x, cur.y);
      const nx = Math.max(-3.2, Math.min(3.2, cur.x - lr * g.gx));
      const ny = Math.max(-2.2, Math.min(2.2, cur.y - lr * g.gy));
      path.push({ x: nx, y: ny });
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = Math.max(280, Math.round(rect.width));
      const height = Math.max(210, Math.round(rect.height || 240));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pal = getCanvasPalette();
      const xRange = 3.0;
      const yRange = 2.0;
      const xOf = (x) => ((x + xRange) / (2 * xRange)) * width;
      const yOf = (y) => ((yRange - y) / (2 * yRange)) * height;

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      // Coordinate axes
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(xOf(0), 0);
      ctx.lineTo(xOf(0), height);
      ctx.moveTo(0, yOf(0));
      ctx.lineTo(width, yOf(0));
      ctx.stroke();

      // Elliptical contour levels of f(x,y) = 0.7x^2 + 2.4y^2
      const levels = [0.4, 1.2, 2.5, 4.5, 7.2, 10.5];
      levels.forEach((c, idx) => {
        const rx = (Math.sqrt(c / 0.7) / (2 * xRange)) * width;
        const ry = (Math.sqrt(c / 2.4) / (2 * yRange)) * height;
        ctx.strokeStyle = idx % 2 === 0 ? pal.grid : pal.axis;
        ctx.globalAlpha = idx % 2 === 0 ? 0.9 : 0.22;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(xOf(0), yOf(0), rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;

      // Global minimum marker at (0,0)
      ctx.fillStyle = pal.teal;
      ctx.beginPath();
      ctx.arc(xOf(0), yOf(0), 4, 0, Math.PI * 2);
      ctx.fill();

      // Trajectory path
      if (path.length > 1) {
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        path.forEach((pt, idx) => {
          const px = xOf(pt.x);
          const py = yOf(pt.y);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        path.forEach((pt, idx) => {
          if (idx === path.length - 1) return;
          ctx.fillStyle = pal.gold;
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.arc(xOf(pt.x), yOf(pt.y), 2.5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      // Active iterate & negative gradient step arrow
      const cur = path[path.length - 1];
      const cx = xOf(cur.x);
      const cy = yOf(cur.y);
      const g = grad(cur.x, cur.y);
      const nextX = xOf(cur.x - lr * g.gx);
      const nextY = yOf(cur.y - lr * g.gy);

      if (Math.hypot(nextX - cx, nextY - cy) > 4) {
        ctx.strokeStyle = pal.teal;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nextX, nextY);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.fillStyle = pal.gold;
      ctx.globalAlpha = 0.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = pal.navy;
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (readout) {
        readout.textContent = `step ${path.length - 1} · f(x,y) = ${obj(cur.x, cur.y).toFixed(3)}`;
      }
    }

    function loop(now) {
      if (isRunning) {
        if (convergedAt) {
          if (now - convergedAt > 1400) {
            presetIdx += 1;
            restart();
          }
        } else if (now - lastStepAt >= 180) {
          lastStepAt = now;
          stepOnce();
          draw();
        }
      }
      rafId = requestAnimationFrame(loop);
    }

    lrSlider?.addEventListener("input", () => {
      lr = Number(lrSlider.value) || 0.14;
      if (lrVal) lrVal.textContent = lr.toFixed(2);
      restart(path[0]);
    });

    toggleBtn?.addEventListener("click", () => {
      isRunning = !isRunning;
      toggleBtn.textContent = isRunning ? "Pause" : "Play";
      if (isRunning && convergedAt) {
        presetIdx += 1;
        restart();
      }
    });

    resetBtn?.addEventListener("click", () => {
      presetIdx += 1;
      restart();
    });

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 6.0 - 3.0;
      const ny = 2.0 - ((e.clientY - rect.top) / rect.height) * 4.0;
      restart({
        x: Math.max(-2.8, Math.min(2.8, nx)),
        y: Math.max(-1.8, Math.min(1.8, ny))
      });
    });

    window.addEventListener("themechange", draw);
    window.addEventListener("resize", draw);

    draw();
    rafId = requestAnimationFrame(loop);
    if (!isRunning && rafId) {
      // Loop remains lightweight and idle until user hits Play
    }
  }

  function initProjectsPage() {
    const filterHost = document.getElementById("projects-filter-bar");
    const listHost = document.getElementById("projects-page-grid");
    if (!filterHost || !listHost) return;

    const categories = ["All", ...new Set(SITE_CONFIG.projects.map((p) => p.category))];
    let activeFilter = "All";

    function renderFilters() {
      filterHost.innerHTML = categories
        .map(
          (cat) =>
            `<button class="filter-btn" type="button" aria-pressed="${cat === activeFilter}" data-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
        )
        .join("");
    }

    function renderList() {
      const items =
        activeFilter === "All"
          ? SITE_CONFIG.projects
          : SITE_CONFIG.projects.filter((p) => p.category === activeFilter);
      listHost.innerHTML = items.map((p) => renderProjectCard(p)).join("");
      initScrollReveal();
    }

    filterHost.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderList();
    });

    renderFilters();
    renderList();
  }

  function initCoursesPage() {
    const filterHost = document.getElementById("courses-filter-bar");
    const tableBody = document.getElementById("courses-table-body");
    if (!tableBody) return;

    const domains = ["All", ...new Set(SITE_CONFIG.courses.map((c) => c.domain))];
    let activeDomain = "All";

    function renderFilters() {
      if (!filterHost) return;
      filterHost.innerHTML = domains
        .map(
          (dom) =>
            `<button class="filter-btn" type="button" aria-pressed="${dom === activeDomain}" data-domain="${escapeHtml(dom)}">${escapeHtml(dom)}</button>`
        )
        .join("");
    }

    function renderTable() {
      const rows =
        activeDomain === "All"
          ? SITE_CONFIG.courses
          : SITE_CONFIG.courses.filter((c) => c.domain === activeDomain);
      tableBody.innerHTML = rows
        .map(
          (c) => `
          <tr>
            <td>${escapeHtml(c.code)}</td>
            <td><strong>${escapeHtml(c.title)}</strong></td>
            <td>${escapeHtml(c.domain)}</td>
            <td>${escapeHtml(c.skills)}</td>
            <td class="tabular-nums">${escapeHtml(c.grade)}</td>
          </tr>
        `
        )
        .join("");
    }

    filterHost?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-domain]");
      if (!btn) return;
      activeDomain = btn.dataset.domain;
      renderFilters();
      renderTable();
    });

    renderFilters();
    renderTable();
  }

  function initCertificationsPage() {
    const galleryHost = document.getElementById("certificates-gallery");
    const timelineHost = document.getElementById("certifications-timeline");
    const modal = document.getElementById("cert-modal");
    const modalImg = document.getElementById("cert-modal-img");
    const modalTitle = document.getElementById("cert-modal-title");
    const modalDetails = document.getElementById("cert-modal-details");
    const modalClose = document.getElementById("cert-modal-close");

    if (galleryHost) {
      galleryHost.innerHTML = SITE_CONFIG.certificates
        .map(
          (cert, idx) => `
          <article class="cert-card">
            <div class="cert-card__media ${cert.isBadge ? "cert-card__media--badge" : ""}" role="button" tabindex="0" data-cert-idx="${idx}" aria-label="View credential details: ${escapeHtml(cert.title)}">
              <img src="${resolvePath(cert.image)}" alt="${escapeHtml(cert.title)} ${cert.isBadge ? "digital badge" : "certificate"} issued by ${escapeHtml(cert.issuer)}" loading="lazy" />
            </div>
            <div class="cert-card__body">
              <div>
                <div class="meta-line"><strong>${escapeHtml(cert.badge)}</strong> <span aria-hidden="true">&middot;</span> ${escapeHtml(cert.date)}</div>
                <h2 style="font-size: 1.24rem; margin-bottom: 8px;">${escapeHtml(cert.title)}</h2>
                <div style="font-size: 0.88rem; font-weight: 600; color: var(--text-muted); margin-bottom: 10px;">${escapeHtml(cert.issuer)}</div>
                <p class="project-card__summary">${escapeHtml(cert.description)}</p>
                <dl class="cert-credentials-box">
                  <div class="cert-cred-row">
                    <dt>Issued to</dt>
                    <dd>${escapeHtml(cert.issuedTo || "Mahjabeen")}</dd>
                  </div>
                  <div class="cert-cred-row">
                    <dt>Issued on</dt>
                    <dd>${escapeHtml(cert.date)}</dd>
                  </div>
                  <div class="cert-cred-row">
                    <dt>Credential ID</dt>
                    <dd>${escapeHtml(cert.credentialId)}</dd>
                  </div>
                  ${
                    cert.verifyShortUrl
                      ? `<div class="cert-cred-row">
                          <dt>Verify link</dt>
                          <dd><a class="inline-link" href="${escapeHtml(cert.verifyShortUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(cert.verifyShortUrl.replace("https://www.", ""))} &#8599;</a></dd>
                        </div>`
                      : ""
                  }
                </dl>
              </div>
              <div class="card-links">
                <button class="inline-link" type="button" data-cert-idx="${idx}" style="background:none;border:0;padding:0;cursor:pointer;">Inspect details &#8599;</button>
                ${
                  cert.verifyUrl
                    ? `<a class="inline-link" href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer">Verify on Credly &#8599;</a>`
                    : ""
                }
                ${
                  cert.credentialPdf
                    ? `<a class="inline-link" href="${escapeHtml(resolvePath(cert.credentialPdf))}" target="_blank" rel="noopener noreferrer">Credential PDF &#8599;</a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `
        )
        .join("");

      function openCertModal(idx) {
        const cert = SITE_CONFIG.certificates[idx];
        if (!cert || !modal || !modalImg || !modalTitle) return;
        modalImg.src = resolvePath(cert.image);
        modalImg.alt = `${cert.title} ${cert.isBadge ? "badge" : "certificate"}`;
        modalImg.classList.toggle("cert-modal__img--badge", Boolean(cert.isBadge));
        modalTitle.textContent = `${cert.title}`;
        if (modalDetails) {
          modalDetails.innerHTML = `
            <p style="margin: 0 0 12px;">${escapeHtml(cert.description)}</p>
            <dl class="cert-credentials-box">
              <div class="cert-cred-row"><dt>Issued to</dt><dd>${escapeHtml(cert.issuedTo || "Mahjabeen")}</dd></div>
              <div class="cert-cred-row"><dt>Issuer</dt><dd>${escapeHtml(cert.issuer)}</dd></div>
              <div class="cert-cred-row"><dt>Issued on</dt><dd>${escapeHtml(cert.date)}</dd></div>
              <div class="cert-cred-row"><dt>Credential ID</dt><dd>${escapeHtml(cert.credentialId)}</dd></div>
            </dl>
            <div class="card-links" style="margin-top: 16px;">
              ${cert.verifyUrl ? `<a class="btn btn--primary btn--compact" href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer">Verify on Credly &#8599;</a>` : ""}
              ${cert.credentialPdf ? `<a class="btn btn--secondary btn--compact" href="${escapeHtml(resolvePath(cert.credentialPdf))}" target="_blank" rel="noopener noreferrer">Open Official PDF &#8599;</a>` : ""}
            </div>
          `;
        }
        modal.hidden = false;
        modalClose?.focus();
      }

      function closeCertModal() {
        if (!modal) return;
        modal.hidden = true;
      }

      galleryHost.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-cert-idx]");
        if (!trigger) return;
        openCertModal(Number(trigger.dataset.certIdx));
      });

      galleryHost.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const trigger = e.target.closest("[data-cert-idx]");
          if (!trigger) return;
          e.preventDefault();
          openCertModal(Number(trigger.dataset.certIdx));
        }
      });

      modalClose?.addEventListener("click", closeCertModal);
      modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeCertModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && !modal.hidden) closeCertModal();
      });
    }

    if (timelineHost) {
      timelineHost.innerHTML = SITE_CONFIG.learningTimeline
        .map(
          (item) => `
          <li class="timeline-item">
            <div class="timeline-item__date">${escapeHtml(item.date)}</div>
            <div>
              <h3 class="timeline-item__title">${escapeHtml(item.title)}</h3>
              <div class="timeline-item__org">${escapeHtml(item.organization)}</div>
              <p class="timeline-item__desc">${escapeHtml(item.description)}</p>
            </div>
          </li>
        `
        )
        .join("");
    }
  }

  function initArtifactsPage() {
    const filterHost = document.getElementById("artifacts-filter-bar");
    const gridHost = document.getElementById("artifacts-grid");
    if (!filterHost || !gridHost) return;

    const categories = ["All", ...new Set(SITE_CONFIG.artifacts.map((a) => a.category))];
    let activeCategory = "All";

    function renderFilters() {
      filterHost.innerHTML = categories
        .map(
          (cat) =>
            `<button class="filter-btn" type="button" aria-pressed="${cat === activeCategory}" data-artifact-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
        )
        .join("");
    }

    function renderArtifacts() {
      const list =
        activeCategory === "All"
          ? SITE_CONFIG.artifacts
          : SITE_CONFIG.artifacts.filter((a) => a.category === activeCategory);

      gridHost.innerHTML = list
        .map((item) => {
          const href = item.isInternal ? resolvePath(item.url) : item.url;
          const targetAttr = item.isInternal ? "" : 'target="_blank" rel="noopener noreferrer"';
          return `
            <article class="project-card">
              <div>
                <div class="meta-line"><strong>${escapeHtml(item.category)}</strong> <span aria-hidden="true">&middot;</span> ${escapeHtml(item.date)}</div>
                <h2 style="font-size: 1.22rem; margin-bottom: 10px;">${escapeHtml(item.title)}</h2>
                <p class="project-card__summary">${escapeHtml(item.summary)}</p>
                <div class="tech-line">${escapeHtml(item.tech.join(" · "))}</div>
              </div>
              <div class="card-links">
                <a class="inline-link" href="${escapeHtml(href)}" ${targetAttr}>${escapeHtml(item.actionLabel)} &#8599;</a>
                ${item.repoUrl ? `<a class="inline-link" href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer">Source Code &#8599;</a>` : ""}
              </div>
            </article>
          `;
        })
        .join("");
    }

    filterHost.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-artifact-filter]");
      if (!btn) return;
      activeCategory = btn.dataset.artifactFilter;
      renderFilters();
      renderArtifacts();
    });

    renderFilters();
    renderArtifacts();
  }

  function initContactPage() {
    const emailDisplay = document.getElementById("contact-email-display");
    const profilesList = document.getElementById("contact-profiles-list");
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-form-feedback");

    if (emailDisplay) {
      const email = SITE_CONFIG.profile.email;
      if (email.startsWith("[")) {
        emailDisplay.textContent = email;
      } else {
        emailDisplay.innerHTML = `<a class="inline-link" href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`;
      }
    }

    if (profilesList) {
      profilesList.innerHTML = SITE_CONFIG.socialLinks
        .map((s) => {
          const isPlaceholder = isPlaceholderUrl(s.url);
          return `
            <li style="padding: 10px 0; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; gap: 12px;">
              <strong>${escapeHtml(s.label)}</strong>
              ${
                isPlaceholder
                  ? `<span style="color: var(--text-muted); font-size: 0.9rem;">${escapeHtml(s.url)}</span>`
                  : `<a class="inline-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">Open profile &#8599;</a>`
              }
            </li>
          `;
        })
        .join("");
    }

    if (form && feedback) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const name = String(formData.get("name") || "").trim();
        const senderEmail = String(formData.get("email") || "").trim();
        const subject = String(formData.get("subject") || "").trim();
        const message = String(formData.get("message") || "").trim();

        if (!name || !senderEmail || !message) {
          feedback.hidden = false;
          feedback.textContent = "Please fill in your name, email address, and message.";
          return;
        }

        if (SITE_CONFIG.profile.formspreeAction) {
          try {
            const resp = await fetch(SITE_CONFIG.profile.formspreeAction, {
              method: "POST",
              body: formData,
              headers: { Accept: "application/json" }
            });
            feedback.hidden = false;
            if (resp.ok) {
              feedback.textContent = "Thank you—your message has been sent.";
              form.reset();
            } else {
              feedback.textContent = "Could not send via form endpoint. Please try emailing directly.";
            }
          } catch {
            feedback.hidden = false;
            feedback.textContent = "Network error while sending. Please email directly instead.";
          }
          return;
        }

        const recipient = SITE_CONFIG.profile.email.startsWith("[")
          ? "your-email@example.com"
          : SITE_CONFIG.profile.email;
        const mailSubject = encodeURIComponent(subject || `Academic inquiry from ${name}`);
        const mailBody = encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`);
        feedback.hidden = false;
        feedback.innerHTML = `Email draft prepared for <strong>${escapeHtml(SITE_CONFIG.profile.email)}</strong>. <a class="inline-link" href="mailto:${escapeHtml(recipient)}?subject=${mailSubject}&body=${mailBody}">Open in your email app &#8599;</a>`;
      });
    }
  }

  /* ========================================================================
     Project Lab: Canvas Utility & 3 Interactive Mathematical Models
     ======================================================================== */

  function getCanvasPalette() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      bg: isDark ? "#10192d" : "#f8fafc",
      grid: isDark ? "rgba(148,163,184,0.16)" : "rgba(15,23,42,0.09)",
      axis: isDark ? "#94a3b8" : "#475569",
      text: isDark ? "#cbd5e1" : "#334155",
      navy: isDark ? "#f1f5f9" : "#0f2444",
      gold: isDark ? "#60a5fa" : "#1e40af",
      teal: isDark ? "#f59e0b" : "#b45309"
    };
  }

  function setupHiDpiCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = Math.max(300, Math.round(rect.width));
    const height = Math.max(240, Math.round(rect.height || 280));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width, height };
  }

  function initLabPage() {
    initEoqTool();
    initForecastTool();
    initRegressionTool();
    initMonteCarloTool();
  }

  /* --- Tool (a): EOQ & Reorder-Point Calculator --- */
  function initEoqTool() {
    const dInput = document.getElementById("eoq-demand");
    const sInput = document.getElementById("eoq-order-cost");
    const hInput = document.getElementById("eoq-hold-cost");
    const lInput = document.getElementById("eoq-lead-time");
    const daysInput = document.getElementById("eoq-days");
    const ssInput = document.getElementById("eoq-safety");
    const canvas = document.getElementById("eoq-canvas");
    if (!dInput || !canvas) return;

    function updateEoq() {
      const D = Math.max(1, Number(dInput.value) || 0);
      const S = Math.max(0.01, Number(sInput.value) || 0);
      const H = Math.max(0.01, Number(hInput.value) || 0);
      const L = Math.max(0, Number(lInput.value) || 0);
      const days = Math.max(1, Number(daysInput.value) || 365);
      const SS = Math.max(0, Number(ssInput.value) || 0);

      const Qstar = Math.sqrt((2 * D * S) / H);
      const ordersPerYear = D / Qstar;
      const cycleDays = days / ordersPerYear;
      const dailyDemand = D / days;
      const rop = dailyDemand * L + SS;
      const totalAnnualCost = (D / Qstar) * S + (Qstar / 2) * H;

      document.getElementById("eoq-out-q").textContent = `${Qstar.toFixed(1)} units`;
      document.getElementById("eoq-out-rop").textContent = `${rop.toFixed(1)} units`;
      document.getElementById("eoq-out-cost").textContent = `${totalAnnualCost.toFixed(2)}`;
      document.getElementById("eoq-out-orders").textContent = `${ordersPerYear.toFixed(2)} / yr`;
      document.getElementById("eoq-out-cycle").textContent = `${cycleDays.toFixed(1)} days`;
      document.getElementById("eoq-out-daily").textContent = `${dailyDemand.toFixed(2)} / day`;

      drawEoqChart(canvas, D, S, H, Qstar);
    }

    function drawEoqChart(canvasEl, D, S, H, Qstar) {
      const { ctx, width, height } = setupHiDpiCanvas(canvasEl);
      const pal = getCanvasPalette();
      const pad = { top: 20, right: 20, bottom: 36, left: 56 };
      const plotW = width - pad.left - pad.right;
      const plotH = height - pad.top - pad.bottom;

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      const qMin = Math.max(1, Qstar * 0.25);
      const qMax = Qstar * 2.2;
      const steps = 80;
      const points = [];
      let maxCost = 0;

      for (let i = 0; i <= steps; i++) {
        const q = qMin + (i / steps) * (qMax - qMin);
        const ord = (D / q) * S;
        const hold = (q / 2) * H;
        const tot = ord + hold;
        maxCost = Math.max(maxCost, tot);
        points.push({ q, ord, hold, tot });
      }
      maxCost *= 1.08;

      const xOf = (q) => pad.left + ((q - qMin) / (qMax - qMin)) * plotW;
      const yOf = (c) => pad.top + plotH - (c / maxCost) * plotH;

      // Grid lines
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const y = pad.top + (g / 4) * plotH;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(width - pad.right, y);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = pal.axis;
      ctx.beginPath();
      ctx.moveTo(pad.left, pad.top);
      ctx.lineTo(pad.left, height - pad.bottom);
      ctx.lineTo(width - pad.right, height - pad.bottom);
      ctx.stroke();

      function plotLine(key, color, dashed) {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = dashed ? 1.8 : 2.5;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        points.forEach((pt, idx) => {
          const x = xOf(pt.q);
          const y = yOf(pt[key]);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.restore();
      }

      plotLine("ord", pal.axis, true);
      plotLine("hold", pal.teal, true);
      plotLine("tot", pal.gold, false);

      const minTotal = (D / Qstar) * S + (Qstar / 2) * H;
      const xStar = xOf(Qstar);
      const yStar = yOf(minTotal);
      ctx.fillStyle = pal.gold;
      ctx.beginPath();
      ctx.arc(xStar, yStar, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.text;
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillText(`Q*=${Qstar.toFixed(0)}`, Math.min(width - 75, xStar + 8), Math.max(pad.top + 14, yStar - 8));
      ctx.fillText("Order Quantity Q", pad.left + plotW / 2 - 48, height - 10);
      ctx.fillText(Math.round(maxCost).toString(), 8, pad.top + 10);
      ctx.fillText("0", 28, height - pad.bottom);
    }

    [dInput, sInput, hInput, lInput, daysInput, ssInput].forEach((el) =>
      el.addEventListener("input", updateEoq)
    );
    window.addEventListener("themechange", updateEoq);
    window.addEventListener("resize", updateEoq);
    updateEoq();
  }

  /* --- Tool (b): Demand Forecaster (SMA & Exponential Smoothing) --- */
  function initForecastTool() {
    const seriesInput = document.getElementById("fc-series");
    const windowInput = document.getElementById("fc-window");
    const alphaInput = document.getElementById("fc-alpha");
    const alphaVal = document.getElementById("fc-alpha-val");
    const presetSelect = document.getElementById("fc-preset");
    const canvas = document.getElementById("fc-canvas");
    if (!seriesInput || !canvas) return;

    const presets = {
      steady: "120, 126, 118, 132, 129, 135, 141, 138, 145, 149, 143, 152",
      seasonal: "95, 110, 135, 125, 102, 118, 144, 132, 108, 124, 150, 138",
      step: "80, 82, 79, 84, 81, 115, 118, 122, 120, 125, 124, 128"
    };

    function parseSeries(raw) {
      return raw
        .split(/[\s,;]+/)
        .map((n) => Number(n))
        .filter((n) => Number.isFinite(n) && n >= 0);
    }

    function updateForecast() {
      const data = parseSeries(seriesInput.value);
      const k = Math.max(1, Math.min(12, Math.round(Number(windowInput.value) || 3)));
      const alpha = Math.max(0.05, Math.min(1, Number(alphaInput.value) || 0.35));
      if (alphaVal) alphaVal.textContent = alpha.toFixed(2);

      if (data.length < 3) {
        document.getElementById("fc-out-sma").textContent = "Need 3+ pts";
        document.getElementById("fc-out-ses").textContent = "Need 3+ pts";
        document.getElementById("fc-out-rmse").textContent = "—";
        return;
      }

      // 1-step-ahead SMA forecasts: sma[t] forecasts data[t] using data[t-k..t-1]
      const sma = data.map((_, t) => {
        if (t < k) return null;
        let sum = 0;
        for (let i = t - k; i < t; i++) sum += data[i];
        return sum / k;
      });
      const nextSma = data.slice(-k).reduce((a, b) => a + b, 0) / Math.min(k, data.length);

      // Simple Exponential Smoothing: F[0] = data[0], F[t] = alpha * data[t-1] + (1-alpha) * F[t-1]
      const ses = [data[0]];
      for (let t = 1; t <= data.length; t++) {
        ses.push(alpha * data[t - 1] + (1 - alpha) * ses[t - 1]);
      }
      const nextSes = ses[data.length];

      // RMSE comparison across overlapping indices t >= k
      let smaSq = 0;
      let sesSq = 0;
      let count = 0;
      for (let t = k; t < data.length; t++) {
        smaSq += Math.pow(data[t] - sma[t], 2);
        sesSq += Math.pow(data[t] - ses[t], 2);
        count++;
      }
      const smaRmse = count ? Math.sqrt(smaSq / count) : 0;
      const sesRmse = count ? Math.sqrt(sesSq / count) : 0;

      document.getElementById("fc-out-sma").textContent = nextSma.toFixed(1);
      document.getElementById("fc-out-ses").textContent = nextSes.toFixed(1);
      document.getElementById("fc-out-rmse").textContent = `${smaRmse.toFixed(1)} / ${sesRmse.toFixed(1)}`;

      drawForecastChart(canvas, data, sma, ses.slice(0, data.length), nextSma, nextSes);
    }

    function drawForecastChart(canvasEl, data, sma, ses, nextSma, nextSes) {
      const { ctx, width, height } = setupHiDpiCanvas(canvasEl);
      const pal = getCanvasPalette();
      const pad = { top: 20, right: 24, bottom: 34, left: 48 };
      const plotW = width - pad.left - pad.right;
      const plotH = height - pad.top - pad.bottom;

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      const allVals = [...data, nextSma, nextSes];
      const minV = Math.min(...allVals) * 0.9;
      const maxV = Math.max(...allVals) * 1.08;
      const span = Math.max(1, maxV - minV);
      const nTotal = data.length + 1;

      const xOf = (idx) => pad.left + (idx / Math.max(1, nTotal - 1)) * plotW;
      const yOf = (val) => pad.top + plotH - ((val - minV) / span) * plotH;

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const y = pad.top + (g / 4) * plotH;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(width - pad.right, y);
        ctx.stroke();
      }

      ctx.strokeStyle = pal.axis;
      ctx.beginPath();
      ctx.moveTo(pad.left, pad.top);
      ctx.lineTo(pad.left, height - pad.bottom);
      ctx.lineTo(width - pad.right, height - pad.bottom);
      ctx.stroke();

      // Actual line + dots
      ctx.strokeStyle = pal.navy;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      data.forEach((v, i) => {
        const x = xOf(i);
        const y = yOf(v);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      data.forEach((v, i) => {
        ctx.fillStyle = pal.navy;
        ctx.beginPath();
        ctx.arc(xOf(i), yOf(v), 3.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // SMA line + next forecast point
      ctx.strokeStyle = pal.teal;
      ctx.lineWidth = 2;
      ctx.beginPath();
      let started = false;
      sma.forEach((v, i) => {
        if (v === null) return;
        const x = xOf(i);
        const y = yOf(v);
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.lineTo(xOf(data.length), yOf(nextSma));
      ctx.stroke();

      // SES line + next forecast point
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ses.forEach((v, i) => {
        const x = xOf(i);
        const y = yOf(v);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo(xOf(data.length), yOf(nextSes));
      ctx.stroke();
      ctx.setLineDash([]);

      // Highlight forecast markers at t = data.length
      ctx.fillStyle = pal.teal;
      ctx.beginPath();
      ctx.arc(xOf(data.length), yOf(nextSma), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.gold;
      ctx.beginPath();
      ctx.arc(xOf(data.length), yOf(nextSes), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.text;
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillText(Math.round(maxV).toString(), 8, pad.top + 10);
      ctx.fillText(Math.round(minV).toString(), 8, height - pad.bottom);
      ctx.fillText("t=1", pad.left, height - 10);
      ctx.fillText(`t=${data.length + 1} (forecast)`, width - 120, height - 10);
    }

    presetSelect?.addEventListener("change", () => {
      if (presets[presetSelect.value]) {
        seriesInput.value = presets[presetSelect.value];
        updateForecast();
      }
    });
    [seriesInput, windowInput, alphaInput].forEach((el) =>
      el.addEventListener("input", updateForecast)
    );
    window.addEventListener("themechange", updateForecast);
    window.addEventListener("resize", updateForecast);
    updateForecast();
  }

  /* --- Tool (c): Linear Regression Playground --- */
  function initRegressionTool() {
    const canvas = document.getElementById("reg-canvas");
    const pointsList = document.getElementById("reg-points-list");
    const addX = document.getElementById("reg-add-x");
    const addY = document.getElementById("reg-add-y");
    const addBtn = document.getElementById("reg-add-btn");
    const resetBtn = document.getElementById("reg-reset-btn");
    const clearBtn = document.getElementById("reg-clear-btn");
    const residualsChk = document.getElementById("reg-show-residuals");
    if (!canvas) return;

    const DEFAULT_POINTS = [
      { x: 1.0, y: 2.3 },
      { x: 2.2, y: 3.1 },
      { x: 3.5, y: 4.8 },
      { x: 4.8, y: 5.2 },
      { x: 6.1, y: 6.9 },
      { x: 7.4, y: 7.4 },
      { x: 8.6, y: 9.1 }
    ];

    let points = DEFAULT_POINTS.map((p) => ({ ...p }));
    const domain = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 };

    function computeOls(pts) {
      const n = pts.length;
      if (n < 2) return null;
      let sumX = 0,
        sumY = 0;
      for (const p of pts) {
        sumX += p.x;
        sumY += p.y;
      }
      const meanX = sumX / n;
      const meanY = sumY / n;

      let sxx = 0,
        syy = 0,
        sxy = 0;
      for (const p of pts) {
        const dx = p.x - meanX;
        const dy = p.y - meanY;
        sxx += dx * dx;
        syy += dy * dy;
        sxy += dx * dy;
      }
      if (sxx === 0) return null;
      const slope = sxy / sxx;
      const intercept = meanY - slope * meanX;
      let sse = 0;
      for (const p of pts) {
        const err = p.y - (slope * p.x + intercept);
        sse += err * err;
      }
      const r2 = syy === 0 ? 1 : Math.max(0, 1 - sse / syy);
      const r = syy === 0 ? 1 : sxy / Math.sqrt(sxx * syy);
      const rmse = Math.sqrt(sse / n);
      return { slope, intercept, r2, r, rmse };
    }

    function renderPointsList() {
      if (!pointsList) return;
      pointsList.innerHTML = points
        .map(
          (p, i) => `
          <div class="point-chip">
            <span>(${p.x.toFixed(1)}, ${p.y.toFixed(1)})</span>
            <button type="button" aria-label="Remove point ${i + 1}" data-remove-point="${i}">&times;</button>
          </div>
        `
        )
        .join("");
    }

    function renderRegression() {
      const stats = computeOls(points);
      const eqEl = document.getElementById("reg-out-eq");
      const r2El = document.getElementById("reg-out-r2");
      const rmseEl = document.getElementById("reg-out-rmse");

      if (stats) {
        const sign = stats.intercept >= 0 ? "+" : "-";
        eqEl.textContent = `y = ${stats.slope.toFixed(2)}x ${sign} ${Math.abs(stats.intercept).toFixed(2)}`;
        r2El.textContent = `${stats.r2.toFixed(3)} (r=${stats.r.toFixed(2)})`;
        rmseEl.textContent = stats.rmse.toFixed(3);
      } else {
        eqEl.textContent = "Add 2+ distinct x";
        r2El.textContent = "—";
        rmseEl.textContent = "—";
      }

      renderPointsList();
      drawRegressionCanvas(stats);
    }

    function getPlotBox(width, height) {
      const pad = { top: 20, right: 20, bottom: 34, left: 42 };
      return {
        pad,
        plotW: width - pad.left - pad.right,
        plotH: height - pad.top - pad.bottom
      };
    }

    function drawRegressionCanvas(stats) {
      const { ctx, width, height } = setupHiDpiCanvas(canvas);
      const pal = getCanvasPalette();
      const { pad, plotW, plotH } = getPlotBox(width, height);

      const xOf = (x) => pad.left + ((x - domain.xMin) / (domain.xMax - domain.xMin)) * plotW;
      const yOf = (y) => pad.top + plotH - ((y - domain.yMin) / (domain.yMax - domain.yMin)) * plotH;

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      // Grid lines (0..10 step 2)
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let v = 0; v <= 10; v += 2) {
        const gx = xOf(v);
        const gy = yOf(v);
        ctx.beginPath();
        ctx.moveTo(gx, pad.top);
        ctx.lineTo(gx, height - pad.bottom);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(pad.left, gy);
        ctx.lineTo(width - pad.right, gy);
        ctx.stroke();

        ctx.fillStyle = pal.text;
        ctx.font = "11px 'JetBrains Mono', monospace";
        ctx.fillText(String(v), gx - 4, height - 12);
        ctx.fillText(String(v), 14, gy + 4);
      }

      // Axes
      ctx.strokeStyle = pal.axis;
      ctx.beginPath();
      ctx.moveTo(pad.left, pad.top);
      ctx.lineTo(pad.left, height - pad.bottom);
      ctx.lineTo(width - pad.right, height - pad.bottom);
      ctx.stroke();

      // Residuals & regression line
      if (stats) {
        if (residualsChk?.checked) {
          ctx.save();
          ctx.strokeStyle = pal.teal;
          ctx.lineWidth = 1.4;
          ctx.setLineDash([4, 3]);
          points.forEach((p) => {
            const yHat = stats.slope * p.x + stats.intercept;
            ctx.beginPath();
            ctx.moveTo(xOf(p.x), yOf(p.y));
            ctx.lineTo(xOf(p.x), yOf(yHat));
            ctx.stroke();
          });
          ctx.restore();
        }

        const y0 = stats.slope * domain.xMin + stats.intercept;
        const y1 = stats.slope * domain.xMax + stats.intercept;
        ctx.save();
        ctx.beginPath();
        ctx.rect(pad.left, pad.top, plotW, plotH);
        ctx.clip();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(xOf(domain.xMin), yOf(y0));
        ctx.lineTo(xOf(domain.xMax), yOf(y1));
        ctx.stroke();
        ctx.restore();
      }

      // Points
      points.forEach((p) => {
        ctx.fillStyle = pal.navy;
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(xOf(p.x), yOf(p.y), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const { pad, plotW, plotH } = getPlotBox(rect.width, rect.height);
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      if (clickX < pad.left || clickX > rect.width - pad.right || clickY < pad.top || clickY > rect.height - pad.bottom) {
        return;
      }

      const dataX = domain.xMin + ((clickX - pad.left) / plotW) * (domain.xMax - domain.xMin);
      const dataY = domain.yMin + (1 - (clickY - pad.top) / plotH) * (domain.yMax - domain.yMin);

      // If clicked close to an existing point, remove it
      const hitIdx = points.findIndex((p) => Math.hypot(p.x - dataX, p.y - dataY) < 0.35);
      if (hitIdx !== -1) {
        points.splice(hitIdx, 1);
      } else {
        points.push({ x: Number(dataX.toFixed(2)), y: Number(dataY.toFixed(2)) });
      }
      renderRegression();
    });

    pointsList?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-point]");
      if (!btn) return;
      points.splice(Number(btn.dataset.removePoint), 1);
      renderRegression();
    });

    addBtn?.addEventListener("click", () => {
      const x = Number(addX.value);
      const y = Number(addY.value);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      points.push({
        x: Math.max(0, Math.min(10, x)),
        y: Math.max(0, Math.min(10, y))
      });
      renderRegression();
    });

    resetBtn?.addEventListener("click", () => {
      points = DEFAULT_POINTS.map((p) => ({ ...p }));
      renderRegression();
    });

    clearBtn?.addEventListener("click", () => {
      points = [];
      renderRegression();
    });

    residualsChk?.addEventListener("change", renderRegression);
    window.addEventListener("themechange", renderRegression);
    window.addEventListener("resize", renderRegression);
    renderRegression();
  }

  /* --- Tool (d): Monte Carlo Pi & Convergence Simulator --- */
  function initMonteCarloTool() {
    const canvas = document.getElementById("mc-canvas");
    const toggleBtn = document.getElementById("mc-toggle");
    const stepBtn = document.getElementById("mc-step");
    const resetBtn = document.getElementById("mc-reset");
    const speedSelect = document.getElementById("mc-speed");
    const outN = document.getElementById("mc-out-n");
    const outIn = document.getElementById("mc-out-in");
    const outPi = document.getElementById("mc-out-pi");
    const outErr = document.getElementById("mc-out-err");
    if (!canvas) return;

    const MAX_DRAWN_POINTS = 3500;
    const MAX_HISTORY = 240;
    const SPEED_MAP = { slow: 12, normal: 50, fast: 200 };

    let total = 0;
    let inside = 0;
    let points = [];
    let history = [];
    let isRunning = !PREFERS_REDUCED_MOTION;

    function addSamples(count) {
      for (let i = 0; i < count; i++) {
        const x = Math.random();
        const y = Math.random();
        const hit = x * x + y * y <= 1;
        total += 1;
        if (hit) inside += 1;
        if (points.length < MAX_DRAWN_POINTS) {
          points.push({ x, y, hit });
        } else {
          points[total % MAX_DRAWN_POINTS] = { x, y, hit };
        }
      }
      const piEst = total > 0 ? (4 * inside) / total : 0;
      history.push({ n: total, pi: piEst });
      if (history.length > MAX_HISTORY) {
        history = history.filter((_, idx) => idx % 2 === 0 || idx === history.length - 1);
      }
      updateReadouts(piEst);
    }

    function updateReadouts(piEst) {
      if (outN) outN.textContent = total.toLocaleString();
      if (outIn) outIn.textContent = inside.toLocaleString();
      if (outPi) outPi.textContent = total ? piEst.toFixed(5) : "0.00000";
      if (outErr) outErr.textContent = total ? Math.abs(piEst - Math.PI).toFixed(5) : "0.00000";
    }

    function resetSim() {
      total = 0;
      inside = 0;
      points = [];
      history = [];
      addSamples(PREFERS_REDUCED_MOTION ? 250 : 40);
      draw();
    }

    function draw() {
      const { ctx, width, height } = setupHiDpiCanvas(canvas);
      const pal = getCanvasPalette();

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      const pad = 16;
      const gap = 22;
      const squareSize = Math.min(height - pad * 2 - 18, Math.floor((width - pad * 2 - gap) * 0.44));
      const sqX = pad;
      const sqY = pad;

      // Left panel: unit square & quarter-circle
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(sqX, sqY, squareSize, squareSize);

      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sqX, sqY + squareSize, squareSize, -Math.PI / 2, 0);
      ctx.stroke();

      points.forEach((pt) => {
        ctx.fillStyle = pt.hit ? pal.gold : pal.teal;
        ctx.globalAlpha = 0.72;
        const px = sqX + pt.x * squareSize;
        const py = sqY + (1 - pt.y) * squareSize;
        ctx.fillRect(px - 1.2, py - 1.2, 2.4, 2.4);
      });
      ctx.globalAlpha = 1;

      ctx.fillStyle = pal.text;
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillText("Unit Square [0,1]²", sqX, sqY + squareSize + 15);

      // Right panel: Pi convergence curve
      const chX = sqX + squareSize + gap;
      const chY = pad + 6;
      const chW = Math.max(120, width - chX - pad);
      const chH = squareSize - 6;

      const yMin = 2.6;
      const yMax = 3.7;
      const yOf = (val) => {
        const clamped = Math.max(yMin, Math.min(yMax, val));
        return chY + chH - ((clamped - yMin) / (yMax - yMin)) * chH;
      };

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      [2.8, 3.0, 3.2, 3.4, 3.6].forEach((tick) => {
        const y = yOf(tick);
        ctx.beginPath();
        ctx.moveTo(chX, y);
        ctx.lineTo(chX + chW, y);
        ctx.stroke();
      });

      // Axes
      ctx.strokeStyle = pal.axis;
      ctx.beginPath();
      ctx.moveTo(chX, chY);
      ctx.lineTo(chX, chY + chH);
      ctx.lineTo(chX + chW, chY + chH);
      ctx.stroke();

      // True Pi dashed reference line
      const truePiY = yOf(Math.PI);
      ctx.save();
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(chX, truePiY);
      ctx.lineTo(chX + chW, truePiY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = pal.text;
      ctx.fillText("π ≈ 3.14159", chX + 6, truePiY - 6);

      // Convergence trace
      if (history.length > 1) {
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        history.forEach((pt, idx) => {
          const x = chX + (idx / Math.max(1, history.length - 1)) * chW;
          const y = yOf(pt.pi);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }

      ctx.fillStyle = pal.text;
      ctx.fillText("Convergence Trace π̂(N)", chX, sqY + squareSize + 15);
    }

    function tick() {
      if (isRunning && total < 25000) {
        const batch = SPEED_MAP[speedSelect?.value] || 50;
        addSamples(batch);
        draw();
        if (total >= 25000) {
          isRunning = false;
          if (toggleBtn) toggleBtn.textContent = "Play";
        }
      }
      requestAnimationFrame(tick);
    }

    if (toggleBtn) toggleBtn.textContent = isRunning ? "Pause" : "Play";

    toggleBtn?.addEventListener("click", () => {
      if (total >= 25000) resetSim();
      isRunning = !isRunning;
      toggleBtn.textContent = isRunning ? "Pause" : "Play";
    });

    stepBtn?.addEventListener("click", () => {
      addSamples(250);
      draw();
    });

    resetBtn?.addEventListener("click", () => {
      resetSim();
    });

    window.addEventListener("themechange", draw);
    window.addEventListener("resize", draw);

    resetSim();
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     Initialize on DOMContentLoaded
     ======================================================================== */

  document.addEventListener("DOMContentLoaded", () => {
    renderHeaderAndFooter();

    if (CURRENT_PAGE === "home") initHomePage();
    if (CURRENT_PAGE === "cv") initCvPage();
    if (CURRENT_PAGE === "projects") initProjectsPage();
    if (CURRENT_PAGE === "courses") initCoursesPage();
    if (CURRENT_PAGE === "certifications") initCertificationsPage();
    if (CURRENT_PAGE === "artifacts") initArtifactsPage();
    if (CURRENT_PAGE === "lab") initLabPage();
    if (CURRENT_PAGE === "contact") initContactPage();

    initScrollReveal();
  });
})();
