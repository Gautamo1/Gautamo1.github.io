export interface SkillGroup {
  title: string
  items: string[]
}

/**
 * Only technologies with visible evidence in the public repositories are listed.
 * Unverified paths (cloud GPU, production deployments) are deliberately omitted.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: 'AI & ML',
    items: ['LangGraph', 'LangChain', 'RAG', 'Gemini API', 'Transformers', 'NLP', 'FAISS', 'embeddings', 'Ollama', 'MCP', 'sentence-transformers', 'BM25'],
  },
  {
    title: 'Backend',
    items: ['Python', 'FastAPI', 'Node.js', 'Express', 'REST APIs', 'SQLAlchemy', 'JWT auth'],
  },
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'TanStack Query'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'SQLite', 'migrations & seeds'],
  },
  {
    title: 'Engineering tools',
    items: ['Git', 'GitHub Actions', 'pytest', 'Vitest', 'uv', 'ESLint'],
  },
  {
    title: 'Infrastructure',
    items: ['Docker', 'Render', 'GitHub Pages', 'ROCm (AMD GPU)'],
  },
]