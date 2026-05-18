export const profile = {
  name: 'Samuel Ojeda Garcia',
  title: 'Software Engineer · DevOps Intern',
  location: 'Oostende, Belgium',
  email: 'samuelpla010702@gmail.com',
  phone: '+32 468 21 95 59',
  github: 'https://github.com/samuelonimuz',
  githubHandle: 'samuelonimuz',
  linkedin: 'https://www.linkedin.com/in/samuel-ojeda-093b53335/',
  bio: `Final-year Applied Computer Science student at Howest (Bruges), graduating May 2026.
Currently a DevOps Intern at the Belgian Federal Pension Service (SFPD) where I build the
internal Backstage-based developer platform and ship Terraform / ArgoCD setups on Azure
Red Hat OpenShift. I like clean architecture, well-named modules, and infrastructure that
nobody has to think about twice.`,
  highlights: [
    'Building an internal Backstage developer platform at SFPD',
    'Terraform IaC for Azure Red Hat OpenShift (ARO)',
    'ArgoCD + Kustomize GitOps deployments',
    'Trilingual: Spanish (native), English (advanced), Dutch (advanced)',
  ],
} as const

export type Project = {
  title: string
  period: string
  summary: string
  bullets: string[]
  tags: string[]
}

export const projects: Project[] = [
  {
    title: 'Bachelor Project — Football Manager Sim',
    period: 'Nov 2025 — Jan 2026',
    summary:
      'Football manager simulation built with a 3-person team using a layered architecture and domain-driven design.',
    bullets: [
      'Backend logic for match simulation, club management, league systems.',
      'Layered architecture, DDD, clean code, modular structure.',
      'Git-based structured development workflow.',
      'Designed scalable application with clear separation of concerns.',
    ],
    tags: ['DDD', 'Layered', 'Git', 'Team'],
  },
  {
    title: 'Data Structures & Algorithms — Sudoku Solver',
    period: 'Oct 2025 — Nov 2025',
    summary:
      'Pair-programmed a Sudoku solver in Java with backtracking and an interactive JavaFX UI.',
    bullets: [
      'Backtracking algorithm as the core logic.',
      'Practical experience in algorithm design, recursion, performance.',
      'Interactive UI in JavaFX for playing and visualising the solver.',
    ],
    tags: ['Java', 'JavaFX', 'Algorithms'],
  },
  {
    title: 'HowestPrime — Framework Design',
    period: 'Feb 2025 — Mar 2025',
    summary:
      'Movie-ticketing platform built with C# and TypeScript applying Clean Architecture.',
    bullets: [
      'Designed Domain, Application, and Infrastructure layers for scalability.',
      'Companion Kotlin mobile app testing sensors, flashlight, and GPS.',
      'Dependency injection and event-driven communication between microservices.',
      'Production-ready, testable, modular structure.',
    ],
    tags: ['C#', 'TypeScript', 'Kotlin', 'Clean Arch'],
  },
  {
    title: 'A&D Project — Dystopian Health Assistant',
    period: 'Sep 2024 — Dec 2024',
    summary:
      'Full-stack health-assistant app inside a fictional dystopia, pitched Shark-Tank-style.',
    bullets: [
      'Vue.js front-end, Java back-end, simulated biometric data.',
      'Led team as coordinator inside an Agile workflow.',
      'Conducted user analysis and built the business case for a healthcare startup.',
      'Scored top marks for creativity, teamwork, and technical execution.',
    ],
    tags: ['Vue.js', 'Java', 'Agile', 'Team lead'],
  },
  {
    title: 'Labyrinth — Programming Project',
    period: 'Mar 2024 — Jun 2024',
    summary:
      'Web-based maze game built in team with JavaScript front-end and Java (Vert.x) back-end.',
    bullets: [
      'Responsible for responsive game mechanics and back-end communication.',
      'Hands-on with asynchronous programming and API integration.',
      'Scrum workflow on Git + GitLab.',
    ],
    tags: ['JavaScript', 'Vert.x', 'Scrum'],
  },
  {
    title: 'SFPD — Internal Developer Platform',
    period: 'Feb 2023 — present  (internship)',
    summary:
      'DevOps internship at the Belgian Federal Pension Service contributing to the Backstage-based platform.',
    bullets: [
      'Terraform IaC deploying an Azure Red Hat OpenShift (ARO) cluster.',
      'ArgoCD + Kustomize for automated OpenShift deployments.',
      'Integrated infra automation with CI/CD pipelines and version control.',
      'Daily tools: Linux, Azure, Kubernetes, OpenShift, Vault, Git, Jira.',
    ],
    tags: ['Terraform', 'ArgoCD', 'OpenShift', 'Azure'],
  },
]

export type SkillCat = {
  name: string
  items: { label: string; level: number }[]
}

export const skills: SkillCat[] = [
  {
    name: 'Languages',
    items: [
      { label: 'Java (Spring Boot)', level: 90 },
      { label: 'TypeScript / JS', level: 85 },
      { label: 'C# / .NET', level: 80 },
      { label: 'Kotlin', level: 70 },
      { label: 'Python', level: 60 },
      { label: 'Bash / PowerShell', level: 75 },
    ],
  },
  {
    name: 'DevOps & Cloud',
    items: [
      { label: 'Kubernetes', level: 80 },
      { label: 'OpenShift', level: 85 },
      { label: 'Terraform', level: 80 },
      { label: 'Ansible', level: 70 },
      { label: 'Docker', level: 90 },
      { label: 'Azure', level: 80 },
      { label: 'ArgoCD', level: 80 },
    ],
  },
  {
    name: 'Frontend & Frameworks',
    items: [
      { label: 'Vue.js', level: 80 },
      { label: 'React', level: 70 },
      { label: 'JavaFX', level: 65 },
    ],
  },
  {
    name: 'Databases',
    items: [
      { label: 'PostgreSQL', level: 80 },
      { label: 'MySQL / SQL Server', level: 80 },
      { label: 'MongoDB', level: 70 },
      { label: 'Redis', level: 65 },
      { label: 'Neo4J', level: 55 },
    ],
  },
]

export type BlogPost = {
  date: string
  title: string
  snippet: string
  body: string
}

export const blog: BlogPost[] = [
  {
    date: '2026 · 04 · 18',
    title: 'GitOps on OpenShift without losing your mind',
    snippet:
      'Notes from rolling out ArgoCD + Kustomize on an ARO cluster as an intern.',
    body: `When I joined the SFPD platform team, deployments were a mix of manual oc-apply
calls and a few brave shell scripts. Pulling that into ArgoCD + Kustomize sounded
clean on paper. In practice the trick wasn't the YAML — it was getting humans to
agree on a folder structure.

A few things I'd tell past-me:
  •  Pick your "envs vs base" split before you write the first overlay.
  •  Apps-of-apps is amazing until you accidentally git-revert the whole stack.
  •  Sealed Secrets > "we'll handle it later".

The boring takeaway: GitOps is a culture change first and a tool second.`,
  },
  {
    date: '2026 · 02 · 02',
    title: 'Backtracking is a state machine in a trench coat',
    snippet:
      'Building a Sudoku solver taught me more about recursion than any DSA lecture.',
    body: `For DSA we paired up to build a Sudoku solver. The fun part wasn't the
algorithm — backtracking is "try, recurse, undo" — it was watching the recursion
tree on screen with JavaFX and finally feeling what depth-first really means.

If you've never visualised a backtracker, do it. Print every state. The pattern
suddenly clicks: it's just a state machine that politely walks back when it
hits a wall.`,
  },
  {
    date: '2025 · 03 · 28',
    title: 'Clean Architecture for a movie ticketing app',
    snippet:
      'Lessons from HowestPrime — when "Domain / Application / Infrastructure" actually pays off.',
    body: `HowestPrime was the first time I structured a real project as Domain /
Application / Infrastructure with a UI layer on top. The Domain layer felt
absurdly over-engineered at week one and absurdly correct at week five.

Best moment: swapping out the persistence layer for an in-memory fake during
testing without touching a single domain class. That's the magic the books
keep promising and the magic that students rarely get to feel until they ship
something non-trivial.`,
  },
  {
    date: '2024 · 11 · 10',
    title: 'Pitching a dystopia in Shark-Tank style',
    snippet:
      'On selling a healthcare app to investors who didn\'t exist.',
    body: `The Analysis & Development project ended with a Shark-Tank-style pitch in
front of lecturers. As team coordinator I learned more from the pitch than
from the code. Investors — even fictional ones — don't care about your
microservice diagram. They care whether your one sentence makes them lean
forward.`,
  },
]

export const education = {
  school: 'Howest University of Applied Sciences',
  city: 'Bruges, Belgium',
  degree: 'Applied Computer Science — Software Engineer',
  period: 'Sep 2023 — May 2026 (expected)',
  courses: [
    'Programming Fundamentals',
    'Operating Systems',
    'Databases',
    'Web Development',
    'Mobile App Development',
    'Software Engineering',
    'UX / UI',
    'OOP',
    'Software Design',
    'Domain-Driven Design',
    'Data Structures & Algorithms',
  ],
}

export const languages = [
  { name: 'Spanish', level: 'Native' },
  { name: 'English', level: 'Advanced' },
  { name: 'Dutch', level: 'Advanced' },
]

export type SpotifyItem = {
  url: string
  title?: string
  artist?: string
  cover?: string
  type?: 'track' | 'album' | 'playlist' | 'artist'
}

// Drop your real Spotify links here. Pasting just `url` is enough — the player
// fetches title + cover from Spotify's public oEmbed. Fill `title/artist/cover`
// only if you want to override what Spotify returns (or for offline / fallback).
export const spotify: {
  profileUrl: string
  username: string
  items: SpotifyItem[]
} = {
  profileUrl: 'https://open.spotify.com/user/YOUR_SPOTIFY_USERNAME',
  username: 'YOUR_SPOTIFY_USERNAME',
  items: [
    {
      url: 'https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh',
      title: 'Re: Stacks',
      artist: 'Bon Iver',
      type: 'track',
    },
    {
      url: 'https://open.spotify.com/track/7tFiyTwD0nx5a1eklYtX2J',
      title: 'Bohemian Rhapsody',
      artist: 'Queen',
      type: 'track',
    },
    {
      url: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
      title: "Today's Top Hits",
      artist: 'Spotify',
      type: 'playlist',
    },
    {
      url: 'https://open.spotify.com/album/4LH4d3cOWNNsVw41Gqt2kv',
      title: 'The Dark Side of the Moon',
      artist: 'Pink Floyd',
      type: 'album',
    },
  ],
}
