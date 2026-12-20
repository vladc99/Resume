export const profile = {
    title: "SDET/Developer",
    location: "Oakville, ON",
    email: "vladc99@gmail.com",
};

export const socials = [
    {
        label: "GitHub",
        icon: "pi pi-github",
        href: "https://github.com/vladc99",
    },
    {
        label: "LinkedIn",
        icon: "pi pi-linkedin",
        href: "https://www.linkedin.com/in/vladcrihan/",
    },
];

export const stats = [
    { value: "5 yrs", label: "Banking test automation" },
    { value: "60+", label: "E2E cases in my daily Jenkins run" },
    { value: "1 hr/day", label: "Saved per QA by a tool I built" },
    { value: "4", label: "New SDETs mentored" },
];

export const experience = [
    {
        company: "Scotiabank",
        team: "Digital Factory",
        role: "Software Developer in Test",
        location: "Toronto, ON",
        dates: "Jul 2021 – Sep 2025",
        highlights: [
            'Owned the daily Jenkins end-to-end run for retail and commercial flows on <a href="https://hello.scotiabank.com/deposit/triage?productCode=SAV&subProductCode=AU&language=en" target="_blank" rel="noopener noreferrer">scotiabank.com</a>, including customer onboarding, KYC, lending, digital access, and card activation: 60+ automated smoke and regression cases across microservices.',
            "Modernized a legacy Java Selenium framework with object-oriented design and the Page Object Model, then migrated about 40 cases to WebdriverIO and JavaScript.",
            "Built a Node.js, Vue.js, and MongoDB tool that replaced manual QAT account creation with a daily Jenkins job, saving each QA about an hour a day.",
            "Built 30+ UI and API tests in JavaScript and Java, and maintained 15 more. Ran API and integration tests in Postman and maintained Locust performance tests.",
            "Traced failures in Dynatrace, Splunk, and Google Cloud logs, wrote 4+ test plans, and mentored 4 new SDETs on frameworks, Git, CI/CD, and the Agile SDLC.",
        ],
        tools: ["Java", "JavaScript", "Selenium", "WebdriverIO", "Postman", "Locust", "Jenkins", "Dynatrace", "Splunk"],
    },
    {
        company: "TD Bank",
        role: "Quality Engineering & Automation Developer (Co-op)",
        location: "Toronto, ON",
        dates: "Jan 2020 – Dec 2020",
        highlights: [
            "Designed and maintained a Java, Selenium, and Jenkins regression framework for API and web layers.",
            "Built API validation pipelines that retrieved, sanitized, and reconciled backend data against the live UI, catching mismatches before stakeholder reviews.",
        ],
        tools: ["Java", "Selenium", "Jenkins", "API testing"],
    },
];

export const education = {
    school: "Sheridan College",
    credential: "Advanced Diploma in Software Engineering",
    location: "Oakville, ON",
    dates: "Apr 2021",
    certification: "Certified ScrumMaster, Scrum Alliance",
};

export const skills = [
    {
        group: "Languages",
        items: ["JavaScript", "TypeScript", "Java", "SQL"],
    },
    {
        group: "Testing",
        items: ["Selenium", "WebdriverIO", "Playwright", "Postman", "Locust", "Page Object Model", "E2E", "API", "Regression"],
    },
    {
        group: "CI/CD & monitoring",
        items: ["Jenkins", "Git", "Dynatrace", "Splunk", "Google Cloud Logging", "Jira", "Confluence"],
    },
    {
        group: "Web & data",
        items: ["Node.js", "React", "Vue.js", "Fastify", "REST", "JSON", "HTML", "CSS", "MongoDB", "MySQL", "Linux", "Nginx"],
    },
];

export const featured = [
    {
        id: "stackstash-playwright",
        name: "stackstash-playwright",
        domain: "github.com/vladc99",
        period: "2026 – Present",
        description: "Playwright suite against live stackstash.dev: 5 Chromium end-to-end tests and 4 API tests covering search, catalogs, price comparison, and public endpoints.",
        note: "Role-based locators, Playwright's request API, parallel runs, screenshots on failure",
        stack: ["TypeScript", "Playwright"],
        url: "https://github.com/vladc99/stackstash-playwright",
        icon: "pi pi-github",
        watermark: require("./assets/playwright.svg"),
        tint: "74, 222, 128",
    },
    {
        id: "stackstash",
        name: "stackstash.dev",
        domain: "stackstash.dev",
        period: "2025 – Present",
        description: "See the tools people use to build apps. Compare dev tools and their prices, and share your own tech stack.",
        note: "TypeScript Fastify API with Google sign-in, self-hosted on DigitalOcean",
        stack: ["React", "TypeScript", "Fastify", "MongoDB"],
        url: "https://stackstash.dev",
        icon: "pi pi-objects-column",
        logo: require("./assets/stackstash.png"),
        cover: require("./assets/covers/stackstash.jpg"),
        tint: "59, 130, 246",
    },
    {
        id: "webdumpster",
        name: "webdumpster.com",
        domain: "webdumpster.com",
        period: "2025 – Present",
        description: "Two random words, one unique website, one video, every week. A growing collection of small interactive web dumps.",
        note: "Node.js API with JWT auth and MongoDB, self-hosted on DigitalOcean",
        stack: ["React", "Node.js", "MongoDB", "JWT"],
        url: "https://webdumpster.com",
        logo: require("./assets/webdumpster.png"),
        logoBare: true,
        cover: require("./assets/covers/webdumpster.jpg"),
        coverPos: "center center",
        coverScale: "1",
        tint: "251, 146, 60",
    },
];

export const products = [
    {
        id: "riftlink",
        name: "RiftLink.gg",
        domain: "riftlink.gg",
        description: "League of Legends custom profile maker",
        note: "Need an account? Use testing@testing.com with password 123456789",
        url: "https://riftlink.gg",
        icon: "pi pi-id-card",
        logo: require("./assets/riftlink.png"),
        cover: require("./assets/covers/riftlink.jpg"),
        coverPos: "center top",
        coverScale: "1",
        tint: "34, 197, 94",
    },
    {
        id: "soundboardguys",
        name: "SoundboardGuys.com",
        domain: "soundboardguys.com",
        description: "Create and share soundboards.",
        note: "Thousands of users every month",
        url: "https://soundboardguys.com",
        icon: "pi pi-volume-up",
        cover: require("./assets/covers/soundboardguys.jpg"),
        tint: "244, 114, 182",
    },
];

export const experiments = [
    {
        id: "joke",
        name: "Chase the joke?",
        description: "Chase the button to get a joke. Get close and it runs away.",
        note: "Only works on desktop",
        url: "/test",
        icon: "pi pi-face-smile",
    },
    {
        id: "guess",
        name: "Guess the programming language",
        description: "A code snippet pops up. Guess the language.",
        url: "/guess",
        icon: "pi pi-code",
    },
    {
        id: "calculator",
        name: "Working calculator",
        description: "In case your calculator doesn't work.",
        url: "/calculator",
        icon: "pi pi-calculator",
    },
    {
        id: "wordle",
        name: "Wordle",
        description: "Wordle with programming words.",
        url: "/wordle",
        icon: "pi pi-th-large",
    },
    {
        id: "minesweeper",
        name: "Minesweeper",
        description: "Classic Minesweeper game with multiple difficulty levels.",
        url: "/minesweeper",
        icon: "pi pi-flag",
    },
];
