export type PortfolioLocale = "en" | "km";

export interface PortfolioProject {
  id: string;
  number: string;
  category: string;
  title: string;
  period: string;
  summary: string;
  contribution: string;
  stack: string[];
  note: string;
  href?: string;
}

export interface PortfolioExperience {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface PortfolioSkillGroup {
  title: string;
  skills: string[];
}

export interface PortfolioCopy {
  labels: {
    skip: string;
    location: string;
    focus: string;
    selectedWork: string;
    selectedWorkIntro: string;
    contribution: string;
    experience: string;
    experienceIntro: string;
    about: string;
    education: string;
    expected: string;
    skills: string;
    skillsIntro: string;
    contact: string;
    viewRepository: string;
    openToWork: string;
    threeDExperiment: string;
    backToTop: string;
  };
  nav: {
    work: string;
    experience: string;
    about: string;
    skills: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    availability: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    focusTitle: string;
    focusItems: { title: string; description: string; tools: string[] }[];
    stackLabel: string;
    stack: string[];
    location: string;
    education: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    items: PortfolioProject[];
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    items: PortfolioExperience[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    educationTitle: string;
    education: string;
    graduation: string;
    locationTitle: string;
    location: string;
    approachTitle: string;
    approach: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    groups: PortfolioSkillGroup[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    emailLabel: string;
    email: string;
    socials: { label: string; href: string }[];
  };
  footer: {
    statement: string;
    builtWith: string;
    rights: string;
  };
}

export const portfolioContent: Record<PortfolioLocale, PortfolioCopy> = {
  en: {
    labels: {
      skip: "Skip to content",
      location: "Based in Phnom Penh, Cambodia",
      focus: "What I work on",
      selectedWork: "Selected work",
      selectedWorkIntro: "A selection of engineering work across product development, data, and applied AI.",
      contribution: "My contribution",
      experience: "Experience",
      experienceIntro: "A mix of hands-on engineering, project coordination, and student leadership.",
      about: "A little about me",
      education: "Education",
      expected: "Expected graduation",
      skills: "Technical toolkit",
      skillsIntro: "Technologies I have used in coursework, internships, and independent projects.",
      contact: "Get in touch",
      viewRepository: "View repository",
      openToWork: "Open to internship opportunities",
      threeDExperiment: "Explore the 3D experiment",
      backToTop: "Back to top",
    },
    nav: {
      work: "Work",
      experience: "Experience",
      about: "About",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      eyebrow: "SOFTWARE ENGINEERING · PHNOM PENH, CAMBODIA",
      availability: "Open to internship opportunities",
      headline: "Building useful software at the intersection of product and data.",
      description:
        "I’m Sat Panha, a Software Engineering student at CADT working across full-stack development and applied data science. I turn workflows and raw data into practical, reliable software.",
      primaryCta: "Explore selected work",
      secondaryCta: "Let’s connect",
      focusTitle: "What I work on",
      focusItems: [
        {
          title: "Full-stack products",
          description: "From requirements and data models to APIs and user interfaces.",
          tools: ["React", "Next.js", "NestJS"],
        },
        {
          title: "Data & intelligent systems",
          description: "Preparing data, building retrieval pipelines, and evaluating ML models.",
          tools: ["Python", "SQL", "BM25"],
        },
        {
          title: "Engineering delivery",
          description: "Testing, integration, containerization, and CI/CD workflows.",
          tools: ["PostgreSQL", "Docker", "GitHub Actions"],
        },
      ],
      stackLabel: "Tools in my day-to-day work",
      stack: ["TypeScript", "Python", "React", "NestJS", "PostgreSQL", "Docker"],
      location: "Phnom Penh, Cambodia",
      education: "CADT · BCS Software Engineering",
    },
    projects: {
      eyebrow: "01 / SELECTED WORK",
      title: "Projects with a purpose.",
      intro:
        "I enjoy working on systems where software engineering meets real operational, educational, or data problems.",
      items: [
        {
          id: "traffic",
          number: "01",
          category: "COMPUTER VISION · APPLIED ML",
          title: "AI Traffic Detection & Adaptive Control",
          period: "2026 — Present",
          summary:
            "A traffic-monitoring prototype that detects and counts vehicles across four camera feeds, then adjusts green-light duration using traffic volume.",
          contribution:
            "Prepared UA-DETRAC data for YOLO, compared YOLOv5 and YOLOv8, and built a Python, OpenCV, and PyTorch prototype with adaptive timing logic.",
          stack: ["Python", "YOLOv5", "YOLOv8", "OpenCV", "PyTorch", "PySide6"],
          note: "Public repository",
          href: "https://github.com/CPF-CADT/object-detection-for-traffic-using-yolo",
        },
        {
          id: "legalrag",
          number: "02",
          category: "INFORMATION RETRIEVAL · NLP",
          title: "LegalRAG — Khmer Legal Search",
          period: "2026",
          summary:
            "A Khmer-first legal search and question-answering project focused on making Cambodian legal documents easier to retrieve and understand.",
          contribution:
            "Building the BM25 baseline: cleaning OCR text, normalizing Khmer content, restoring metadata, indexing articles, and evaluating retrieval quality.",
          stack: ["Python", "BM25", "OCR", "Khmer text processing", "Information Retrieval"],
          note: "Academic research project",
        },
        {
          id: "crm",
          number: "03",
          category: "FULL-STACK ENGINEERING",
          title: "Multi-tenant CRM Platform",
          period: "2026",
          summary:
            "A customer and sales management platform developed in a two-person team across a six-sprint Agile delivery cycle.",
          contribution:
            "Designed PostgreSQL schemas, implemented NestJS APIs, integrated React and TypeScript workflows, and tested service interactions. Employer project details remain private.",
          stack: ["NestJS", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"],
          note: "Private internship project",
        },
        {
          id: "domrov",
          number: "04",
          category: "PRODUCT ENGINEERING · TEAM LEADERSHIP",
          title: "Domrov LMS",
          period: "2025 — 2026",
          summary:
            "A learning management platform designed to support assignment submission, automated evaluation, feedback, and class collaboration.",
          contribution:
            "Led frontend development and project coordination, translating academic workflows into structured user-facing features and coordinating delivery across the team.",
          stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
          note: "Academic capstone project",
        },
      ],
    },
    experience: {
      eyebrow: "02 / EXPERIENCE",
      title: "How I work with people and teams.",
      intro:
        "I bring together software delivery, structured problem-solving, and the ability to coordinate work across different roles.",
      items: [
        {
          id: "cambodiasoft",
          role: "Software Developer Intern",
          organization: "CAMBODIASOFT",
          period: "2026",
          description:
            "Worked in a two-person team on a CRM platform. Contributed to requirements analysis, relational database design, NestJS APIs, React interfaces, integration testing, and deployment preparation.",
        },
        {
          id: "jakrah",
          role: "Part-time Project Coordinator",
          organization: "Jakrah Studio",
          period: "Project coordination",
          description:
            "Supported project coordination and communication, helping keep tasks, people, and delivery activities aligned.",
        },
        {
          id: "csa",
          role: "Head of Project & Event Department",
          organization: "CADT Student Association",
          period: "Student leadership",
          description:
            "Led project and event coordination, supporting planning, team alignment, and execution of student activities.",
        },
        {
          id: "coach",
          role: "Leadership Program Coach",
          organization: "Cambodia Academy of Digital Technology",
          period: "2026 — Present",
          description:
            "Coaching first-year students on academic adjustment, goal-setting, personal development, and early career direction.",
        },
      ],
    },
    about: {
      eyebrow: "03 / ABOUT",
      title: "Engineering is more than writing code.",
      paragraphs: [
        "I’m studying Software Engineering at the Cambodia Academy of Digital Technology. My experience spans full-stack applications, data processing, information retrieval, and machine-learning prototypes.",
        "I enjoy understanding the problem before choosing the technology. That means asking better questions, mapping workflows, designing clear data structures, and validating the result through testing.",
        "I also value communication and team coordination. I’m interested in building dependable products with people who care about both technical quality and the people using the software.",
      ],
      educationTitle: "Cambodia Academy of Digital Technology",
      education: "Bachelor of Computer Science · Software Engineering",
      graduation: "Expected 2027",
      locationTitle: "Location",
      location: "Phnom Penh, Cambodia",
      approachTitle: "How I approach work",
      approach:
        "Understand the workflow. Design the system. Build in small steps. Test what matters. Improve with feedback.",
    },
    skills: {
      eyebrow: "04 / TOOLKIT",
      title: "Tools I use to build and solve problems.",
      intro:
        "A practical toolkit developed through academic projects, internship work, and independent learning.",
      groups: [
        {
          title: "Programming languages",
          skills: ["TypeScript", "JavaScript", "Python", "Dart", "SQL", "Java"],
        },
        {
          title: "Frontend & mobile",
          skills: ["React", "Next.js", "Flutter", "Tailwind CSS", "Responsive UI"],
        },
        {
          title: "Backend & APIs",
          skills: ["NestJS", "FastAPI", "Node.js", "REST APIs", "Authentication", "RBAC"],
        },
        {
          title: "Data & applied AI",
          skills: ["PostgreSQL", "Redis", "MongoDB", "Machine Learning", "BM25", "OCR", "NLP"],
        },
        {
          title: "Engineering workflow",
          skills: ["Git", "Docker", "Docker Compose", "GitHub Actions", "CI/CD", "API testing"],
        },
        {
          title: "Product & delivery",
          skills: ["Requirements Analysis", "Database Design", "Agile", "Project Coordination"],
        },
      ],
    },
    contact: {
      eyebrow: "05 / CONTACT",
      title: "Have a good problem to solve?",
      description:
        "I’m open to internship opportunities and conversations around software engineering, data engineering, and applied AI. If you’re building something useful, I’d be glad to connect.",
      emailLabel: "Email",
      email: "satpanha618@gmail.com",
      socials: [
        { label: "GitHub", href: "https://github.com/satpanha" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/sat-panha/" },
      ],
    },
    footer: {
      statement: "Thoughtful software. Practical outcomes.",
      builtWith: "Designed and built with Next.js, TypeScript, and care.",
      rights: "Sat Panha",
    },
  },
  km: {
    labels: {
      skip: "រំលងទៅមាតិកា",
      location: "មានទីតាំងនៅភ្នំពេញ ប្រទេសកម្ពុជា",
      focus: "អ្វីដែលខ្ញុំធ្វើ",
      selectedWork: "ស្នាដៃដែលបានជ្រើសរើស",
      selectedWorkIntro: "ស្នាដៃផ្នែកវិស្វកម្មលើការអភិវឌ្ឍផលិតផល ទិន្នន័យ និង AI អនុវត្តជាក់ស្តែង។",
      contribution: "ការរួមចំណែករបស់ខ្ញុំ",
      experience: "បទពិសោធន៍",
      experienceIntro: "រួមមានការអភិវឌ្ឍកម្មវិធី ការសម្របសម្រួលគម្រោង និងភាពជាអ្នកដឹកនាំនិស្សិត។",
      about: "អំពីខ្ញុំ",
      education: "ការសិក្សា",
      expected: "រំពឹងថានឹងបញ្ចប់ការសិក្សា",
      skills: "ជំនាញបច្ចេកទេស",
      skillsIntro: "បច្ចេកវិទ្យាដែលខ្ញុំបានប្រើក្នុងគម្រោងសិក្សា កម្មសិក្សា និងគម្រោងផ្ទាល់ខ្លួន។",
      contact: "ទាក់ទងមកខ្ញុំ",
      viewRepository: "មើល Repository",
      openToWork: "កំពុងស្វែងរកឱកាសកម្មសិក្សា",
      threeDExperiment: "សាកល្បង Portfolio បែប 3D",
      backToTop: "ត្រឡប់ទៅខាងលើ",
    },
    nav: {
      work: "គម្រោង",
      experience: "បទពិសោធន៍",
      about: "អំពីខ្ញុំ",
      skills: "ជំនាញ",
      contact: "ទំនាក់ទំនង",
    },
    hero: {
      eyebrow: "វិស្វកម្មសូហ្វវែរ · ភ្នំពេញ ប្រទេសកម្ពុជា",
      availability: "កំពុងស្វែងរកឱកាសកម្មសិក្សា",
      headline: "បង្កើតកម្មវិធីដែលមានប្រយោជន៍ ដោយភ្ជាប់ការអភិវឌ្ឍផលិតផល និងទិន្នន័យ។",
      description:
        "ខ្ញុំឈ្មោះ សាត ពញ្ញា ជានិស្សិតវិស្វកម្មសូហ្វវែរនៅ CADT ដែលមានបទពិសោធន៍លើ Full-stack Development និង Applied Data Science។ ខ្ញុំចូលចិត្តបម្លែងលំហូរការងារ និងទិន្នន័យទៅជាកម្មវិធីដែលអាចប្រើប្រាស់បាន និងមានភាពជឿជាក់។",
      primaryCta: "មើលគម្រោងដែលបានជ្រើសរើស",
      secondaryCta: "ទាក់ទងមកខ្ញុំ",
      focusTitle: "អ្វីដែលខ្ញុំធ្វើ",
      focusItems: [
        {
          title: "ផលិតផល Full-stack",
          description: "ចាប់ពីការវិភាគតម្រូវការ និងរចនាទិន្នន័យ រហូតដល់ API និង User Interface។",
          tools: ["React", "Next.js", "NestJS"],
        },
        {
          title: "ទិន្នន័យ និងប្រព័ន្ធឆ្លាតវៃ",
          description: "រៀបចំទិន្នន័យ បង្កើត Retrieval Pipeline និងវាយតម្លៃម៉ូដែល Machine Learning។",
          tools: ["Python", "SQL", "BM25"],
        },
        {
          title: "ការអនុវត្តការងារវិស្វកម្ម",
          description: "Testing, Integration, Containerization និងដំណើរការ CI/CD។",
          tools: ["PostgreSQL", "Docker", "GitHub Actions"],
        },
      ],
      stackLabel: "បច្ចេកវិទ្យាដែលខ្ញុំប្រើ",
      stack: ["TypeScript", "Python", "React", "NestJS", "PostgreSQL", "Docker"],
      location: "ភ្នំពេញ ប្រទេសកម្ពុជា",
      education: "CADT · បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ",
    },
    projects: {
      eyebrow: "០១ / គម្រោងដែលបានជ្រើសរើស",
      title: "គម្រោងដែលមានគោលបំណងច្បាស់លាស់។",
      intro:
        "ខ្ញុំចូលចិត្តបង្កើតប្រព័ន្ធដែលភ្ជាប់វិស្វកម្មសូហ្វវែរជាមួយបញ្ហាពិតក្នុងការងារ ការអប់រំ និងទិន្នន័យ។",
      items: [
        {
          id: "traffic",
          number: "០១",
          category: "COMPUTER VISION · APPLIED ML",
          title: "ប្រព័ន្ធសម្គាល់ចរាចរណ៍ និងគ្រប់គ្រងភ្លើងសញ្ញាឆ្លាតវៃ",
          period: "២០២៦ — បច្ចុប្បន្ន",
          summary:
            "គំរូប្រព័ន្ធត្រួតពិនិត្យចរាចរណ៍ ដែលសម្គាល់ និងរាប់យានយន្តពីកាមេរ៉ាចំនួនបួន ហើយកែសម្រួលរយៈពេលភ្លើងបៃតងតាមបរិមាណចរាចរណ៍។",
          contribution:
            "រៀបចំទិន្នន័យ UA-DETRAC សម្រាប់ YOLO ប្រៀបធៀប YOLOv5 និង YOLOv8 និងបង្កើតគំរូដោយប្រើ Python, OpenCV និង PyTorch ជាមួយ Logic សម្រាប់កែសម្រួលពេលវេលា។",
          stack: ["Python", "YOLOv5", "YOLOv8", "OpenCV", "PyTorch", "PySide6"],
          note: "Repository សាធារណៈ",
          href: "https://github.com/CPF-CADT/object-detection-for-traffic-using-yolo",
        },
        {
          id: "legalrag",
          number: "០២",
          category: "INFORMATION RETRIEVAL · NLP",
          title: "LegalRAG — ប្រព័ន្ធស្វែងរកច្បាប់ជាភាសាខ្មែរ",
          period: "២០២៦",
          summary:
            "គម្រោងស្វែងរក និងឆ្លើយសំណួរអំពីច្បាប់ជាភាសាខ្មែរ ដែលមានគោលដៅធ្វើឱ្យឯកសារច្បាប់កម្ពុជាងាយស្រួលស្វែងរក និងយល់ដឹង។",
          contribution:
            "ទទួលខុសត្រូវលើ BM25 baseline រួមមានការសម្អាតអត្ថបទ OCR ការធ្វើ normalization ភាសាខ្មែរ ការស្ដារ metadata ការធ្វើ index តាមមាត្រា និងការវាយតម្លៃលទ្ធផលស្វែងរក។",
          stack: ["Python", "BM25", "OCR", "Khmer text processing", "Information Retrieval"],
          note: "គម្រោងស្រាវជ្រាវសិក្សា",
        },
        {
          id: "crm",
          number: "០៣",
          category: "FULL-STACK ENGINEERING",
          title: "ប្រព័ន្ធ CRM ពហុអតិថិជន",
          period: "២០២៦",
          summary:
            "ប្រព័ន្ធគ្រប់គ្រងអតិថិជន និងការលក់ ដែលអភិវឌ្ឍដោយក្រុមពីរនាក់ ក្នុងវដ្តការងារ Agile ចំនួនប្រាំមួយ Sprint។",
          contribution:
            "រចនា PostgreSQL schema បង្កើត NestJS API ភ្ជាប់ React និង TypeScript workflow និងធ្វើតេស្តអន្តរកម្មរវាងសេវាកម្ម។ ព័ត៌មានលម្អិតរបស់គម្រោងក្រុមហ៊ុនត្រូវបានរក្សាជាការសម្ងាត់។",
          stack: ["NestJS", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"],
          note: "គម្រោងកម្មសិក្សាឯកជន",
        },
        {
          id: "domrov",
          number: "០៤",
          category: "PRODUCT ENGINEERING · TEAM LEADERSHIP",
          title: "Domrov LMS",
          period: "២០២៥ — ២០២៦",
          summary:
            "ប្រព័ន្ធគ្រប់គ្រងការសិក្សា ដែលគាំទ្រការដាក់កិច្ចការ ការវាយតម្លៃស្វ័យប្រវត្តិ មតិកែលម្អ និងការសហការក្នុងថ្នាក់។",
          contribution:
            "ដឹកនាំការអភិវឌ្ឍ Frontend និងសម្របសម្រួលគម្រោង ដោយបម្លែងលំហូរការងារសិក្សាទៅជាមុខងារសម្រាប់អ្នកប្រើប្រាស់ និងសម្របសម្រួលការងារក្រុម។",
          stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
          note: "គម្រោង Capstone សិក្សា",
        },
      ],
    },
    experience: {
      eyebrow: "០២ / បទពិសោធន៍",
      title: "ការធ្វើការជាមួយមនុស្ស និងក្រុម។",
      intro:
        "ខ្ញុំរួមបញ្ចូលការអភិវឌ្ឍកម្មវិធី ការដោះស្រាយបញ្ហាជាប្រព័ន្ធ និងសមត្ថភាពសម្របសម្រួលការងាររវាងតួនាទីផ្សេងៗ។",
      items: [
        {
          id: "cambodiasoft",
          role: "Software Developer Intern",
          organization: "CAMBODIASOFT",
          period: "២០២៦",
          description:
            "ធ្វើការក្នុងក្រុមពីរនាក់លើប្រព័ន្ធ CRM។ ចូលរួមវិភាគតម្រូវការ រចនាមូលដ្ឋានទិន្នន័យ បង្កើត NestJS API ភ្ជាប់ React Interface ធ្វើ Integration Testing និងរៀបចំសម្រាប់ Deployment។",
        },
        {
          id: "jakrah",
          role: "អ្នកសម្របសម្រួលគម្រោងក្រៅម៉ោង",
          organization: "Jakrah Studio",
          period: "ការសម្របសម្រួលគម្រោង",
          description:
            "គាំទ្រការសម្របសម្រួលគម្រោង និងការទំនាក់ទំនង ដើម្បីឱ្យការងារ ក្រុមការងារ និងសកម្មភាពប្រតិបត្តិការមានភាពស៊ីសង្វាក់គ្នា។",
        },
        {
          id: "csa",
          role: "ប្រធានផ្នែកគម្រោង និងព្រឹត្តិការណ៍",
          organization: "CADT Student Association",
          period: "ភាពជាអ្នកដឹកនាំនិស្សិត",
          description:
            "ដឹកនាំការសម្របសម្រួលគម្រោង និងព្រឹត្តិការណ៍ គាំទ្រការរៀបចំផែនការ ការសហការក្រុម និងការអនុវត្តសកម្មភាពនិស្សិត។",
        },
        {
          id: "coach",
          role: "គ្រូណែនាំកម្មវិធីភាពជាអ្នកដឹកនាំ",
          organization: "Cambodia Academy of Digital Technology",
          period: "២០២៦ — បច្ចុប្បន្ន",
          description:
            "ណែនាំនិស្សិតឆ្នាំទី១អំពីការសម្របខ្លួនក្នុងការសិក្សា ការកំណត់គោលដៅ ការអភិវឌ្ឍខ្លួន និងទិសដៅអាជីពដំបូង។",
        },
      ],
    },
    about: {
      eyebrow: "០៣ / អំពីខ្ញុំ",
      title: "វិស្វកម្មមិនមែនមានតែការសរសេរកូដទេ។",
      paragraphs: [
        "ខ្ញុំកំពុងសិក្សាផ្នែកវិស្វកម្មសូហ្វវែរនៅ Cambodia Academy of Digital Technology។ បទពិសោធន៍របស់ខ្ញុំរួមមាន Full-stack Application ការរៀបចំទិន្នន័យ Information Retrieval និងគំរូ Machine Learning។",
        "ខ្ញុំចូលចិត្តស្វែងយល់ពីបញ្ហាជាមុនសិន មុននឹងជ្រើសរើសបច្ចេកវិទ្យា។ នេះរួមមានការសួរសំណួរឱ្យបានត្រឹមត្រូវ ការវិភាគលំហូរការងារ ការរចនាទិន្នន័យ និងការផ្ទៀងផ្ទាត់លទ្ធផលតាមរយៈ Testing។",
        "ខ្ញុំក៏ឱ្យតម្លៃលើការទំនាក់ទំនង និងការសម្របសម្រួលក្រុមផងដែរ។ ខ្ញុំចង់បង្កើតផលិតផលដែលអាចទុកចិត្តបាន ជាមួយក្រុមដែលយកចិត្តទុកដាក់ទាំងគុណភាពបច្ចេកទេស និងអ្នកប្រើប្រាស់។",
      ],
      educationTitle: "Cambodia Academy of Digital Technology",
      education: "បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ · វិស្វកម្មសូហ្វវែរ",
      graduation: "រំពឹងថានឹងបញ្ចប់នៅឆ្នាំ ២០២៧",
      locationTitle: "ទីតាំង",
      location: "ភ្នំពេញ ប្រទេសកម្ពុជា",
      approachTitle: "របៀបធ្វើការរបស់ខ្ញុំ",
      approach:
        "ស្វែងយល់ពីលំហូរការងារ។ រចនាប្រព័ន្ធ។ អភិវឌ្ឍជាជំហានតូចៗ។ ធ្វើតេស្តអ្វីដែលសំខាន់។ កែលម្អតាមមតិយោបល់។",
    },
    skills: {
      eyebrow: "០៤ / ជំនាញ",
      title: "បច្ចេកវិទ្យាដែលខ្ញុំប្រើដើម្បីបង្កើត និងដោះស្រាយបញ្ហា។",
      intro:
        "ជំនាញអនុវត្តជាក់ស្តែងដែលអភិវឌ្ឍតាមរយៈគម្រោងសិក្សា កម្មសិក្សា និងការរៀនដោយខ្លួនឯង។",
      groups: [
        {
          title: "ភាសាកម្មវិធី",
          skills: ["TypeScript", "JavaScript", "Python", "Dart", "SQL", "Java"],
        },
        {
          title: "Frontend និង Mobile",
          skills: ["React", "Next.js", "Flutter", "Tailwind CSS", "Responsive UI"],
        },
        {
          title: "Backend និង API",
          skills: ["NestJS", "FastAPI", "Node.js", "REST APIs", "Authentication", "RBAC"],
        },
        {
          title: "ទិន្នន័យ និង AI អនុវត្តជាក់ស្តែង",
          skills: ["PostgreSQL", "Redis", "MongoDB", "Machine Learning", "BM25", "OCR", "NLP"],
        },
        {
          title: "ដំណើរការវិស្វកម្ម",
          skills: ["Git", "Docker", "Docker Compose", "GitHub Actions", "CI/CD", "API testing"],
        },
        {
          title: "ផលិតផល និងការដឹកនាំការងារ",
          skills: ["Requirements Analysis", "Database Design", "Agile", "Project Coordination"],
        },
      ],
    },
    contact: {
      eyebrow: "០៥ / ទំនាក់ទំនង",
      title: "មានបញ្ហាល្អមួយដែលត្រូវដោះស្រាយមែនទេ?",
      description:
        "ខ្ញុំកំពុងស្វែងរកឱកាសកម្មសិក្សា និងចាប់អារម្មណ៍លើការសន្ទនាអំពី Software Engineering, Data Engineering និង Applied AI។ ប្រសិនបើអ្នកកំពុងបង្កើតអ្វីមួយដែលមានប្រយោជន៍ ខ្ញុំរីករាយក្នុងការភ្ជាប់ទំនាក់ទំនង។",
      emailLabel: "អ៊ីមែល",
      email: "satpanha618@gmail.com",
      socials: [
        { label: "GitHub", href: "https://github.com/satpanha" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/sat-panha/" },
      ],
    },
    footer: {
      statement: "កម្មវិធីដែលមានគុណភាព។ លទ្ធផលដែលមានប្រយោជន៍។",
      builtWith: "រចនា និងអភិវឌ្ឍដោយប្រើ Next.js, TypeScript និងការយកចិត្តទុកដាក់។",
      rights: "សាត ពញ្ញា",
    },
  },
};
