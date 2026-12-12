import { SITE } from '../config/site'

export interface CaseStudy {
  id: 'rapidkv' | 'playhub' | 'shopora'
  name: string
  kicker: string
  period: string
  problem: string
  solution: string
  decisions: { title: string; body: string }[]
  stack: string[]
  results: { value: string; label: string }[]
  repo: string
  live?: string
  features: string[]
}

/** Content is taken from the resume and the original portfolio. "decisions" only restate choices
 *  that are documented there (or by the author) — no invented internals or metrics. */
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'rapidkv',
    name: 'RapidKV',
    kicker: 'Redis-inspired in-memory key-value store, written from scratch in Java',
    period: 'Feb 2026 – Mar 2026',
    problem:
      'An in-memory store has to serve many clients at once, forget data on schedule, stay inside a memory budget, and still survive a crash. Each of those pulls against the others.',
    solution:
      'A multithreaded TCP server that parses commands, runs them against an in-memory engine with TTL expiry and LRU eviction, and appends writes to a log so state can be rebuilt after a restart.',
    decisions: [
      {
        title: 'Own the wire, not a framework',
        body: 'Clients connect over raw TCP sockets, so connection handling and command parsing are part of the system rather than delegated to a framework.',
      },
      {
        title: 'Expiry and eviction are separate policies',
        body: 'TTL removes keys that are logically dead; LRU removes keys that are merely cold when memory is tight.',
      },
      {
        title: 'Durability through an append-only file',
        body: 'Writes are appended to a log so state can be rebuilt after a crash, and shutdown is handled gracefully.',
      },
      {
        title: 'Built to be used',
        body: 'PlayHub uses RapidKV over TCP as its cache-aside layer, which gave the store a real client and a measurable before and after.',
      },
    ],
    stack: ['Java', 'TCP sockets', 'Multithreading', 'AOF persistence', 'LRU cache'],
    results: [
      { value: '57,956', label: 'ops/sec' },
      { value: '1.74 ms', label: 'P99 latency' },
      { value: '25', label: 'concurrent clients' },
    ],
    repo: `${SITE.githubRepos}RapidKV`,
    features: [
      'Multithreaded TCP server with concurrent multi-client access',
      'Strings, lists, sets, hashes and sorted sets',
      'TTL-based key expiry',
      'LRU cache eviction',
      'AOF persistence, crash recovery and graceful shutdown',
      'Benchmarked at 57,956 ops/sec (50K operations, 25 clients) with 1.74 ms P99 latency',
    ],
  },
  {
    id: 'playhub',
    name: 'PlayHub',
    kicker: 'Full-stack video streaming and creator platform (listed as PlayTube on the resume)',
    period: 'Oct 2025 – Nov 2025',
    problem:
      'Querying MongoDB for video data on every request cost about 245 ms each (244.71 ms measured before caching).',
    solution:
      'A cache-aside layer: the API asks RapidKV first, and only on a miss reads MongoDB and stores the result for the next request.',
    decisions: [
      {
        title: 'Cache-aside over TCP',
        body: 'The backend owns the cache logic and talks to RapidKV over a TCP socket, so the application decides what to cache and when to fall back to MongoDB.',
      },
      {
        title: 'Measure the difference',
        body: 'The same query was timed with and without the cache, giving 244.71 ms on a miss and 23 ms on a hit.',
      },
      {
        title: 'AI search over video metadata',
        body: 'Gemini powers semantic search and recommendations across titles and descriptions.',
      },
    ],
    stack: [
      'React',
      'Redux',
      'Node.js',
      'Express',
      'MongoDB',
      'Firebase Auth',
      'Cloudinary',
      'AWS EC2',
      'RapidKV',
      'Gemini',
    ],
    results: [
      { value: '244.71 ms', label: 'cache miss' },
      { value: '23 ms', label: 'cache hit' },
      { value: '≈10.6×', label: 'faster on a hit' },
    ],
    repo: `${SITE.githubRepos}PlayHub`,
    live: 'https://3.6.159.156/',
    features: [
      'Long-form videos and Shorts, playlists, likes, subscriptions and watch history',
      'Creator Studio dashboard and channel management',
      'Google OAuth login via Firebase Auth',
      'Cloudinary media handling, deployed on AWS EC2',
      'RapidKV as a cache-aside layer over TCP: 244.71 ms to 23 ms query latency',
      'Gemini-powered search and recommendations',
    ],
  },
  {
    id: 'shopora',
    name: 'Shopora',
    kicker: 'Full-stack e-commerce platform with six AI features',
    period: 'Dec 2025 – Present',
    problem:
      'A shop needs a transactional core (auth, payments, stock, orders) and AI features that answer from the real catalog rather than guessing.',
    solution:
      'A Node/Express commerce API plus a separate FastAPI service that embeds products into ChromaDB and calls Gemini with sanitized evidence.',
    decisions: [
      {
        title: 'Separate AI service',
        body: 'Python owns embeddings, retrieval and prompts; the commerce API stays focused on accounts, orders and payments.',
      },
      {
        title: 'Content-based recommendations',
        body: 'Chosen over collaborative filtering because the dataset is small. Product embeddings and ChromaDB similarity, then MongoDB hydration, with a deterministic fallback.',
      },
      {
        title: 'Treat model input as untrusted',
        body: 'Product and review text is sanitized, IDs are validated, prompt-injection is guarded against, responses are structure-checked and no secrets reach the frontend.',
      },
      {
        title: 'Semantic search with a keyword fallback',
        body: 'Search still works when the vector path is unavailable.',
      },
    ],
    stack: [
      'React',
      'Redux Toolkit',
      'Node.js',
      'Express',
      'MongoDB',
      'Stripe',
      'Socket.IO',
      'FastAPI',
      'ChromaDB',
      'Gemini',
    ],
    results: [
      { value: '6', label: 'AI features shipped' },
      { value: '3', label: 'hosts: Vercel, Render, Atlas' },
      { value: 'Live', label: 'in production' },
    ],
    repo: `${SITE.githubRepos}Shopora`,
    live: 'https://shopora-zeta.vercel.app',
    features: [
      'JWT auth in HTTP-only cookies, role-based access control and an admin panel',
      'Stripe checkout and Nodemailer transactional emails',
      'Transactional inventory sync',
      'Cloudinary product images and Socket.IO real-time order tracking',
      'RAG shopping assistant, semantic search, recommendations, review summarization, buying assistant and product comparison',
      'Frontend on Vercel, backend and AI service on Render, database on MongoDB Atlas',
    ],
  },
]

export interface OtherProject {
  name: string
  type: string
  description: string
  tech: string
  repo: string
}

export const OTHER_PROJECTS: OtherProject[] = [
  {
    name: 'MannSakha Chatbot',
    type: 'Open source · GSSoC 2025',
    description:
      'Two merged pull requests adding dark mode with theme toggling and responsive layouts (Flexbox, CSS Grid, media queries).',
    tech: 'HTML, CSS',
    repo: `${SITE.githubRepos}MannSakha-chatbot-`,
  },
  {
    name: 'Uber Clone',
    type: 'Practice build',
    description: 'Uber-style app clone built in JavaScript.',
    tech: 'JavaScript',
    repo: `${SITE.githubRepos}Uber-Clone`,
  },
  {
    name: 'Spotify Clone',
    type: 'Practice build',
    description: 'Spotify-style music player clone.',
    tech: 'JavaScript',
    repo: `${SITE.githubRepos}Spotify-Clone`,
  },
]
