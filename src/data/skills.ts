export interface SkillGroup {
  id: string
  title: string
  items: string[]
  evidence: string
  span: 'wide' | 'tall' | 'std'
}

/** Skills come from the resume's TECHNICAL SKILLS block; "evidence" ties each group to a project. */
export const SKILLS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming languages',
    items: ['Java', 'JavaScript (ES6+)', 'Python', 'SQL', 'HTML5', 'CSS3'],
    evidence: 'Java in RapidKV, JavaScript across PlayHub and Shopora, Python in the Shopora AI service.',
    span: 'wide',
  },
  {
    id: 'backend',
    title: 'Backend engineering',
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'REST APIs',
      'JWT',
      'RBAC',
      'Bcrypt',
      'WebSockets (Socket.IO)',
      'Multithreading',
      'TCP sockets',
    ],
    evidence: 'A TCP server in RapidKV; JWT, RBAC and live order tracking in Shopora.',
    span: 'tall',
  },
  {
    id: 'frontend',
    title: 'Frontend engineering',
    items: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Responsive design', 'Flexbox', 'CSS Grid'],
    evidence: 'React and Redux front ends for PlayHub and Shopora.',
    span: 'std',
  },
  {
    id: 'data',
    title: 'Databases and caching',
    items: ['MongoDB (Mongoose)', 'MySQL', 'ChromaDB (vector DB)', 'LRU caching', 'Cache-aside'],
    evidence: 'RapidKV as PlayHub’s cache; ChromaDB for Shopora’s retrieval.',
    span: 'std',
  },
  {
    id: 'ai',
    title: 'AI and machine learning',
    items: ['Gemini API', 'RAG', 'Embeddings', 'Semantic search', 'Content-based recommendation'],
    evidence: 'Six AI features in Shopora; Gemini search in PlayHub.',
    span: 'wide',
  },
  {
    id: 'tools',
    title: 'Developer tools and cloud',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'AWS (EC2, S3)',
      'MongoDB Atlas',
      'Vercel',
      'Render',
      'Cloudinary',
    ],
    evidence: 'PlayHub on EC2; Shopora across Vercel, Render and Atlas.',
    span: 'std',
  },
  {
    id: 'cs',
    title: 'Computer science fundamentals',
    items: ['Data structures and algorithms', 'OOP', 'Operating systems', 'DBMS'],
    evidence: '600+ DSA problems solved.',
    span: 'std',
  },
]
