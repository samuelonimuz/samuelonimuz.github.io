export const profile = {
  name: 'Samuel Ojeda Garcia',
  title: 'Software Engineer · Cloud & DevOps',
  location: 'Oostende, Belgium',

  /** The one line a recruiter should remember. Keep it short and concrete. */
  tagline: 'From a git push to a running cluster.',

  /** Two sentences: who you are and what you actually build. */
  intro: `Applied Computer Science student at Howest (Bruges), finishing in 2026.
I build and automate cloud platforms — Azure Red Hat OpenShift, Terraform and GitOps
with ArgoCD — and I'm working my way towards AI engineering.`,

  /** Availability line. Update this the moment it stops being true. */
  status: 'Open to junior DevOps / platform engineering roles · 2026',

  /** The stack strip — what you actually work with, most relevant first. */
  stack: [
    'OpenShift',
    'Terraform',
    'ArgoCD',
    'Azure',
    'Kubernetes',
    'Docker',
    'Ansible',
    'Java',
    'TypeScript',
    'C# / .NET',
    'Vue.js',
    'PostgreSQL',
  ],

  email: 'samuelpla010702@gmail.com',
  phone: '+32 468 21 95 59',
  github: 'https://github.com/samuelonimuz',
  githubHandle: 'samuelonimuz',
  linkedin: 'https://www.linkedin.com/in/samuel-ojeda-garcia-093b53335/',

  /** Downloadable CV. Set to '' to hide the download links. */
  cv: './cv-samuel-ojeda.pdf',

  bio: `I did my internship at the Belgian Federal Pension Service (SFPD), on the team
that runs their container platform: Terraform for the Azure Red Hat OpenShift cluster,
ArgoCD and Kustomize for deployments, and work on their internal Backstage-based
developer platform. I like clean architecture, well-named modules, and infrastructure
that nobody has to think about twice.`,

  highlights: [
    'Terraform IaC for an Azure Red Hat OpenShift (ARO) cluster',
    'ArgoCD + Kustomize GitOps deployments',
    'Contributed to an internal Backstage developer platform',
    'Trilingual: Spanish (native), English, Dutch',
  ],
} as const

// ─────────────────────────────────────────────────────────────────────────────
//  IMAGES  —  drop your files in  public/img/  and reference them as
//  './img/<filename>'  (relative, because vite.config.ts uses base: './').
//
//  Any slot left as an empty string ''  renders a System 7 style empty photo
//  frame instead of a broken image, so the site always builds and looks fine.
// ─────────────────────────────────────────────────────────────────────────────
export type Photo = {
  src: string
  caption?: string
  alt?: string
}

export const images: {
  pfp: string
  pfpColour: string
  pfpAlt: string
  resume: string
} = {
  /** Profile picture for the black-and-white Mac shell: 1-bit Atkinson-dithered. */
  pfp: './img/pfp-1bit.png',
  /** Same photo in colour, used by the Windows and plain-website themes. */
  pfpColour: './img/pfp.png',
  pfpAlt: 'Samuel Ojeda Garcia',

  /** Optional wider photo for the Résumé header. TODO */
  resume: '',
}

export type Project = {
  title: string
  period: string
  /** Short domain label shown next to the period, e.g. 'INFRASTRUCTURE'. */
  category: string
  /** One or two sentences. What it is and what it's built with — no CV prose. */
  summary: string
  bullets: string[]
  tags: string[]
  /** Featured projects lead the window under "Selected work". */
  featured?: boolean
  /** Lead image for the card — artwork or a hero shot, shown above the title. */
  cover?: Photo
  /** Screenshots, shown as a swipeable gallery under the bullets. */
  photos?: Photo[]
}

export const projects: Project[] = [
  {
    title: 'SFPD — Internal Developer Platform',
    period: 'Feb 2026 — May 2026',
    category: 'INFRASTRUCTURE',
    featured: true,
    summary:
      'Internship on the platform team of the Belgian Federal Pension Service: Terraform for an Azure Red Hat OpenShift cluster, ArgoCD and Kustomize for deployments.',
    bullets: [
      'Terraform IaC deploying an Azure Red Hat OpenShift (ARO) cluster.',
      'ArgoCD + Kustomize for automated OpenShift deployments.',
      'Integrated infra automation with CI/CD pipelines and version control.',
      'Daily tools: Linux, Azure, Kubernetes, OpenShift, Vault, Git, Jira.',
    ],
    tags: ['Terraform', 'ArgoCD', 'OpenShift', 'Azure'],
  },
  {
    title: 'Bachelor Project — Football Manager Sim',
    period: 'Nov 2025 — Jan 2026',
    category: 'SOFTWARE DESIGN',
    featured: true,
    summary:
      'Football manager simulation built by a team of three: pick a club, run transfers and training, then watch the match simulate minute by minute. Layered architecture and domain-driven design underneath.',
    bullets: [
      'Backend logic for match simulation, club management, league systems.',
      'Club selection by tier, transfer centre, squad status and training.',
      'Minute-by-minute match engine with a live event feed (goals, cards).',
      'Layered architecture, DDD, clean code, modular structure.',
      'Git-based structured development workflow.',
    ],
    tags: ['DDD', 'Layered', 'Git', 'Team'],
    cover: {
      src: './img/football-cover.jpg',
      caption: 'Futbololo — the game mascot',
      alt: 'Futbololo, a green bear mascot in a football kit celebrating on a pitch',
    },
    photos: [
      {
        src: './img/football-dashboard.png',
        caption: 'Manager dashboard — standings, next match, transfer centre and squad status',
      },
      {
        src: './img/football-choose-club.png',
        caption: 'Club selection, ranked by tier',
      },
      {
        src: './img/football-live-match.png',
        caption: 'Live match with a minute-by-minute event feed',
      },
      {
        src: './img/football-register.png',
        caption: 'Account creation',
      },
    ],
  },
  {
    title: 'HowestPrime — Framework Design',
    period: 'Feb 2025 — Mar 2025',
    category: 'CLEAN ARCHITECTURE',
    featured: true,
    summary:
      'Movie-ticketing platform in C# and TypeScript, split into Domain, Application and Infrastructure layers, with a companion Kotlin app for device sensors.',
    bullets: [
      'Designed Domain, Application, and Infrastructure layers for scalability.',
      'Companion Kotlin mobile app testing sensors, flashlight, and GPS.',
      'Dependency injection and event-driven communication between microservices.',
      'Production-ready, testable, modular structure.',
    ],
    tags: ['C#', 'TypeScript', 'Kotlin', 'Clean Arch'],
  },
  {
    title: 'Data Structures & Algorithms — Sudoku Solver',
    period: 'Oct 2025 — Nov 2025',
    category: 'ALGORITHMS',
    summary:
      'Pair-programmed a Sudoku solver in Java: backtracking at the core, JavaFX on top to watch the recursion tree solve the board.',
    bullets: [
      'Backtracking algorithm as the core logic.',
      'Practical experience in algorithm design, recursion, performance.',
      'Interactive UI in JavaFX for playing and visualising the solver.',
    ],
    tags: ['Java', 'JavaFX', 'Algorithms'],
  },
  {
    title: 'A&D Project — Dystopian Health Assistant',
    period: 'Sep 2024 — Dec 2024',
    category: 'FULL-STACK',
    summary:
      'Full-stack health assistant set in a fictional dystopia — Vue.js and Java over simulated biometric data — pitched Shark-Tank-style. I coordinated the team.',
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
    category: 'WEB',
    summary:
      'Web-based maze game built in a team: JavaScript front-end, Java (Vert.x) back-end, Scrum on GitLab. I owned the game mechanics and the back-end communication.',
    bullets: [
      'Responsible for responsive game mechanics and back-end communication.',
      'Hands-on with asynchronous programming and API integration.',
      'Scrum workflow on Git + GitLab.',
    ],
    tags: ['JavaScript', 'Vert.x', 'Scrum'],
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
  /** Optional link shown as a button under the post (Spotify episode, repo, ...). */
  link?: { label: string; url: string }
  /** Photos for this post. An entry with src: '' renders an empty photo frame,
   *  so you can already see where the picture will land. */
  photos?: Photo[]
}

export const blog: BlogPost[] = [
  // ───────────────────────────────────────────────────────────────────────────
  //  Professional Networking module — the six required posts.
  //  Each one still has open TODOs, marked in the comments above the post.
  //  (Nothing below renders a "TODO" on the live site: unfinished parts are
  //  either left out of the prose or shown as an empty photo frame.)
  // ───────────────────────────────────────────────────────────────────────────

  // TODO — TI on STAGE: exact date, the questions visitors asked, and a link to
  // the pitch deck you handed in via LEHO. Add your stand photos below.
  {
    date: '2026 · 06 · 15',
    title: 'Pitching my internship at TI on STAGE',
    snippet:
      'Explaining OpenShift, Terraform and ArgoCD to an audience that mostly came for the free coffee.',
    body: `At TI on STAGE I presented my internship project at the Federal Pension
Service (SFPD) in Brussels to an external audience of visitors, companies and
fellow students.

The pitch itself was about the FPD container platform: running OpenShift on
Azure, managing the infrastructure with Terraform, and doing GitOps-based
deployments with ArgoCD.

What I actually learned wasn't technical. Explaining an infrastructure project
to a mixed audience is a skill of its own: you have to lead with why it matters
— reliable pensions for millions of Belgians — before you're allowed to talk
about the how. The people who stopped at my stand didn't ask about Kustomize
overlays. They asked what happens if it breaks, and who fixes it at 3am.

That reframing is something I now use every time I write documentation.`,
    photos: [
      { src: '', caption: 'At my TI on STAGE stand' },
      { src: '', caption: 'The pitch' },
    ],
  },

  // Podcast — blocking factor 3. Published, link is live.
  // TODO: if the Spotify episode description doesn't credit you as host yet,
  // update it there (the assignment requires the speakers to be named).
  {
    date: '2026 · 05 · 28',
    title: 'Our podcast: Building Your Dream Team',
    snippet:
      '34 minutes with Omar Alvarado on hiring, big egos, remote work, and whether AI will replace your colleagues.',
    body: `For the Professional Networking module we produced a podcast episode about
one of the most underrated topics in tech: teams. Our guest was Omar Alvarado,
an external expert, and we talked about hiring the right people, dealing with
big egos, remote work, leadership, and whether AI will ever replace your
colleagues.

The episode follows a clear arc:
  •  Intro — who Omar is, and why teams matter more than tooling.
  •  Core — hiring, egos, remote work, leadership, AI.
  •  Close — practical advice for students entering the workforce.

Recording a podcast forces you to really listen. You can't hide behind slides:
the conversation has to flow, which means preparing good questions and then
being willing to drop your script the moment the guest says something more
interesting than what you had planned.

The hardest part was silence. My instinct was to fill every pause, and the best
answers in the episode came from the two or three times I managed not to.`,
    link: {
      label: 'Listen on Spotify',
      url: 'https://open.spotify.com/episode/2BoD6T1tUhkYoiSxgw8HKi',
    },
    photos: [{ src: '', caption: 'Recording with Omar Alvarado' }],
  },

  // TODO — how this site was built: add the domain name once it's registered
  // via Combell (academic software programme) and point the DNS at GitHub Pages.
  {
    date: '2026 · 05 · 18',
    title: 'How I built this site',
    snippet:
      'No CMS, no database, no plugins to patch — a static React build in a Git repo.',
    body: `This portfolio is a Mac System 7 desktop rebuilt in the browser. Every
section is a draggable window, the icons remember where you put them, and the
whole thing boots with a progress bar because I couldn't resist.

The stack:
  •  Vite + React + TypeScript — one static bundle, no server.
  •  Hand-written CSS. No UI framework: the 1-bit look is dithered
     background gradients, 1px black borders and hard box-shadows.
  •  Fonts: Silkscreen for the Chicago-style UI text, VT323 for body copy.
  •  All icons are hand-drawn SVG paths on a 32×32 pixel grid.
  •  Content lives in one typed data file, so adding a post is a commit.
  •  Hosting: GitHub Pages. A GitHub Actions workflow builds on every push
     to main and publishes the dist folder.

Why not a CMS? Because as a DevOps-minded engineer the Git workflow is the
point: version control on all my content, no database to maintain, no plugins
to patch, and free static hosting. The site is itself a small demo of how I
like to work — and if it breaks, the fix is a revert.

The one real gotcha was the base path. GitHub Pages can serve a project from a
subdirectory, so the Vite config uses base: './' to keep every asset URL
relative. Absolute paths look fine on localhost and 404 in production.`,
  },

  // TODO — hackathon: still to fill in are the challenge you picked (and which
  // company put it forward) and what you actually built (tech stack, features).
  // Team and working method are done: Xander + me, pair-style.
  {
    date: '2025 · 11 · 12',
    title: 'Hack The Future 2025 — diving into the deep',
    snippet:
      'One day, one challenge, one team — in a room decorated like the bottom of the ocean.',
    body: `On 12 November 2025 I took part in Hack The Future in Antwerp, the
annual hackathon for IT and creative students. This edition had a full underwater
theme: coral reefs and sea creatures on the projection walls, a turtle drifting
across the wall behind us, and seashells and fishing nets scattered over the
tables. You can spot them in the photo below.

Hack The Future works with realistic challenges coached by industry experts. You
pick a track, get a case, and have a single day to design, build and pitch
something that actually runs — with coaches from those companies walking around
all day, which means you are not only solving a problem, you are showing people
how you solve problems.

I worked on it together with Xander, and we settled into a rhythm within the first
hour: one of us at the laptop, the other reasoning out loud — walking through the
logic, questioning the approach, catching the thing the person typing could not see
because they were busy typing. Then we swapped. It sounds inefficient to have one
person "not working", and it is the opposite: the person away from the keyboard is
the one who notices you are solving the wrong problem.

A hackathon compresses an entire project lifecycle into one day, and that pressure
teaches you fast. The biggest lesson for me was ruthless scoping: in the first hour
you have ten ideas, and the teams that finish are the ones that cut nine of them.
I also felt how much team dynamics matter under time pressure — dividing work along
each other's strengths instead of egos, which is exactly the theme we would later
explore in our podcast about building teams.

Working alongside coaches from industry was the other half of the value. Getting
real-time feedback from professionals while you are mid-build, three commits deep
in the wrong direction, is something no course can replicate.

Would I do it again? In a heartbeat. Shipping something imperfect in a day beats
planning something perfect for a month.`,
    photos: [
      {
        src: './img/hackathon-hack-the-future.jpg',
        caption:
          'Me (left, white shirt) and Xander mid-build — underwater theme and all',
      },
    ],
  },

  // TODO — LinkedIn: export your profile as PDF (Profile → More → Save as PDF),
  // and fill in your real connection count below.
  {
    date: '2026 · 02 · 20',
    title: 'Building my professional network on LinkedIn',
    snippet:
      'From a placeholder profile to something a recruiter can actually read.',
    body: `I used to have a LinkedIn profile the way you have a gym subscription
you never use. This module was the push to actually finish it.

What changed:
  •  A real profile photo instead of a cropped group picture.
  •  A headline that says what I do, not what I am enrolled in.
  •  My internship at the Federal Pension Service with the actual
     technologies: OpenShift, Azure, Terraform, ArgoCD, Vault.
  •  Skills and education filled in properly.
  •  The podcast episode shared on my profile.

My first connections came naturally: colleagues from the platform team at SFPD,
fellow Howest students, and speakers I met at events. The lesson about
networking that surprised me is how low-stakes it is in practice. Nobody at a
Tech&Meet is annoyed that a student asked them a question about their job.
The barrier was entirely in my head.`,
    link: {
      label: 'My LinkedIn profile',
      url: 'https://www.linkedin.com/in/samuel-ojeda-garcia-093b53335/',
    },
  },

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

// ─────────────────────────────────────────────────────────────────────────────
//  EVENTS  —  blocking factor 2 of the Professional Networking module.
//
//  Four PHYSICALLY attended events (online does not count), each with a
//  reflection of 300–500 words and a photo of yourself there. The Events window
//  counts the words for you and flags anything outside that range.
//
//  TODO for each of the four: which event, where, when, who spoke, your
//  takeaways, and whether you talked to anyone (networking counts).
//
//  The markdown templates in Downloads\e-portfolio suggest three sections for
//  the reflection text — The event / Key takeaways / My reflection — but they
//  were never filled in, so all four entries below are still empty.
// ─────────────────────────────────────────────────────────────────────────────
export type EventReflection = {
  /** Event name, e.g. 'Tech&Meet: Platform Engineering'. */
  name: string
  venue: string
  /** Free-form date, e.g. '14 November 2025'. */
  date: string
  /** Speaker(s) and subject. */
  speaker: string
  topic: string
  /** The 300–500 word reflection. */
  reflection: string
  photos: Photo[]
}

export const events: EventReflection[] = [
  {
    name: 'Tech&Meet: Threat Intelligence — from threats to tactics',
    venue: 'Howest Campus Brugge Station',
    date: '7 October 2025',
    speaker:
      'Sandro Manzo & Niels Desloover (Centre for Cybersecurity Belgium / CyTRIS)',
    topic: 'Threat intelligence and the Belgian Anti-Phishing Shield',
    reflection: `This session was given by two people from the Centre for
Cybersecurity Belgium, the national authority for cybersecurity: Sandro Manzo,
who leads the Fusion Centre, and Niels Desloover, a cyber threat intelligence
analyst. Their job is protecting Belgian citizens and organisations at a scale
where you never get to talk to your users.

The part that stayed with me was the Belgian Anti-Phishing Shield: national
infrastructure that intercepts traffic to known malicious websites and shows a
warning page, in Dutch, French, German and English, before someone can hand over
their credentials. They walked us through the architecture. Suspicious URLs
reported by citizens to suspicious@safeonweb.be feed into the system,
infrastructure segmentation keeps the shield itself from becoming a target, and
DNS-level blocking scales protection to millions of people who will never install
a security product of their own.

The lesson I keep coming back to is that the best security control is the one
users do not have to think about. The shield protects people at the network level
with no installation required, which is designing for the weakest link instead of
blaming it. Awareness training helps; architecture that makes the safe path the
default helps far more. The second thing that struck me is that citizen reporting
genuinely works — thousands of forwarded phishing mails turn into collective
protection for a whole country, which is a surprisingly elegant feedback loop.
Third, security at national scale is an engineering problem as much as a policy
one: segmentation, availability and false-positive rates matter enormously when
your "userbase" is an entire population and a wrong block makes the news.

I have studied phishing from the attacker's side in my web pentesting courses, so
seeing the defender's side at this scale was genuinely fascinating. It also
connected directly to my internship at a federal institution: public-sector IT is
routinely underestimated, and yet this is where decisions affect millions of
people who never chose to be users. The evening confirmed something I keep
noticing — Belgium punches above its weight in cybersecurity, and the defensive,
public side of the field has more interesting engineering in it than its
reputation suggests.`,
    photos: [
      {
        src: './img/event-ccb-phishing.jpg',
        caption: 'Infrastructure segmentation: the Belgian Anti-Phishing Shield',
      },
    ],
  },
  {
    name: 'Tech&Meet: Open Minds, Open Models — the open-source AI ecosystem',
    venue: 'Howest Campus Brugge Station',
    date: '28 October 2025',
    speaker: 'Niels Rogge (ML6 & Hugging Face)',
    topic: 'Open-source AI and the Hugging Face ecosystem',
    reflection: `Of all the sessions I attended this year, this one connected most
directly to where I want to take my career. Niels Rogge, an engineer at the
Belgian AI consultancy ML6 and an active contributor to the Hugging Face
ecosystem, came to talk about building real AI solutions on open-source models
instead of relying only on closed APIs.

He walked us through the role Hugging Face plays as the "GitHub of machine
learning": a hub for models, datasets and demos where the open-source community
iterates at a speed no single company can match. From there he got concrete about
how a consultancy actually decides between fine-tuning an open model and calling a
commercial API — cost, data residency, latency, and how much control you need over
what the thing does. He also showed how far open models have closed the gap with
proprietary ones, and what that shift means for companies that cannot send their
data to a third party.

Three things stuck with me. First, open-source AI is a serious production option
and not a playground. For European organisations with strict data requirements —
something I recognise immediately from my internship at a federal institution —
being able to self-host a model is a genuine competitive advantage rather than a
compromise. Second, the AI engineering job is much less about training models from
scratch than I had assumed, and much more about selecting, adapting and
integrating existing ones. That is exactly the skill set I am building in my own
side project, which was reassuring to hear from someone doing it professionally.
Third, contributing to open source is one of the most visible ways to build a
reputation in this field: Niels is a good example of someone whose public work
opens doors.

I left more convinced than ever that I want to move from pure infrastructure work
towards AI engineering, and the bridge turns out to be shorter than I thought. My
DevOps background — containers, GitOps, cloud, keeping things running — is exactly
what is needed to put open-source models into production reliably. The models are
the interesting part, but somebody still has to deploy, monitor and scale them,
and that somebody could be me.`,
    photos: [
      {
        src: './img/event-ml6-hugging-face.jpg',
        caption: 'ML6 — On Open-Source AI and Hugging Face',
      },
    ],
  },
  {
    name: 'Tech&Meet: Cross-platform app development with Flutter',
    venue: 'Howest Campus Brugge Station',
    date: '5 November 2025',
    speaker: 'Thijs Pirmez (developer & AI researcher, Howest Cyber3Lab)',
    topic: 'Flutter and cross-platform mobile development',
    reflection: `Mobile development is not my specialisation — my world is OpenShift
clusters, Terraform and CI/CD pipelines — which is exactly why I wanted to sit in
on this one. Thijs Pirmez, developer and AI researcher at Howest's Cyber3Lab, came
to talk about Flutter and where cross-platform development is heading.

It opened with an impressive "Made with Flutter" showcase: apps from BMW, eBay
Motors, The New York Times and Philips Hue, all built from a single codebase. He
then demoed Wandermark, an app exploring the intersection of history, art and
culture, shipping on both iOS and Android — a concrete example of what one small
team can deliver when they do not have to maintain two native codebases. From
there he went into how Flutter's rendering engine works, why an app can feel
native even though the framework draws its own widgets rather than calling
platform components, and where things are going with web and desktop support.

The biggest insight for me was economic rather than technical. Cross-platform is a
business decision: for most companies the question is not "is native slightly
better?" but "can we afford two teams?" — and increasingly the honest answer is
no. That reframing is useful for me, because it is the same argument I make about
infrastructure automation. Nobody buys Terraform because writing HCL is fun; they
buy it because maintaining environments by hand does not scale with the team you
can actually hire.

I was also struck by how mature the ecosystem has become. This is no longer an
experimental Google side project but a framework running apps with millions of
users, with the tooling and stability that implies. And the session reminded me of
something I keep relearning: even as a backend and infrastructure person,
understanding how frontend teams work makes me better at my own job. Their build
outputs, their test suites and their release cadence all end up on the pipelines I
am responsible for, and it is much easier to design for that when you have seen
how they work.

If I ever ship a companion app for one of my own projects, Flutter is now my first
candidate: one codebase, fast iteration, and a skill that transfers across
platforms rather than locking me into one.`,
    photos: [
      {
        src: './img/event-flutter.jpg',
        caption: '"Made with Flutter" — Tech&Meet at Howest, 05/11/2025',
      },
    ],
  },
  {
    name: "Tech&Meet: The birth of NATO's cyber defence",
    venue: 'Howest Campus Brugge Station',
    date: '2 December 2025',
    speaker: 'Martin De Pauw (NATO)',
    topic: 'How cyber security became a global priority',
    reflection: `As a student who took the Cybercrime and Warfare course, this
session was right up my alley: Martin De Pauw, a NATO insider, on how cyber
security became a global priority — and on why NATO is "more than 'just' 32
members".

He started with the map most people never see. Beyond the member states,
NATO runs a whole web of partnership programmes — the Membership Action Plan,
Partnership for Peace, the Mediterranean Dialogue, the Istanbul Cooperation
Initiative, and global partners such as Australia and Japan. The alliance is less
a fixed club than a layered network of cooperation, and once you see that map the
politics around it read very differently. From there the session moved to what
this structure means today: hybrid threats, the role of cyber operations in modern
conflict, and how an attack in cyberspace relates to Article 5 thinking.

Three takeaways. First, cyber defence is fundamentally international. No single
country — certainly not Belgium — can defend its networks alone, which is why
cooperative frameworks matter as much as any firewall you install. Second, the
line between "IT security" and "national security" has effectively disappeared.
The same phishing techniques I studied in my courses are the entry point for
state-level operations, which means the gap between a lab exercise and a
geopolitical incident is a lot narrower than it feels while you are doing the
exercise. Third, there is a real career path here: defence organisations and their
contractors need exactly the cloud and security profiles my generation is
graduating with.

I usually think about security at the level of a server, a cluster or an
organisation. This session zoomed out to the level of continents, and it changed
how I read the news. Working at a federal government institution during my
internship had already shown me how seriously the public sector takes security —
the change reviews, the segmentation, the paranoia that turns out to be justified.
Seeing the international layer above that completed the picture, and it made the
theory from Cybercrime and Warfare feel considerably less abstract. Those
frameworks exist because the threats behind them are real.`,
    photos: [
      {
        src: './img/event-nato.jpg',
        caption: "NATO — more than 'just' 32",
      },
    ],
  },
  {
    // Fifth session — one more than the required four.
    name: "Tech&Meet: 'Call me Ishmael' — DeepSeek uncovered",
    venue: 'Howest Campus Brugge Station',
    date: '9 December 2025',
    speaker: 'Dimitri Casier (lecturer in software development & AI, Howest)',
    topic: 'DeepSeek, open-weight models and the shifting AI landscape',
    reflection: `Best talk title of the year: "Call me Ishmael — Herman Melville's
Moby Dick (2024): Deep Seek", complete with a whale logo on the slide. Behind the
joke was a serious session by Dimitri Casier about DeepSeek and what the arrival
of powerful open-weight models from unexpected places means for the AI landscape.

He unpacked the story: how a relatively unknown lab released models that rivalled
the frontier at a fraction of the assumed training cost, and why that sent
shockwaves through an industry that had priced in a much wider moat. He covered
the technical side — mixture-of-experts architectures, training efficiency,
distillation — with live demos of the model's reasoning and code generation, but
also the strategic one: what changes when state-of-the-art capability is something
anyone can download, and how Western labs, regulators and companies are responding
to that.

My three takeaways. First, the moat around frontier AI is thinner than the market
assumed; efficiency innovations can compress years of presumed advantage into
months. Second, open weights change the security calculus in both directions.
Defenders can self-host capable models on their own infrastructure, which is
exactly what a privacy-sensitive organisation wants — but attackers get the same
unrestricted access, without the guardrails a hosted API would apply. Third, and
most practical for me: build for optionality. Today's best model will not be next
quarter's, so the systems I write should be able to swap one out without a
rewrite.

This session pulled together threads from across my year: the open-source AI story
from the ML6 talk, the geopolitical lens from the NATO session, and my own
experiments with LLM pipelines and agent loops in my side project. It directly
influenced how I structure that project — abstraction layers over vendor lock-in,
so that changing model is a configuration change rather than an argument. It also
reinforced something slightly uncomfortable: keeping up with this field is a
weekly job, not a yearly one. Honestly, that is part of what makes it fun.`,
    photos: [
      {
        src: './img/event-deepseek.jpg',
        caption: "'Call me Ishmael' — the DeepSeek session",
      },
    ],
  },
]

// ─────────────────────────────────────────────────────────────────────────────
//  DESIGN NOTES  —  what this interface is, why it looks like this, and where
//  the ideas came from. Shown in the "Design" window.
// ─────────────────────────────────────────────────────────────────────────────
export const design = {
  headline: 'A portfolio shaped like an operating system.',
  intro: `Most student portfolios are the same scrolling page: a hero, a grid of
cards, a contact form. Mine is a Macintosh desktop from 1991. You don't scroll it,
you open it — every section is a window you can drag, stack and close, and the
whole thing boots before it lets you in.`,

  sections: [
    {
      title: 'The reference',
      body: `Apple's System 7, released in 1991. It ran on machines with a 1-bit
screen: every pixel was either black or white, with no greys in between. That
constraint produced an interface language that still reads perfectly today —
striped title bars, hard drop shadows, dithered patterns standing in for shades,
and type designed to be legible at nine pixels tall.

I picked it because a portfolio is a design brief in disguise. Anyone can install
a template; choosing a visual system and following it consistently for every
component is the part that actually shows how you work.`,
    },
    {
      title: 'The rules I gave myself',
      body: `(These govern the Macintosh theme. The other two follow the rules of
their own era.)

  •  Black and white only. Every "grey" on this desktop is a dither
     pattern of black and white pixels, not a grey value.
  •  1px black borders. No rounded corners, no soft shadows, no blur.
  •  Depth comes from a hard 2px offset shadow, the way System 7 did it.
  •  No UI framework and no component library — every window, button and
     scrollbar is hand-written CSS.
  •  Motion only where a real machine would move: the cassette reels turn,
     the availability dot blinks, the boot bar fills. Nothing else animates.`,
    },
    {
      title: 'Type and icons',
      body: `The original system used Chicago for interface text and Geneva for
body copy. Neither ships with a browser, so I used Silkscreen and VT323 — two free
pixel fonts that hold the same character at small sizes.

Every icon is a hand-drawn SVG path on a 32×32 pixel grid: the disk, the folder,
the mailbox, the trash, the calendar, the calculator. No icon set, because an
icon library would have brought its own visual language and broken the illusion
immediately.`,
    },
    {
      title: 'Turning a photo into 1-bit',
      body: `A colour photograph on a black-and-white desktop looks like a mistake.
Greyscaling it does not help either — it just turns dark images into a grey smear.

So the portrait in the About window is dithered with the Atkinson algorithm, the
same error-diffusion method Bill Atkinson wrote for the original Macintosh. It
throws away all colour and most of the tonal range, keeps the edges, and produces
an image that belongs on this screen instead of sitting on top of it.`,
    },
    {
      title: 'Where I break the rules',
      body: `Project screenshots stay in full colour. I tried them dithered and
greyscaled, and both times the interface I was trying to show became unreadable —
the point of a screenshot is that you can see the work. The black frame and the
hard shadow around them carry the style instead.

Spotify cover art is greyscaled but not dithered, for the same reason at a
smaller scale.`,
    },
    {
      title: 'Three themes, one set of content',
      body: `There are three skins on this site and you can switch between them
at any time — the Themes menu here, the Start menu in Windows, the sidebar on the
plain version. Your choice is remembered.

  •  Macintosh System 7 — the one you are looking at.
  •  Windows XP — Luna blue, a taskbar, a Start menu, Bliss on the desktop.
  •  Plain website — the stock template look: serif headings, blue links,
     a sidebar full of widgets, a footer nobody reads.

The interesting part is what does not change. Every window body — About,
Projects, Events, Notes, the Spotify player — is the exact same React component
in all three. Only the frame around it and the stylesheet change. That is the
whole argument for separating content from presentation, and building it three
times over made the point better than any lecture did.

The plain theme exists as a control group. It is what this portfolio would have
looked like if I had picked a template, and the button on it is there to make
the comparison in one click.`,
    },
    {
      title: 'What it costs',
      body: `This design is not the most efficient way to deliver a CV. A recruiter
with thirty seconds cannot skim one long page; they have to open something. I
softened that by opening About and Projects automatically on load and by keeping
every window's content short, but the trade-off is real and I made it on purpose:
I would rather be remembered than skimmed.

The honest weak spot is accessibility. Draggable windows and a pixel font are not
a friendly combination for keyboard or screen-reader users. Text scales and the
layout collapses to a single window on mobile, but proper keyboard navigation is
the first thing on the list if I take this further.`,
    },
  ],

  references: [
    {
      label: 'Apple Macintosh System 7 (1991)',
      note: 'The interface itself — windows, menu bar, icons, the boot sequence.',
    },
    {
      label: 'fxrro.be',
      note: "A classmate's portfolio. I kept my own visual style, but borrowed how he structures content: one sharp positioning line, a short intro, an availability badge, a stack strip, and a curated selected-work list instead of a CV dump.",
      url: 'https://fxrro.be/',
    },
    {
      label: 'Bill Atkinson — Atkinson dithering',
      note: 'The error-diffusion algorithm behind the portrait in the About window.',
    },
  ],
}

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
  type?: 'track' | 'album' | 'playlist' | 'artist' | 'episode'
}

// Drop your real Spotify links here. Pasting just `url` is enough — the player
// fetches title + cover from Spotify's public oEmbed. Fill `title/artist/cover`
// only if you want to override what Spotify returns (or for offline / fallback).
//
// TODO: `profileUrl` + `username` still hold placeholders — leave them as ''
// (empty) to hide the profile link entirely, or paste your real Spotify profile.
// The items below are EXAMPLES: replace them with your own links.
export const spotify: {
  profileUrl: string
  username: string
  /** The podcast episode (blocking factor 3). Rendered pinned at the top of the
   *  player. Set url: '' to hide it. */
  podcast: SpotifyItem & { guest?: string; duration?: string }
  items: SpotifyItem[]
} = {
  profileUrl: '',
  username: '',
  podcast: {
    url: 'https://open.spotify.com/episode/2BoD6T1tUhkYoiSxgw8HKi',
    title: 'Building Your Dream Team — People, Leadership & the Future of Work',
    artist: 'Howest IT Student podcast',
    type: 'episode',
    guest: 'Omar Alvarado',
    duration: '34 min',
  },
  // TODO: paste your own tracks / albums / playlists here. The url alone is
  // enough — title and cover art come from Spotify's public oEmbed endpoint.
  // Example shape (these were placeholders, not my music, so they're out):
  //   { url: 'https://open.spotify.com/track/…', type: 'track' },
  //   { url: 'https://open.spotify.com/album/…', type: 'album' },
  //   { url: 'https://open.spotify.com/playlist/…', type: 'playlist' },
  items: [],
}
