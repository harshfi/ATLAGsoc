window.ALTA_PALETTES = {
  terracotta: { bg: "#F4E8DC", primary: "#C2410C", secondary: "#EA580C", ink: "#431407" },
  cobalt: { bg: "#E5ECF6", primary: "#1D4ED8", secondary: "#60A5FA", ink: "#172554" },
  forest: { bg: "#E4EFE7", primary: "#15803D", secondary: "#4ADE80", ink: "#052E16" },
  plum: { bg: "#EFE7F4", primary: "#7E22CE", secondary: "#C084FC", ink: "#3B0764" }
};

window.renderCoverSVG = function (paletteName = "terracotta", variant = 0) {
  const p = window.ALTA_PALETTES[paletteName] || window.ALTA_PALETTES.terracotta;
  const v = Math.abs(variant) % 4;

  if (v === 0) {
    return `
      <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="500" fill="${p.bg}"/>
        <circle cx="560" cy="250" r="190" fill="${p.primary}" opacity="0.9"/>
        <circle cx="330" cy="280" r="130" fill="${p.secondary}" opacity="0.65"/>
        <path d="M0 420 Q 260 320 520 420 T 800 380 L 800 500 L 0 500 Z" fill="${p.ink}" opacity="0.88"/>
        <line x1="90" y1="90" x2="270" y2="90" stroke="${p.ink}" stroke-width="4"/>
        <circle cx="90" cy="90" r="6" fill="${p.primary}"/>
      </svg>`;
  }

  if (v === 1) {
    return `
      <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="500" fill="${p.bg}"/>
        <rect x="80" y="70" width="280" height="360" rx="140" fill="${p.primary}" opacity="0.88"/>
        <rect x="320" y="130" width="400" height="240" rx="24" fill="${p.ink}" opacity="0.9"/>
        <circle cx="520" cy="250" r="76" fill="${p.secondary}"/>
        <circle cx="520" cy="250" r="28" fill="${p.bg}"/>
      </svg>`;
  }

  if (v === 2) {
    return `
      <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="500" fill="${p.bg}"/>
        <polygon points="120,420 380,80 640,420" fill="${p.primary}" opacity="0.9"/>
        <polygon points="340,420 540,150 740,420" fill="${p.secondary}" opacity="0.75"/>
        <rect x="0" y="400" width="800" height="100" fill="${p.ink}"/>
        <circle cx="620" cy="120" r="46" fill="${p.ink}" opacity="0.85"/>
      </svg>`;
  }

  return `
    <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="500" fill="${p.bg}"/>
      <g fill="none" stroke="${p.primary}" stroke-width="26" opacity="0.85">
        <circle cx="400" cy="250" r="180"/>
        <circle cx="400" cy="250" r="115" stroke="${p.secondary}"/>
        <circle cx="400" cy="250" r="52" stroke="${p.ink}"/>
      </g>
      <rect x="70" y="70" width="90" height="90" rx="12" fill="${p.ink}" opacity="0.9"/>
    </svg>`;
};

window.SEED_POSTS = [
  {
    id: "post-1",
    featured: true,
    title: "The Quiet Architecture of Fast Software",
    excerpt:
      "Why the tools we love most rarely feel clever—they feel inevitable, calm, and respectful of human attention.",
    category: "Engineering",
    author: "Elena Rostova",
    role: "Staff Systems Engineer",
    date: "2026-11-24",
    palette: "terracotta",
    variant: 0,
    tags: ["performance", "systems", "craft"],
    likes: 84,
    comments: [
      {
        id: "c-1",
        author: "Marcus Chen",
        date: "2026-11-25",
        text: "The 16ms frame budget point is something every frontend team should tape to their monitor."
      }
    ],
    body: `Speed is often marketed as a benchmark number, a millisecond shaved off a synthetic trace. Yet when you sit down with software that genuinely feels fast, you rarely think about benchmarks. You think about how little friction stands between your intent and the result.

## Latency Is a User Experience Tax

Every 100 milliseconds of delay quietly erodes the conversational rhythm between person and machine. When an interface responds within a single frame, your brain treats it as a physical extension of your hand. Cross that threshold, and you begin to wait—micro-pauses that fragment focus.

> Good performance isn't about doing things faster at the last minute; it's about refusing to do unnecessary work in the first place.

## Designing for Local-First Responsiveness

Modern web applications often treat the network as a synchronous dependency. Clicking a button triggers a spinner, which waits on an API, which waits on a database. Flipping that model—updating local state optimistically and reconciling asynchronously—turns sluggish workflows into effortless ones.

Keep your critical path small, measure real interactions rather than synthetic loads, and treat every kilobyte of JavaScript as something that must earn its keep.`
  },
  {
    id: "post-2",
    featured: false,
    title: "Typography as an Interface",
    excerpt:
      "Before a visitor clicks a single button, type hierarchy has already told them how to read, what matters, and whether to trust you.",
    category: "Design",
    author: "Julian Vance",
    role: "Design Director",
    date: "2026-11-20",
    palette: "cobalt",
    variant: 1,
    tags: ["typography", "ui", "editorial"],
    likes: 62,
    comments: [],
    body: `Most interfaces are 90% text, yet typography is often the last decision made after colors, cards, and shadows are locked in. Treating type as decoration misses its real job: typography is the primary navigation system of the page.

## Measure, Rhythm, and Restraint

A comfortable reading measure sits between 60 and 75 characters per line. Too wide, and the eye loses its place returning to the left margin; too narrow, and reading feels choppy. Pairing a warm editorial serif for long-form prose with a crisp sans-serif for UI controls creates an immediate separation between content and chrome.

> When hierarchy is clear, you need half as many borders, boxes, and background fills.

Let whitespace do the heavy lifting. Generous line-height and deliberate spacing between sections give readers room to breathe.`
  },
  {
    id: "post-3",
    featured: false,
    title: "On Keeping a Personal Digital Garden",
    excerpt:
      "Moving away from the chronological feed toward living notes that grow, connect, and mature over years.",
    category: "Essays",
    author: "Sora Takahashi",
    role: "Writer & Researcher",
    date: "2026-11-15",
    palette: "forest",
    variant: 2,
    tags: ["writing", "knowledge", "web"],
    likes: 109,
    comments: [],
    body: `Traditional blogs are organized like newspapers: today's thought pushes yesterday's into the archive. A digital garden rejects that tyranny of the timestamp. Instead of publishing finished monuments, you plant seedlings—half-formed observations, reading notes, and working prototypes—and tend to them over time.

## Evergreen Over Ephemeral

When an idea isn't trapped in a single publish date, you feel freer to share works-in-progress. An essay you started in spring might gain a new section in autumn after a conversation changes your mind.

Small, interconnected pages age far better than polished monoliths.`
  },
  {
    id: "post-4",
    featured: false,
    title: "Why Vanilla Web Standards Are Having a Renaissance",
    excerpt:
      "With modern CSS Grid, custom properties, and native ES modules, the platform itself now solves problems that once demanded heavy toolchains.",
    category: "Engineering",
    author: "Devon Brooks",
    role: "Frontend Architect",
    date: "2026-11-10",
    palette: "plum",
    variant: 3,
    tags: ["html", "css", "javascript"],
    likes: 73,
    comments: [],
    body: `For a decade, building anything interactive on the web meant assembling a sprawling build pipeline before writing a single line of product code. Today, browsers ship with capabilities that make lightweight, zero-build architectures surprisingly capable.

## What Changed in the Platform

Native CSS custom properties replaced most preprocessor variables. \`color-mix()\`, container queries, and CSS Grid handle complex responsive layouts cleanly. On the JavaScript side, \`fetch\`, \`localStorage\`, and clean DOM APIs cover a remarkable amount of ground without dependencies.

> The fastest dependency is the one you never had to ship, parse, or upgrade five years later.

Frameworks still shine for large collaborative applications, but starting close to the metal keeps your mental model sharp.`
  },
  {
    id: "post-5",
    featured: false,
    title: "The Return of Small, Opinionated Magazines",
    excerpt:
      "In an era of algorithmic feeds, readers are quietly subscribing to human-curated publications with a distinct point of view.",
    category: "Culture",
    author: "Clara Moreau",
    role: "Culture Editor",
    date: "2026-11-04",
    palette: "terracotta",
    variant: 2,
    tags: ["media", "publishing", "culture"],
    likes: 51,
    comments: [],
    body: `Algorithms optimize for engagement, which usually means outrage or novelty. Curated publications optimize for resonance. When an editor chooses five pieces for an issue and sequences them with care, the whole becomes more than the sum of its links.

## Curation as Care

Readers don't want infinite content; they want someone they trust to say, "This is worth fifteen minutes of your Sunday." Small publications succeed because they have boundaries—a clear voice, a finite cadence, and a real relationship with their audience.`
  },
  {
    id: "post-6",
    featured: false,
    title: "Designing Calm Dark Modes",
    excerpt:
      "Pure black and neon accents strain the eyes. Here is how subtle elevation and warm neutrals make night reading effortless.",
    category: "Design",
    author: "Julian Vance",
    role: "Design Director",
    date: "2026-10-28",
    palette: "cobalt",
    variant: 3,
    tags: ["dark-mode", "color", "accessibility"],
    likes: 47,
    comments: [],
    body: `Flipping a light interface to dark mode isn't as simple as inverting hex codes. Pure \`#000000\` backgrounds paired with \`#FFFFFF\` text create harsh halation—a glowing blur effect that fatigues readers within minutes.

## Soften the Contrast Curve

Use deep charcoal surfaces like \`#111113\` and off-white ink like \`#F4F4F5\`. Instead of drop shadows—which vanish on dark backgrounds—communicate elevation by stepping surface lightness up slightly for cards and modals.

Your goal is a quiet reading lamp, not a floodlight.`
  }
];
