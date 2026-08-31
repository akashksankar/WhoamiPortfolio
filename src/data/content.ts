import {
  MindNode,
  IntellectualCategory,
  LawCase,
  UncertaintyTension,
  CreativeWork,
  PoliticalAxis,
  HobbyItem,
  TimelinePhase,
  ExploringCard,
  IdentityLabel
} from '../types';

export const USER_IMAGES = {
  heroCutout: "https://i.ibb.co/Fq4DtKr1/IMG-20260831-000924.png",
  profileCutout: "https://i.ibb.co/B2PxkWGB/IMG-20260830-235749.png",
  photoPortrait1: "https://i.ibb.co/XZ7RqZPN/file-0000000007588211a18c81286b817cd9.png",
  photoPortrait2: "https://i.ibb.co/m5xrSQg5/IMG-20260831-002216.png",
  photoPortrait3: "https://i.ibb.co/fdNtMrZH/file-000000009dcc82118468ea616ae4bd9e.png"
};

export const IDENTITY_LABELS: IdentityLabel[] = [
  {
    id: "tech-student",
    label: "Tech Student",
    category: "Tech & AI",
    tagline: "Formal computer science & software engineering foundational learning.",
    color: "#2a5288"
  },
  {
    id: "political-explorer",
    label: "Political Explorer",
    category: "Statecraft & Law",
    tagline: "Investigating power dynamics, statecraft, ideological fault-lines, and governance.",
    color: "#cf6d17"
  },
  {
    id: "tech-enthusiast",
    label: "Tech Enthusiast",
    category: "Tech & AI",
    tagline: "Fascinated by emerging computational paradigms, distributed systems, and tech frontiers.",
    color: "#2a5288"
  },
  {
    id: "ai-explorer",
    label: "AI Explorer",
    category: "Tech & AI",
    tagline: "Experimenting with LLMs, generative intelligence, agentic workflows, and reasoning models.",
    color: "#2a5288"
  },
  {
    id: "upsc-aspirant",
    label: "UPSC Aspirant",
    category: "Statecraft & Law",
    tagline: "Deeply engaged in public administration, governance, geopolitics, and national development.",
    color: "#cf6d17"
  },
  {
    id: "const-law-enthusiast",
    label: "Constitutional Law Enthusiast",
    category: "Statecraft & Law",
    tagline: "Studying landmark Supreme Court jurisprudence, fundamental rights, and institutional balance.",
    color: "#2a5288"
  },
  {
    id: "history-buff",
    label: "History Buff",
    category: "Culture & Society",
    tagline: "Unearthing Bharat's 5,000+ year civilisational memory, ancient trade, and institutional evolution.",
    color: "#9d4256"
  },
  {
    id: "philosophy-curious",
    label: "Philosophy Curious",
    category: "Mind & Philosophy",
    tagline: "Exploring Dharmic philosophy, epistemology, ethics, and existential inquiry.",
    color: "#cf6d17"
  },
  {
    id: "psychology-enthusiast",
    label: "Psychology Enthusiast",
    category: "Mind & Philosophy",
    tagline: "Analysing cognitive biases, evolutionary psychology, and human social incentives.",
    color: "#488961"
  },
  {
    id: "critical-thinker",
    label: "Critical Thinker",
    category: "Mind & Philosophy",
    tagline: "Deconstructing premises, questioning mainstream consensus, and testing logical coherence.",
    color: "#2a5288"
  },
  {
    id: "debate-enthusiast",
    label: "Debate Enthusiast",
    category: "Statecraft & Law",
    tagline: "Engaging in structured civil dialectic, steelmanning opposing views with facts and poise.",
    color: "#cf6d17"
  },
  {
    id: "creative-experimenter",
    label: "Creative Experimenter",
    category: "Creation & Learning",
    tagline: "Synthesising concepts across disparate disciplines into fresh models and artifacts.",
    color: "#9d4256"
  },
  {
    id: "vibe-coder",
    label: "Vibe Coder",
    category: "Tech & AI",
    tagline: "Rapidly building responsive, aesthetic web applications in a flow state with modern AI tooling.",
    color: "#2a5288"
  },
  {
    id: "visual-storyteller",
    label: "Visual Storyteller",
    category: "Creation & Learning",
    tagline: "Communicating complex socio-political and philosophical narratives through visual media.",
    color: "#cf6d17"
  },
  {
    id: "indian-politics-observer",
    label: "Indian Politics Observer",
    category: "Statecraft & Law",
    tagline: "Tracking national election dynamics, policy debates, cultural revivalism, and state elections.",
    color: "#cf6d17"
  },
  {
    id: "culture-society-explorer",
    label: "Culture & Society Explorer",
    category: "Culture & Society",
    tagline: "Documenting Kerala traditions, temple heritage, ritual aesthetics, and community sociology.",
    color: "#488961"
  },
  {
    id: "human-behaviour-curious",
    label: "Human Behaviour Curious",
    category: "Mind & Philosophy",
    tagline: "Observing everyday social interactions, tribal loyalties, and unwritten cultural norms.",
    color: "#488961"
  },
  {
    id: "lifelong-learner",
    label: "Lifelong Learner",
    category: "Creation & Learning",
    tagline: "Perpetually reading, dissecting treatises, and expanding mental models daily.",
    color: "#2a5288"
  },
  {
    id: "idea-collector",
    label: "Idea Collector",
    category: "Creation & Learning",
    tagline: "Curating rare historical insights, mental frameworks, quotes, and research papers.",
    color: "#9d4256"
  },
  {
    id: "curious-mind",
    label: "Curious Mind",
    category: "Creation & Learning",
    tagline: "Driven by a persistent instinct to ask 'Why?' beneath every surface convention.",
    color: "#cf6d17"
  }
];

export const HERO_DATA = {
  name: "AKASH SANKAR",
  tagline: "Indian Nationalist, Thinker, Tech Builder & Curious Mind exploring Civilisation, Law, and Human Nature.",
  subtitle: "Grounded in Bharat's civilisational heritage, driven by strategic realism, constitutional patriotism, and relentless curiosity.",
  rotatingWords: [
    "TECH STUDENT",
    "POLITICAL EXPLORER",
    "UPSC ASPIRANT",
    "AI EXPLORER",
    "CONSTITUTIONAL LAW",
    "HISTORY BUFF",
    "CRITICAL THINKER",
    "VIBE CODER",
    "DEBATE ENTHUSIAST",
    "CURIOUS MIND"
  ],
  scrollIndicator: "EXPLORE THE ARCHIVE ↓"
};

export const WHO_AM_I_DATA = {
  headline: "WHO AM I?",
  lead: "A thinker rooted in Indian civilisational pride, strategic statecraft, and intellectual inquiry.",
  paragraphs: [
    "I am an Indian nationalist and thinker who sees Bharat not merely as an administrative entity created in 1947, but as an ancient, unbroken civilisational state with a profound philosophical and cultural destiny.",
    "My worldview bridges classical Dharmic heritage with modern strategic realism, constitutional patriotism, free-market enterprise, and cutting-edge technology.",
    "I believe in questioning imported Western dogma, decolonising contemporary discourse, and fearlessly defending national unity, cultural continuity, and institutional excellence while relentlessly asking:"
  ],
  inquiries: [
    { question: "Why?", explanation: "Uncovering the civilisational, historical, and structural roots beneath surface debates." },
    { question: "How does it strengthen Bharat?", explanation: "Evaluating institutions, laws, and policies through the prism of national interest and societal resilience." },
    { question: "What is the counterargument?", explanation: "Steelmaning opposing viewpoints to test their coherence against empirical reality and strategic logic." },
    { question: "How do we preserve while advancing?", explanation: "Protecting timeless cultural roots while building a technologically and economically formidable modern nation." }
  ],
  closingNote: "National pride before ideological conformity. Curiosity grounded in conviction, building a stronger future for the nation."
};

export const MIND_NODES: MindNode[] = [
  {
    id: "why",
    label: "Why?",
    category: "Foundation",
    summary: "The primal catalyst for every inquiry.",
    detailedInsight: "Refusing to stop at functional descriptions. Demanding the root cause, hidden incentives, and historical contingency of everything we take for granted.",
    keywords: ["First Principles", "Axioms", "Epistemology"],
    angle: 0,
    distance: 140
  },
  {
    id: "law",
    label: "Law",
    category: "Structure",
    summary: "Constitutional questions, Supreme Court judgments and institutional tension.",
    detailedInsight: "The living arena where individual liberty, state authority, and constitutional morality collide and negotiate boundaries.",
    keywords: ["Article 21", "Basic Structure", "Judicial Review"],
    angle: 36,
    distance: 190
  },
  {
    id: "politics",
    label: "Politics",
    category: "Power",
    summary: "Ideology, secularism, political movements and competing narratives.",
    detailedInsight: "Not a dogma to join, but a complex landscape of power distribution, collective identity, and competing moral frameworks.",
    keywords: ["Secularism", "Ideology", "Pluralism"],
    angle: 72,
    distance: 170
  },
  {
    id: "biology",
    label: "Biology",
    category: "Nature",
    summary: "How biological differences and evolution influence human behaviour.",
    detailedInsight: "Understanding evolved adaptations and physiological predispositions without reducing human destiny to deterministic fatalism.",
    keywords: ["Evolution", "Adaptation", "Physiology"],
    angle: 108,
    distance: 210
  },
  {
    id: "psychology",
    label: "Psychology",
    category: "Mind",
    summary: "Cognitive biases, relational dynamics, and internal incentives.",
    detailedInsight: "The subtle psychological machinery driving why rational humans construct irrational systems and defend tribal narratives.",
    keywords: ["Cognition", "Heuristics", "Subconscious"],
    angle: 144,
    distance: 180
  },
  {
    id: "history",
    label: "History",
    category: "Time",
    summary: "Civilisational memory, path dependency, and cultural evolution.",
    detailedInsight: "How ancient decisions cast long institutional shadows over modern Indian society, politics, and daily social norms.",
    keywords: ["Civilisation", "Lineage", "Precedents"],
    angle: 180,
    distance: 195
  },
  {
    id: "society",
    label: "Society",
    category: "Collectives",
    summary: "The unwritten contracts, hierarchies, and reform movements.",
    detailedInsight: "The continuous negotiation between communal harmony, social reform, caste realities, and progressive universalism.",
    keywords: ["Social Contract", "Tradition", "Reform"],
    angle: 216,
    distance: 175
  },
  {
    id: "technology",
    label: "Technology",
    category: "Future",
    summary: "AI, computation, and tools that reshape human cognitive limits.",
    detailedInsight: "Technology is not just code—it is an amplifier of human capability, transforming how we create, think, and structure civilization.",
    keywords: ["Generative AI", "Vibe Coding", "Interfaces"],
    angle: 252,
    distance: 205
  },
  {
    id: "culture",
    label: "Culture",
    category: "Roots",
    summary: "Kerala heritage, ritual, folklore, aesthetics, and modern life.",
    detailedInsight: "The rich tapestry of Kerala's socio-political history, literary sensibilities, and the perpetual dialogue between ritual tradition and enlightenment.",
    keywords: ["Kerala", "Literature", "Syncretism"],
    angle: 288,
    distance: 185
  },
  {
    id: "behaviour",
    label: "Human Behaviour",
    category: "Patterns",
    summary: "The fascinating intersection of biology, culture, and individual agency.",
    detailedInsight: "Observing everyday social interactions, relational patterns, and status dynamics with the detached empathy of a perpetual observer.",
    keywords: ["Dynamics", "Incentives", "Social Roles"],
    angle: 324,
    distance: 195
  }
];

export const INTELLECTUAL_CATEGORIES: IntellectualCategory[] = [
  {
    id: "law-constitution",
    title: "LAW & CONSTITUTION",
    subtitle: "The architecture of institutional liberty",
    accent: "blue",
    thesis: "Law is the structural canvas where moral philosophy meets the coercive power of the state.",
    topics: [
      "Supreme Court landmark judgments",
      "Constitutional interpretation & living tree doctrine",
      "Article 21 & the expansive right to life and privacy",
      "Individual liberty vs state regulation",
      "Constitutional morality vs popular morality",
      "Fundamental rights & reasonable restrictions"
    ]
  },
  {
    id: "politics-society",
    title: "POLITICS & SOCIETY",
    subtitle: "The space between competing ideological narratives",
    accent: "amber",
    thesis: "Politics is something I explore, not a box I live inside.",
    topics: [
      "Indian political spectrum & ideological currents",
      "Left & Right political philosophy in Indian history",
      "Communism & democratic socialism in Kerala",
      "Hindu nationalism & cultural revivalism",
      "Secularism: Indian pluralism vs French laïcité",
      "Minority rights, representation & social reform",
      "The mechanics of political polarisation & echo chambers"
    ]
  },
  {
    id: "history-culture",
    title: "HISTORY & CULTURE",
    subtitle: "Civilisational memory and Kerala's distinct syncretism",
    accent: "green",
    thesis: "We are the living memory of ancient debates, reform movements, and cultural migrations.",
    topics: [
      "Indian civilisation & philosophical lineages",
      "Kerala's socio-political renaissance & literacy movements",
      "Temple entry proclamations & social emancipation",
      "Tradition vs modernity: what to preserve, what to reform",
      "Folklore, aesthetic rituals & community identity"
    ]
  },
  {
    id: "human-behaviour",
    title: "HUMAN BEHAVIOUR",
    subtitle: "The biology, psychology, and incentives behind our actions",
    accent: "violet",
    thesis: "People rarely act out of sheer malice; they act out of deep evolutionary incentives, cognitive biases, and social conditioning.",
    topics: [
      "Evolutionary psychology & adaptive mechanisms",
      "Gender differences & sociocultural expectations",
      "Human relationships, loyalty & tribal affiliations",
      "Status seeking & institutional hierarchy",
      "Cognitive biases and heuristic decision-making"
    ]
  },
  {
    id: "philosophy",
    title: "PHILOSOPHY",
    subtitle: "The fundamental questions of existence, duty, and freedom",
    accent: "burgundy",
    thesis: "A disciplined commitment to challenging the unquestioned assumptions of our era.",
    topics: [
      "Individual freedom vs social cohesion",
      "Social responsibility & intergenerational duty",
      "Ethics: Deontology, consequentialism, and virtue",
      "Tradition, modernity & nihilism",
      "Universal human rights vs cultural relativism"
    ]
  }
];

export const QUESTIONS_I_KEEP_ASKING: string[] = [
  "Why do societies create the rules they do?",
  "When does protection become control?",
  "Can tradition be preserved while harmful practices are reformed?",
  "Does biology influence society without determining destiny?",
  "Can secularism be both pluralistic and universally consistent?",
  "When does explanation become justification?",
  "How much of human behaviour is biology, and how much is culture?",
  "Can opposing political ideologies both contain valid observations?"
];

export const THINKING_METHODOLOGY = {
  steps: [
    {
      number: "01",
      title: "QUESTION",
      description: "Notice an unexamined assumption, a consensus everyone repeats without verifying, or a sudden institutional anomaly."
    },
    {
      number: "02",
      title: "CHALLENGE THE ASSUMPTION",
      description: "Ask: What if the fundamental premise is flawed? Whose interests does this belief serve? What historical accident produced it?"
    },
    {
      number: "03",
      title: "LOOK FOR EVIDENCE",
      description: "Gather empirical data, biological realities, legal precedents, and historical analogues across different civilizations."
    },
    {
      number: "04",
      title: "BUILD THE COUNTERARGUMENT",
      description: "Construct the strongest possible steelman for the opposing view. Make their argument better than they made it themselves."
    },
    {
      number: "05",
      title: "TEST BOTH SIDES",
      description: "Subject both theories to stress testing: edge cases, extreme conditions, and trade-off analyses."
    },
    {
      number: "06",
      title: "FORM A TENTATIVE CONCLUSION",
      description: "Hold conclusions lightly, prepared to alter them immediately when new evidence or more rigorous logic emerges."
    }
  ],
  quote: "“I don't particularly enjoy arguments where the conclusion is decided before the investigation begins.”"
};

export const POLITICAL_DIMENSIONS: PoliticalAxis[] = [
  {
    id: "civilisational-state",
    dimension: "CIVILISATIONAL CONTINUITY ↔ POST-COLONIAL DOGMA",
    leftPole: "Bharat as a Civilisational State",
    rightPole: "Western Nation-State Construct",
    leftConcept: "Recognises India's 5,000+ year unbroken civilisational memory, Dharmic ethos, and cultural geography that predates 1947.",
    rightConcept: "Views India solely as a fragile administrative entity born in 1947 dependent on European secular and legal models.",
    akashsInquiry: "How do we decolonise Indian intellectual discourse and assert our civilisational identity in the modern geopolitical order?"
  },
  {
    id: "national-security",
    dimension: "STRATEGIC REALISM ↔ NAIVE PACIFISM",
    leftPole: "Strong Sovereign Statecraft",
    rightPole: "Idealistic Non-Alignment",
    leftConcept: "Prioritises robust national defense, border integrity, strategic deterrence, and decisive intelligence to protect sovereignty.",
    rightConcept: "Relies on moral lecturing, passive restraint, and appeasement at the expense of national security interests.",
    akashsInquiry: "Why is a strong, technologically superior military and domestic defense manufacturing essential for peace and economic power?"
  },
  {
    id: "dharmic-pluralism",
    dimension: "GENUINE DHARMIC EQUALITY ↔ SELECTIVE APPEASEMENT",
    leftPole: "Equal Civic Standard & Dharmic Tolerance",
    rightPole: "Vote-Bank Secularism",
    leftConcept: "Advocates Uniform Civil Code (UCC), equal state neutrality without minority appeasement, and reclaiming suppressed temple autonomy.",
    rightConcept: "Defends asymmetric laws, state control exclusively over Hindu religious institutions, and identity-based pandering.",
    akashsInquiry: "Can a truly secular democracy exist while the state controls only Hindu temples and maintains unequal personal laws?"
  },
  {
    id: "economic-nationalism",
    dimension: "ECONOMIC SOVEREIGNTY ↔ SOCIALIST INERTIA",
    leftPole: "Free Enterprise & Industrial Self-Reliance",
    rightPole: "Bureaucratic License Raj",
    leftConcept: "Champions wealth creation, infrastructure blitz, deregulation, digital public goods, and Make-in-India manufacturing.",
    rightConcept: "Clings to redistributive freebie politics, state monopolies, and chronic economic stagnation.",
    akashsInquiry: "How does unleashing private enterprise and manufacturing independence empower the poorest citizens far better than state subsidies?"
  }
];

export const DISAGREE_WITHOUT_HATING = {
  headline: "“Defending civilisational truth with intellectual rigour and civil dialogue.”",
  lead: "Engaging opposing viewpoints not with malice, but by dismantling faulty premises with historical facts, logic, and strategic clarity.",
  perspectives: [
    {
      subject: "Critique of Left-Liberal Historiography",
      nuance: "Addressing how post-independence Indian history was distorted through Marxist lenses that systematically downplayed indigenous achievements, temple architecture, and civilisational resilience while glorifying colonisers."
    },
    {
      subject: "Uniform Civil Code (UCC) & Gender Justice",
      nuance: "Why a progressive, modern democracy must guarantee identical marital, inheritance, and maintenance rights to every Indian woman, irrespective of religious background, fulfilling Article 44 of the Constitution."
    },
    {
      subject: "Freeing Hindu Temples from State Bureaucracy",
      nuance: "Critiquing the blatant constitutional hypocrisy where governments control Hindu temple revenues and administration while minority institutions enjoy complete autonomy under Article 30."
    },
    {
      subject: "Strategic Autonomy & Multipolar World",
      nuance: "Evaluating India's unapologetic foreign policy that places national interest first—balancing global partnerships without bowing to Western moral policing or geopolitical hegemony."
    },
    {
      subject: "Kerala's Cultural Heritage & Civilisational Roots",
      nuance: "Celebrating Kerala's deep Dharmic traditions (Adi Shankara, Sri Narayana Guru, temple arts, martial traditions like Kalaripayattu) while addressing modern ideological subversion and demographic shifts."
    },
    {
      subject: "Decolonising Education & Legal Thought",
      nuance: "Restoring indigenous Indian knowledge systems, Indic jurisprudence, and regional historical icons into mainstream curricula to build national self-confidence."
    }
  ]
};

export const LANDMARK_CASES: LawCase[] = [
  {
    id: "kesavananda",
    caseName: "Kesavananda Bharati v. State of Kerala",
    year: "1973",
    citation: "(1973) 4 SCC 225",
    coreIssue: "Can Parliament amend any and every part of the Constitution, including Fundamental Rights?",
    whyItInterestsMe: "The foundational doctrine that saved Indian constitutional democracy from elected tyranny. It balances parliamentary sovereignty with an unalterable moral spine.",
    constitutionalPrinciple: "The Basic Structure Doctrine — Parliament cannot alter the essential identity and core tenets of the Constitution.",
    benchQuote: "The Constitution is not a mere lawyer's document, it is a vehicle of Life, and its spirit is always the spirit of Age.",
    keyArticles: ["Article 368", "Article 13", "Preamble"]
  },
  {
    id: "maneka",
    caseName: "Maneka Gandhi v. Union of India",
    year: "1978",
    citation: "AIR 1978 SC 597",
    coreIssue: "Can the government impound a passport under 'procedure established by law' without natural justice?",
    whyItInterestsMe: "Transformed Article 21 from a lifeless procedural guarantee into an expansive, substantive fountain of human dignity and fair play.",
    constitutionalPrinciple: "Substantive Due Process — Any law depriving personal liberty must be 'just, fair, and reasonable', not arbitrary or oppressive.",
    benchQuote: "Procedure must be right and just and fair and not arbitrary, fanciful or oppressive.",
    keyArticles: ["Article 21", "Article 14", "Article 19"]
  },
  {
    id: "puttaswamy",
    caseName: "Justice K.S. Puttaswamy v. Union of India",
    year: "2017",
    citation: "(2017) 10 SCC 1",
    coreIssue: "Is privacy a fundamental right under the Indian Constitution in an era of biometric data and digital surveillance?",
    whyItInterestsMe: "A masterpiece of modern jurisprudence connecting bodily autonomy, informational privacy, and spatial privacy into a single golden thread.",
    constitutionalPrinciple: "Right to Privacy is an intrinsic part of the Right to Life and Personal Liberty under Article 21.",
    benchQuote: "Privacy is the ultimate guarantee against totalitarian intrusion into the private sanctum of the individual.",
    keyArticles: ["Article 21", "Part III"]
  },
  {
    id: "bommai",
    caseName: "S.R. Bommai v. Union of India",
    year: "1994",
    citation: "(1994) 3 SCC 1",
    coreIssue: "Can the Union arbitrarily dismiss state governments under Article 356 (President's Rule)?",
    whyItInterestsMe: "The shield of Indian federalism. It established that secularism and federalism are basic structure elements subject to judicial review.",
    constitutionalPrinciple: "Federalism and Secularism are Basic Structure components; Article 356 proclamation is subject to judicial review.",
    benchQuote: "Secularism is a part of the basic structure of the Constitution. The State has no religion.",
    keyArticles: ["Article 356", "Article 355", "Federal Structure"]
  },
  {
    id: "shreya",
    caseName: "Shreya Singhal v. Union of India",
    year: "2015",
    citation: "(2015) 5 SCC 1",
    coreIssue: "Is Section 66A of the IT Act (criminalising 'offensive' online speech) unconstitutionally vague?",
    whyItInterestsMe: "A milestone for free digital speech in India. It delineated the vital difference between discussion, advocacy, and direct incitement.",
    constitutionalPrinciple: "Vagueness and overbreadth in penal statutes chilling free speech violate Article 19(1)(a).",
    benchQuote: "Mere discussion or even advocacy of a cause, howsoever unpopular, is at the heart of Article 19(1)(a).",
    keyArticles: ["Article 19(1)(a)", "Article 19(2)", "IT Act §66A"]
  },
  {
    id: "navtej",
    caseName: "Navtej Singh Johar v. Union of India",
    year: "2018",
    citation: "(2018) 10 SCC 1",
    coreIssue: "Does Section 377 IPC criminalising consensual same-sex relations violate fundamental rights?",
    whyItInterestsMe: "Celebration of constitutional morality over majoritarian prejudice, restoring individual self-determination and love.",
    constitutionalPrinciple: "Constitutional Morality triumphs over social morality; sexual orientation is an essential attribute of privacy and dignity.",
    benchQuote: "History owes an apology to the members of this community and their families for the delay in providing redressal.",
    keyArticles: ["Article 14", "Article 15", "Article 19", "Article 21"]
  },
  {
    id: "vishaka",
    caseName: "Vishaka v. State of Rajasthan",
    year: "1997",
    citation: "(1997) 6 SCC 241",
    coreIssue: "Absence of domestic legislation protecting women from workplace sexual harassment.",
    whyItInterestsMe: "Judicial statesmanship using international human rights covenants (CEDAW) to fill a legislative vacuum and guarantee gender equality.",
    constitutionalPrinciple: "Fundamental right to work with dignity free from sexual harassment under Articles 14, 19(1)(g), and 21.",
    benchQuote: "Gender equality includes protection from sexual harassment and right to work with dignity.",
    keyArticles: ["Article 14", "Article 19(1)(g)", "Article 21", "CEDAW"]
  },
  {
    id: "sawhney",
    caseName: "Indra Sawhney v. Union of India",
    year: "1992",
    citation: "AIR 1993 SC 447",
    coreIssue: "Scope and extent of reservations for Other Backward Classes (OBCs) under Article 16(4).",
    whyItInterestsMe: "A profound balancing act between social justice, historical restitution, efficiency of administration, and the 50% cap doctrine.",
    constitutionalPrinciple: "Affirmative action is an aspect of substantive equality; creamy layer exclusion and 50% limit preserve balance.",
    benchQuote: "Equality of opportunity must be substantive, but reservation cannot consume the rule itself.",
    keyArticles: ["Article 15(4)", "Article 16(4)", "Article 335"]
  }
];

export const UNCERTAINTIES: UncertaintyTension[] = [
  {
    id: "bio-culture",
    poleA: "Biological Predispositions",
    poleB: "Cultural Construction",
    question: "Where do innate biological inclinations end, and where does cultural conditioning begin?",
    exploration: "Acknowledging evolutionary cognitive wiring while refusing to let biology become an excuse for moral complacency.",
    status: "evolving"
  },
  {
    id: "freedom-stability",
    poleA: "Individual Liberty",
    poleB: "Social Order & Stability",
    question: "How much individual deviance can a stable society tolerate before social bonds fracture?",
    exploration: "Total freedom risks atomised isolation; total stability risks stagnant oppression. Finding the dynamic tension point.",
    status: "unresolved"
  },
  {
    id: "tradition-reform",
    poleA: "Sacred Heritage & Rituals",
    poleB: "Enlightened Social Reform",
    question: "Can an ancient cultural identity survive when all its foundational hierarchies are reformed?",
    exploration: "Preserving spiritual depth, community warmth, and art while fearlessly dismantling casteism and gender suppression.",
    status: "paradox"
  },
  {
    id: "secular-community",
    poleA: "Universal Secular Law",
    poleB: "Plural Community Autonomy",
    question: "How can the state guarantee universal rights while respecting the distinct self-governance of diverse faiths?",
    exploration: "Balancing the ideal of a uniform civic code against the legitimate historical fears of cultural assimilation.",
    status: "evolving"
  },
  {
    id: "autonomy-responsibility",
    poleA: "Personal Autonomy",
    poleB: "Intergenerational Duty",
    question: "To what extent do we owe our life choices to our ancestors, family, and future descendants?",
    exploration: "Living in the modern hyper-individualist era while feeling the gravitational pull of filial gratitude and cultural duty.",
    status: "unresolved"
  },
  {
    id: "tech-humanity",
    poleA: "AI Augmentation",
    poleB: "Organic Human Consciousness",
    question: "Will synthetic intelligence deepen human self-discovery or atrophy our capacity for deep reflection?",
    exploration: "Embracing generative AI as an intellectual amplifier while fiercely guarding our poetic, embodied humanity.",
    status: "evolving"
  }
];

export const CREATIVE_WORKS: CreativeWork[] = [
  {
    id: "c1",
    title: "Akash // Contemplative Study I",
    concept: "Editorial photographic portrait capturing quiet intensity, candid reflection, and intellectual presence.",
    prompt: "Authentic 35mm candid portrait, natural warm ambient lighting, subtle depth of field, warm earth tones, editorial magazine aesthetic, contemplative mood --ar 4:5",
    mood: "Reflective, Grounded, Warm Earth & Slate",
    experiment: "Capturing candid intellectual presence and calm conviction in natural light.",
    aspectRatio: "portrait",
    imageUrl: "https://i.ibb.co/XZ7RqZPN/file-0000000007588211a18c81286b817cd9.png",
    tags: ["Portrait", "Akash Sankar", "Editorial", "Candid"]
  },
  {
    id: "c2",
    title: "Akash // Contemplative Study II",
    concept: "Natural character capture highlighting thoughtful posture, observant gaze, and genuine connection.",
    prompt: "Cinematic medium portrait, soft golden hour side-lighting, organic bokeh, tactile texture, refined warm tone grading --ar 4:5",
    mood: "Warm, Authentic, Golden Saffron & Charcoal",
    experiment: "Exploring the intersection of personal portraiture and civilisational thought.",
    aspectRatio: "portrait",
    imageUrl: "https://i.ibb.co/m5xrSQg5/IMG-20260831-002216.png",
    tags: ["Portrait", "Character Study", "Natural Light", "Warmth"]
  },
  {
    id: "c3",
    title: "Akash // In the Everyday Element",
    concept: "Candid lifestyle capture in everyday spaces—observing, questioning, and engaging with the world.",
    prompt: "Documentary style street photography, authentic candid moment, balanced daylight, natural framing, Leica M11 aesthetic --ar 4:5",
    mood: "Dynamic, Observational, Crisp & Modern",
    experiment: "Documenting authentic everyday presence and intellectual curiosity in motion.",
    aspectRatio: "portrait",
    imageUrl: "https://i.ibb.co/fdNtMrZH/file-000000009dcc82118468ea616ae4bd9e.png",
    tags: ["Street & Space", "Akash Sankar", "Documentary", "Life"]
  },
  {
    id: "c4",
    title: "Civilisational Temple Geometry & Flame",
    concept: "High-contrast study of traditional temple oil lamps, bronze craftsmanship, and sacred sacred geometry.",
    prompt: "High-speed macro capture of ritual temple oil lamp flame during a midnight ceremony in Kerala, dancing embers, intricate bronze craftsmanship, rich saffron glow against deep charcoal shadows, spiritual intensity, Hasselblad medium format --ar 1:1",
    mood: "Sacred, Resolute, Saffron & Gold",
    experiment: "Exploring the sacred aesthetics and living memory of Dharmic traditions.",
    aspectRatio: "square",
    imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=80",
    tags: ["Dharmic Heritage", "Sacred Flame", "Kerala", "Aesthetics"]
  },
  {
    id: "c5",
    title: "Bharat: Civilisation & Future Monolith",
    concept: "Architectural synthesis contrasting ancient Indian stone mandapas with futuristic statecraft institutions.",
    prompt: "Cinematic wide angle, ancient Indian stone pavilion standing in harmonious contrast against futuristic research monoliths under a twilight sky, subtle saffron and sapphire gradient, architectural digest cover style --ar 16:9",
    mood: "Monumental, Proud, Twilight Sapphire & Saffron",
    experiment: "Visualising the civilisational continuity of Bharat across millennia.",
    aspectRatio: "landscape",
    imageUrl: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1200&q=80",
    tags: ["Civilisational State", "Architecture", "Heritage", "Scale"]
  },
  {
    id: "c6",
    title: "The Constitutional Sanctum",
    concept: "Surreal fusion of classical Indic jurisprudence symbols and modern legal architecture.",
    prompt: "Surreal architectural interior of a transcendent Supreme Court library, floating marble tablets inscribed with Sanskrit and constitutional maxims, volumetric golden dust, monolithic stone columns, minimalist lighting --ar 4:5",
    mood: "Solemn, Intellectual, Warm Saffron & Basalt",
    experiment: "Visualising the metaphysical gravity of constitutional governance.",
    aspectRatio: "portrait",
    imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80",
    tags: ["Jurisprudence", "Constitution", "Statecraft", "Metaphor"]
  }
];

export const TECH_BUILDER_DATA = {
  title: "THE BUILDER SIDE",
  subtitle: "Technology as a medium for curiosity and experimentation.",
  lead: "I don't look at code simply as syntax or career utility. For me, software and artificial intelligence are interactive canvases to test ideas, simulate mental models, and build cinematic digital experiences.",
  explorations: [
    {
      title: "Generative AI & LLMs",
      description: "Harnessing foundation models as intellectual thought partners, dialectical sparring assistants, and synthesis tools."
    },
    {
      title: "Vibe Coding & Rapid Prototyping",
      description: "Iterating directly from conceptual intuition to functional applications through natural language and modern toolchains."
    },
    {
      title: "Interactive Web Interfaces",
      description: "Crafting fluid, tactile digital spaces that treat typography, spatial layout, and motion as editorial narrative mediums."
    },
    {
      title: "3D & Canvas Mathematics",
      description: "Experimenting with Three.js, shaders, and particle systems to create ambient metaphors for consciousness and curiosity."
    }
  ]
};

export const HOBBIES_DATA: HobbyItem[] = [
  {
    id: "cafes",
    icon: "☕",
    title: "Cafés & Everyday Spaces",
    subtitle: "Observation decks for human life",
    reflection: "Sitting in corner tables with a notebook, observing how people converse, hesitate, laugh, and present themselves to the world.",
    category: "lifestyle"
  },
  {
    id: "reading",
    icon: "📚",
    title: "Reading & Marginalia",
    subtitle: "Conversing with thinkers across centuries",
    reflection: "Filling book margins with counter-arguments, arrows, and exclamation marks. Non-fiction, legal history, and political philosophy.",
    category: "intellect"
  },
  {
    id: "law",
    icon: "⚖️",
    title: "Law & Judgments",
    subtitle: "The elegance of judicial reasoning",
    reflection: "Reading dissenting opinions in Supreme Court judgments to understand how principles of liberty fight against the tide.",
    category: "intellect"
  },
  {
    id: "psychology",
    icon: "🧠",
    title: "Psychology & Incentives",
    subtitle: "Deciphering human irrationality",
    reflection: "Understanding why smart individuals rationalize irrational tribal stances and how status games govern social dynamics.",
    category: "intellect"
  },
  {
    id: "cinema",
    icon: "🎬",
    title: "Movies & Storytelling",
    subtitle: "Cinematic narratives that linger",
    reflection: "Appreciating films that respect nuance and complexity over easy moralizing. A24, Malayalam auteur cinema, and character studies.",
    category: "culture"
  },
  {
    id: "visual",
    icon: "🎨",
    title: "Visual Creativity",
    subtitle: "AI imagecraft & aesthetic design",
    reflection: "Designing visual atmospheres, experimenting with lighting, cinematography prompts, and surreal metaphorical scenes.",
    category: "creation"
  },
  {
    id: "ai",
    icon: "🤖",
    title: "AI & Emerging Tech",
    subtitle: "Frontiers of synthetic intellect",
    reflection: "Exploring prompt engineering, LLM architectures, and how AI challenges our definitions of creativity and authorship.",
    category: "creation"
  },
  {
    id: "coding",
    icon: "💻",
    title: "Creative Technology",
    subtitle: "Building digital spaces",
    reflection: "Crafting modern, responsive web experiences with React, TypeScript, and fluid animations that feel alive.",
    category: "creation"
  },
  {
    id: "politics",
    icon: "🇮🇳",
    title: "Indian Politics & Society",
    subtitle: "The world's largest democratic experiment",
    reflection: "Following electoral shifts, ideological battles, historical speeches, and constitutional crises with analytical fascination.",
    category: "intellect"
  },
  {
    id: "kerala",
    icon: "🌴",
    title: "Kerala & Culture",
    subtitle: "Roots, history, and literature",
    reflection: "Staying deeply connected to Malayalam literature, cultural debates, progressive social milestones, and coastal life.",
    category: "culture"
  },
  {
    id: "debate",
    icon: "🗣️",
    title: "Debate & Dialectic",
    subtitle: "Testing arguments against fire",
    reflection: "Engaging in spirited, good-faith debates where both sides leave with a sharper, more nuanced grasp of the truth.",
    category: "lifestyle"
  }
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: "phase-1",
    phase: "THE CURIOUS KID",
    descriptor: "Endless 'Why?'s & Disassembled Toys",
    reflection: "A childhood defined by constantly asking why things are the way they are, annoying elders with endless follow-ups, and devouring encyclopedias.",
    manifesto: "The foundation: an instinctive distrust of 'because that's just how it is.'"
  },
  {
    id: "phase-2",
    phase: "THE EXPLORER",
    descriptor: "Stumbling into History, Culture & Books",
    reflection: "Wandering through diverse domains—history, Kerala's unique social reforms, world politics, and psychology—discovering that everything is connected.",
    manifesto: "Realizing no single discipline has a monopoly on understanding human nature."
  },
  {
    id: "phase-3",
    phase: "THE DEBATER",
    descriptor: "Testing Arguments & Learning to Steelman",
    reflection: "Entering the arena of debate, discovering the thrill of defending both sides of complex motions, and learning that the best way to understand an idea is to argue against your own bias.",
    manifesto: "Developing intellectual empathy: arguing to discover truth, not to score points."
  },
  {
    id: "phase-4",
    phase: "THE BUILDER",
    descriptor: "Merging Technology, AI & Creative Expression",
    reflection: "Discovering code and generative AI as modern levers to manifest ideas, design digital archives, and prototype interactive concepts without friction.",
    manifesto: "Technology as an extension of the mind's curiosity."
  },
  {
    id: "phase-5",
    phase: "THE ASPIRANT",
    descriptor: "UPSC, Constitutional Law & Public Policy",
    reflection: "Deepening study into India's constitutional governance, institutional mechanics, economic challenges, and civilisational trajectory.",
    manifesto: "Bridging philosophical inquiry with structural, real-world governance."
  },
  {
    id: "phase-6",
    phase: "THE PERSON STILL FIGURING IT OUT",
    descriptor: "Present Day & The Infinite Horizon",
    reflection: "Comfortable with ambiguity. Knowing that true maturity lies in embracing what we don't know and staying relentlessly curious.",
    manifesto: "The journey is open-ended, and that is where the beauty lives."
  }
];

export const RANDOM_FACTS = [
  "Can turn one single question into twenty unforeseen follow-up questions.",
  "Enjoys playing devil's advocate just to test if a popular consensus holds water.",
  "Can accidentally turn a casual café conversation into an intense constitutional theory seminar.",
  "Loves digging up obscure Supreme Court minority dissents that later became law.",
  "Enjoys exploring both sides of taboo and controversial questions without fear.",
  "Maintains a dangerous, incurable relationship with the phrase 'What if...?'",
  "Sometimes overthinks the smallest everyday sociological interaction.",
  "Spends hours tweaking prompt tokens to discover unexpected AI visual aesthetics.",
  "Can spend far too long analysing the historical origins of a single common phrase."
];

export const PHILOSOPHY_QUOTES = [
  { quote: "Curiosity before certainty.", author: "Core Tenet" },
  { quote: "Question the assumption.", author: "Epistemic Habit" },
  { quote: "Understand before judging.", author: "Ethical Stance" },
  { quote: "Explain ≠ justify.", author: "Analytical Discipline" },
  { quote: "Disagreement doesn't require disrespect.", author: "Civic Principle" },
  { quote: "Change your mind when the evidence changes.", author: "Rational Humility" }
];

export const CURRENTLY_EXPLORING: ExploringCard[] = [
  {
    id: "upsc",
    topic: "UPSC & Indian Governance",
    domain: "Institutions & Policy",
    currentInquiry: "Mastering the structural intersection of constitutional law, economic development, international relations, and administrative ethics.",
    status: "Active Exploration"
  },
  {
    id: "const-law",
    topic: "Constitutional Jurisprudence",
    domain: "Law",
    currentInquiry: "Examining evolving doctrines around privacy, federalism, free speech on digital platforms, and judicial review limits.",
    status: "Deep Dive"
  },
  {
    id: "gen-ai",
    topic: "Generative AI & Agentic Systems",
    domain: "Technology",
    currentInquiry: "Testing multimodal AI pipelines, LLM reasoning bounds, and next-generation interactive human-AI interfaces.",
    status: "Daily Experiments"
  },
  {
    id: "vibe-coding",
    topic: "Vibe Coding & Full-Stack Interfaces",
    domain: "Software Craft",
    currentInquiry: "Building highly polished, tactile, bespoke web experiences with React, TypeScript, and modern styling architectures.",
    status: "Building Projects"
  },
  {
    id: "human-behaviour",
    topic: "Evolutionary Human Behaviour",
    domain: "Psychology & Biology",
    currentInquiry: "Reading on cognitive heuristics, status signalling, mating strategies, and institutional evolution.",
    status: "Literature Study"
  },
  {
    id: "pol-phil",
    topic: "Political Philosophy & Indian Statecraft",
    domain: "Philosophy",
    currentInquiry: "Comparing classical Indian traditions of statecraft (Kautilya, Ashoka) with modern Western liberal constitutionalism.",
    status: "Comparative Inquiry"
  },
  {
    id: "visual-storytelling",
    topic: "Cinematic Visual Storytelling",
    domain: "Creativity",
    currentInquiry: "Designing cinematic lighting styles, atmospheric scenes, and character-driven visual prompts using image AI.",
    status: "Creative Studio"
  }
];

export const FOOTER_DATA = {
  quote: "“Still asking questions.”",
  name: "AKASH SANKAR",
  email: "aakashkshankar@gmail.com",
  socials: [
    { name: "Instagram", url: "https://instagram.com", placeholderNote: "Add later" },
    { name: "GitHub", url: "https://github.com", placeholderNote: "Add later" },
    { name: "LinkedIn", url: "https://linkedin.com", placeholderNote: "Add later" },
    { name: "Email", url: "mailto:aakashkshankar@gmail.com", placeholderNote: "Direct Link" }
  ],
  copyright: "© 2026 Akash Sankar. Crafted as a digital mind archive."
};
