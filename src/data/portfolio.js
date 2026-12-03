export const profile = {
  name: "Sourabh Jaishwal",
  initials: "SJ",
  role: "Automation Engineer",
  location: "Bengaluru, India",
  email: "jaishwalsourabh2000@gmail.com",
  linkedin: "https://www.linkedin.com/in/sourabhjaishwal/",
  github: "https://github.com/sourabhjaishwal",
  summary:
    "Automation engineer with 3.5+ years of experience across automation development, QA testing, and infrastructure operations. Builds reusable Ansible solutions and validates them across Linux and Windows environments.",
  description:
    "Sourabh Jaishwal is an automation engineer focused on Ansible, Python, PowerShell, quality engineering, and infrastructure operations.",
};

export const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
];

export const skillGroups = [
  {
    label: "AUTOMATION & DEVOPS",
    skills: ["Ansible", "Ansible Automation Platform", "Molecule", "Docker", "Git", "Azure DevOps"],
  },
  {
    label: "PROGRAMMING",
    skills: ["Python", "PowerShell", "JavaScript", "SQL"],
  },
  {
    label: "WEB DEVELOPMENT",
    skills: ["HTML", "CSS", "Responsive UI", "REST API integration", "PostgreSQL"],
  },
  {
    label: "QUALITY & OPERATIONS",
    skills: [
      "Manual testing",
      "Functional testing",
      "Regression testing",
      "Test case design",
      "Linux",
      "Windows",
      "ServiceNow",
      "Postman",
    ],
  },
  {
    label: "AI-ASSISTED DEVELOPMENT",
    skills: ["Microsoft Copilot-assisted automation development"],
  },
];

export const workHighlights = [
  {
    number: "01",
    category: "AUTOMATION ENGINEERING",
    title: "Reusable enterprise automation",
    description:
      "Developed Ansible playbooks, roles, and tasks for enterprise use cases, including converting Python and PowerShell scripts into native Ansible automation.",
    technologies: ["Ansible", "AAP", "Python", "PowerShell", "Copilot"],
  },
  {
    number: "02",
    category: "TESTING & VALIDATION",
    title: "Database emulator validation",
    description:
      "Owned testing and validation for MSSQL, MySQL, and Oracle database emulators using container-based test environments across Linux and Windows.",
    technologies: ["Molecule", "Docker", "Linux", "Windows"],
  },
  {
    number: "03",
    category: "QUALITY ENGINEERING",
    title: "Functional and regression testing",
    description:
      "Designed and executed test cases for enterprise automation bots, verified defects, and collaborated with cross-functional teams to improve software quality.",
    technologies: ["Test design", "Functional QA", "Regression QA", "ServiceNow"],
  },
  {
    number: "04",
    category: "WEB DEVELOPMENT INTERNSHIP",
    title: "Responsive web interfaces and API integration",
    description:
      "Built responsive web pages and dashboards, integrated REST APIs, and worked with PostgreSQL during full-stack development training.",
    technologies: ["HTML", "CSS", "JavaScript", "REST APIs", "PostgreSQL"],
  },
];

export const experience = [
  {
    period: "SEP 2025 — PRESENT",
    role: "Automation Engineer (Ansible Automation Developer)",
    company: "Capgemini",
    details: [
      "Develops reusable enterprise automation with Ansible Automation Platform.",
      "Validates database emulators and playbooks with Molecule and Docker.",
      "Uses Azure DevOps to manage user stories, sprint work, and releases.",
    ],
  },
  {
    period: "AUG 2024 — SEP 2025",
    role: "QA Test Engineer (Cognitive & Robotics)",
    company: "Capgemini",
    details: [
      "Designed and executed functional and regression test cases.",
      "Tested automation bots, tracked defects, and verified fixes.",
    ],
  },
  {
    period: "JUL 2023 — JUN 2024",
    role: "Automation Developer (Bot Factory)",
    company: "Capgemini",
    details: [
      "Developed operational automation using Python and PowerShell.",
      "Supported deployments, server migrations, and technical documentation.",
    ],
  },
  {
    period: "SEP 2022 — JUN 2023",
    role: "Software Analyst (Cloud Infrastructure Services)",
    company: "Capgemini",
    details: [
      "Monitored Windows and Linux infrastructure and managed service requests.",
      "Performed root-cause analysis and maintained operational documentation.",
    ],
  },
  {
    period: "SEP 2021 — NOV 2021",
    role: "Full Stack Web Developer Intern",
    company: "Comsoft Technologies",
    details: [
      "Created responsive pages and dashboards using HTML, CSS, and JavaScript.",
      "Integrated REST APIs and worked with PostgreSQL.",
    ],
  },
];

export const services = [
  {
    title: "Enterprise automation",
    description:
      "Reusable Ansible playbooks, roles, and PowerShell/Python workflow modernization.",
  },
  {
    title: "Automation testing",
    description:
      "Molecule and Docker-based validation across Linux and Windows environments.",
  },
  {
    title: "Quality engineering",
    description:
      "Functional and regression test planning, execution, and defect verification.",
  },
  {
    title: "Web UI & API integration",
    description:
      "Responsive HTML/CSS/JavaScript interfaces and REST API integrations, based on internship experience.",
  },
];

export const profileFacts = [
  { label: "LOCATION", value: "Bengaluru, India" },
  { label: "EDUCATION", value: "B.Tech, Computer Science & Engineering" },
  { label: "CERTIFICATION", value: "Microsoft Certified: Azure Developer Associate" },
];

export const socialLinks = [
  { label: "Email", href: `mailto:${profile.email}`, kind: "email" },
  { label: "LinkedIn", href: profile.linkedin, kind: "linkedin" },
  { label: "GitHub", href: profile.github, kind: "github" },
];
