export type NodeKind = 'client' | 'api' | 'data' | 'model' | 'tool' | 'gate'

export interface DiagramNode {
  id: string
  label: string
  sub?: string
  kind: NodeKind
  col: number
  row: number
}

export interface DiagramEdge {
  from: string
  to: string
  label?: string
  back?: boolean
}

export interface Decision {
  title: string
  body: string
}

export interface ProjectCase {
  motivation: string
  solution: string
  architecture: string
  dataFlow: string
  decisions: Decision[]
  challenges: Decision[]
  testing: string
  limitations: string[]
}

export interface Project {
  slug: string
  title: string
  tagline: string
  problem: string
  year: string
  role: string
  stack: string[]
  capabilities: string[]
  github: string
  demo: string | null
  image: string | null
  imageAlt: string
  diagram: { nodes: DiagramNode[]; edges: DiagramEdge[] }
  featured: number
  case: ProjectCase
}

export const projects: Project[] = [
  {
    slug: 'signaldesk',
    title: 'SignalDesk',
    tagline: 'Research operations console for sources, findings and structured briefs.',
    problem:
      'Research teams juggle scattered sources, untriaged findings and ad-hoc notes. SignalDesk consolidates monitoring, an evidence inbox, projects and brief generation into one typed, testable console.',
    year: '2026',
    role: 'Solo project — design, full-stack build, testing, CI.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express 4', 'PostgreSQL 16', 'zod', 'TanStack Query', 'Vitest'],
    capabilities: [
      'Typed end-to-end contract between client and API',
      'Parameterized SQL with whitelisted sort keys',
      'Bind-host guard: loopback by default, explicit opt-in to expose',
      'PostgreSQL integration tests guarded against touching real databases',
      'CI covering unit + integration tests, typecheck, build and dependency audit',
    ],
    github: 'https://github.com/Gautamo1/signaldesk',
    demo: null,
    image: '/images/signaldesk.webp',
    imageAlt: 'SignalDesk command center showing monitored sources, a findings chart, priority alerts and an activity timeline.',
    diagram: {
      nodes: [
        { id: 'client', label: 'React SPA', sub: 'React 19 + TS + Vite', kind: 'client', col: 0, row: 0 },
        { id: 'api', label: 'Express API', sub: 'routes + zod validation', kind: 'api', col: 1, row: 0 },
        { id: 'sim', label: 'Simulated feed', sub: 'monitor.ts (disclosed)', kind: 'tool', col: 1, row: 1 },
        { id: 'db', label: 'PostgreSQL', sub: 'migrations + seeds', kind: 'data', col: 2, row: 0 },
      ],
      edges: [
        { from: 'client', to: 'api', label: 'REST' },
        { from: 'api', to: 'db', label: 'SQL' },
        { from: 'sim', to: 'api' },
      ],
    },
    featured: 1,
    case: {
      motivation:
        'I wanted one place that behaves like a real operations product: sources come in, findings get triaged, and briefs are produced. The goal was to practise the full loop — typed API, relational model, and a test suite that runs against a real database.',
      solution:
        'A React single-page app served by a single Express process. The server exposes a small REST API validated with zod, backed by PostgreSQL with migrations and seeds. A simulated monitoring feed populates findings so the product is usable without external integrations.',
      architecture:
        'The client talks only to the API; the API owns all SQL. An app-factory split keeps the HTTP layer testable, and a simulated feed module feeds the findings inbox. Everything runs locally against a Docker PostgreSQL.',
      dataFlow:
        'Source monitor produces findings -> API validates and persists to PostgreSQL -> client queries findings/projects/briefs through TanStack Query -> user triages and generates a structured brief.',
      decisions: [
        { title: 'Single server process', body: 'One Express process serves both the built SPA and the API, which keeps deployment and local dev simple for a single-user tool.' },
        { title: 'zod at the boundary', body: 'Every request body and query param is parsed with zod so invalid input is rejected before it reaches SQL.' },
        { title: 'Whitelisted sort keys', body: 'Order-by columns come from a fixed allowlist, never from user input, to keep SQL injection impossible.' },
        { title: 'Guarded integration tests', body: 'Integration tests assert they are pointed at a disposable test database and refuse to run otherwise.' },
      ],
      challenges: [
        { title: 'Honest simulated data', body: 'Rather than fake a live ingestion pipeline, I label the feed as simulated in the UI and README so the scope is clear.' },
        { title: 'Testing a relational API', body: 'Wiring a real PostgreSQL service into CI and isolating the test database took care to avoid destructive migrations.' },
      ],
      testing:
        'Vitest unit tests for routes and utilities, plus PostgreSQL integration tests in CI. The verify job runs unit + integration tests, typecheck, production build and `npm audit --omit=dev`.',
      limitations: [
        'The monitoring feed is simulated and labelled as such; there is no live source ingestion.',
        'There is no authentication or multi-user isolation; it is a local single-user demo.',
      ],
    },
  },
  {
    slug: 'rag-pipeline',
    title: 'Policy RAG',
    tagline: 'Retrieval-augmented generation over policy documents with hybrid retrieval.',
    problem:
      'Insurance, legal and HR documents are long and dense. Answering a natural-language question over them reliably needs retrieval before generation — naive prompting overflows context and hallucinates.',
    year: '2026',
    role: 'Solo project — retrieval design, API, security hardening, tests.',
    stack: ['Python', 'FastAPI', 'sentence-transformers', 'FAISS', 'BM25', 'React', 'Vite'],
    capabilities: [
      'Hybrid dense + BM25 retrieval with BGE embeddings',
      'SSRF guard on URL ingestion (scheme/host/IP checks per redirect hop)',
      'Upload filename sanitisation and extension allowlist',
      'Shared, cached embedder instead of per-request model reloads',
      'Mocked security + API tests and CI',
    ],
    github: 'https://github.com/Gautamo1/rag_pipeline',
    demo: null,
    image: null,
    imageAlt: '',
    diagram: {
      nodes: [
        { id: 'client', label: 'React client', sub: 'upload + query', kind: 'client', col: 0, row: 0 },
        { id: 'api', label: 'FastAPI', sub: '/ingest /query', kind: 'api', col: 1, row: 0 },
        { id: 'guard', label: 'Security guards', sub: 'SSRF + upload sanitize', kind: 'gate', col: 2, row: 0 },
        { id: 'retr', label: 'Hybrid retriever', sub: 'FAISS dense + BM25', kind: 'data', col: 3, row: 0 },
        { id: 'emb', label: 'BGE embedder', sub: 'shared + cached', kind: 'model', col: 3, row: 1 },
        { id: 'gen', label: 'Mistral reader', sub: 'GPU path (unverified)', kind: 'model', col: 4, row: 0 },
      ],
      edges: [
        { from: 'client', to: 'api', label: 'multipart' },
        { from: 'api', to: 'guard' },
        { from: 'guard', to: 'retr', label: 'safe docs' },
        { from: 'retr', to: 'emb' },
        { from: 'retr', to: 'gen', label: 'top-k' },
      ],
    },
    featured: 2,
    case: {
      motivation:
        'Policy and compliance documents are the kind of corpus where a wrong answer is expensive. I built this to practise the retrieval half of RAG properly — chunking, hybrid search, and the security surface that comes with ingesting arbitrary files and URLs.',
      solution:
        'A FastAPI service that ingests documents (upload or URL), chunks and embeds them with BGE, indexes them in FAISS alongside a BM25 keyword index, and retrieves a hybrid top-k context for a reader model. A React front end exposes upload and query.',
      architecture:
        'Ingestion and query share one embedder and one retriever instance. URL ingestion passes through an SSRF guard that validates scheme, resolves the host and blocks private/loopback/link-local ranges on every redirect hop. Uploads are reduced to safe basenames with an extension allowlist.',
      dataFlow:
        'Document (upload or URL) -> guard -> chunk -> BGE embed -> FAISS + BM25 index -> query embed -> hybrid retrieve top-k -> reader model composes an answer grounded in the retrieved chunks.',
      decisions: [
        { title: 'Hybrid retrieval', body: 'Dense vectors alone miss exact identifiers; BM25 alone misses paraphrase. Combining them with reciprocal fusion improves recall on policy text.' },
        { title: 'Shared embedder', body: 'Loading the sentence-transformer per request was slow; a single cached instance is created once at startup.' },
        { title: 'Defence on ingest', body: 'Because the API accepts URLs and files, the guard and filename sanitiser sit before any storage or retrieval, not after.' },
      ],
      challenges: [
        { title: 'SSRF without breaking real URLs', body: 'Blocking private ranges had to still allow public internet hosts, including validating each redirect hop rather than only the first URL.' },
        { title: 'Keeping tests fast', body: 'The full model stack is heavy, so CI runs mocked security and API tests while the heavy path stays documented as local/GPU only.' },
      ],
      testing:
        'Mocked pytest covers the SSRF guard, upload sanitisation and API contracts; the frontend build runs in CI. The model/GPU answer path is verified locally only.',
      limitations: [
        'The Mistral/GPU answer-generation path is unverified in CI (no GPU runner).',
        'There is no authentication or rate limiting; run on loopback or behind a proxy.',
        'DNS rebinding between validation and connect remains a residual risk without egress filtering.',
      ],
    },
  },
  {
    slug: 'autonomous-software-agent',
    title: 'Autonomous Software Agent',
    tagline: 'A bounded coding agent with a fail-closed approval gate for mutating tools.',
    problem:
      'LLM coding agents that can touch a real workspace are powerful and risky. Without bounds they loop, ignore errors, and can make destructive edits from a single prompt-injected sentence.',
    year: '2026',
    role: 'Solo project — agent loop design, safety policy, tests.',
    stack: ['Python', 'LangGraph', 'FastMCP', 'Ollama', 'uv', 'pytest'],
    capabilities: [
      'Multi-tool-call loop with unique IDs and error propagation',
      'Step cap, overall timeout and recursion limit',
      'Fail-closed approval gate: read-only tools allowed, everything else needs explicit approval',
      'Portable MCP config with workspace-path substitution',
      'Mocked tests for allow/deny, bounds and error paths, plus CI',
    ],
    github: 'https://github.com/Gautamo1/autonomous-software-agent',
    demo: null,
    image: null,
    imageAlt: '',
    diagram: {
      nodes: [
        { id: 'cli', label: 'CLI', sub: 'env/flags config', kind: 'client', col: 0, row: 0 },
        { id: 'graph', label: 'LangGraph loop', sub: 'LLM <-> tool nodes', kind: 'api', col: 1, row: 0 },
        { id: 'llm', label: 'Ollama', sub: 'local model', kind: 'model', col: 2, row: 1 },
        { id: 'gate', label: 'Approval gate', sub: 'fail-closed policy', kind: 'gate', col: 2, row: 0 },
        { id: 'mcp', label: 'MCP tools', sub: 'filesystem + git', kind: 'tool', col: 3, row: 0 },
      ],
      edges: [
        { from: 'cli', to: 'graph' },
        { from: 'graph', to: 'llm', label: 'prompt' },
        { from: 'llm', to: 'graph', label: 'tool calls', back: true },
        { from: 'graph', to: 'gate' },
        { from: 'gate', to: 'mcp', label: 'approved' },
      ],
    },
    featured: 3,
    case: {
      motivation:
        'I wanted to understand agent safety first-hand: what actually stops a tool-using loop from doing damage? This project is an exercise in putting real bounds — step caps, timeouts, error handling and an approval gate — around a LangGraph + MCP agent.',
      solution:
        'A CLI runs a LangGraph loop that alternates between an LLM node (local Ollama) and a tool node backed by MCP filesystem/git servers. Every tool call gets a unique ID, errors propagate, and a policy layer decides which tools may run unattended.',
      architecture:
        'The graph keeps state (messages, step count, results). The tool node executes all requested tool calls, not just the first. A policy module allowlists read-only tools; any other or unknown tool requires explicit human approval and fails closed when approval is unavailable.',
      dataFlow:
        'User prompt -> LLM proposes tool calls -> graph executes read-only calls directly, queues mutating calls for approval -> approved calls run against MCP servers -> results return to the LLM until the step cap or a stop condition.',
      decisions: [
        { title: 'Fail-closed approval', body: 'If the approval gate cannot get a decision, the tool does not run. An unsafe default-deny is safer than an unsafe default-allow.' },
        { title: 'Hard bounds', body: 'A step cap, an overall timeout and a recursion limit guarantee the loop terminates even if the model keeps asking.' },
        { title: 'Portable MCP config', body: 'The workspace path is substituted from the environment instead of being hardcoded, so the agent is not tied to one machine.' },
      ],
      challenges: [
        { title: 'Propagating tool errors', body: 'Earlier drafts swallowed tool errors and looped; making errors visible to the loop (and to the user) changed the graph semantics.' },
        { title: 'Testing safety', body: 'Approval, caps and error paths are covered with mocked tools so the safety logic is verified without a live model.' },
      ],
      testing:
        'pytest with mocked MCP tools covers allow/deny decisions, fail-closed behaviour, step caps, timeouts and multi-call IDs. CI runs the suite and compile checks.',
      limitations: [
        'Live Ollama/MCP runs are unverified in CI (mocked tests only).',
        'The approval gate is not OS-level sandboxing; prompt injection from file/tool output remains a risk.',
        'A `--yes` flag bypasses prompts and should only be used in trusted throwaway workspaces.',
      ],
    },
  },
  {
    slug: 'claim-verifier',
    title: 'Claim Verifier',
    tagline: 'Evidence-based fact checking with live retrieval and NLI classification.',
    problem:
      'Claims spread faster than evidence. Verifying one by hand means searching, reading, and judging support — a repeatable pipeline that retrieves live evidence and classifies support/refute is a useful NLP system to build.',
    year: '2026',
    role: 'Solo project — pipeline, retrieval, NLI, reproducibility.',
    stack: ['Python', 'Transformers', 'Sentence-BERT', 'DistilBERT', 'Streamlit', 'FEVER'],
    capabilities: [
      'Live evidence retrieval from web search and Wikipedia',
      'Sentence-BERT semantic filtering of retrieved evidence',
      'DistilBERT NLI classification: Supports / Refutes / Not Enough Info',
      'Fail-fast when the trained checkpoint is missing (no silent fallback)',
      'Bounded retries and cache; mocked tests and CI',
    ],
    github: 'https://github.com/Gautamo1/Real-Time-Evidence-Based-Claim-Verification-Using-NLP-and-Live-Web-Retrieval',
    demo: null,
    image: '/images/claim-verifier.webp',
    imageAlt: 'Bar chart comparing baseline and fine-tuned NLI model accuracy and macro-F1 on the claim verification task.',
    diagram: {
      nodes: [
        { id: 'ui', label: 'Streamlit UI', sub: 'input a claim', kind: 'client', col: 0, row: 0 },
        { id: 'pipe', label: 'Pipeline', sub: 'validate + normalise', kind: 'api', col: 1, row: 0 },
        { id: 'retr', label: 'Retriever', sub: 'web search + Wikipedia', kind: 'data', col: 2, row: 0 },
        { id: 'filt', label: 'SBERT filter', sub: 'semantic relevance', kind: 'model', col: 3, row: 0 },
        { id: 'nli', label: 'DistilBERT NLI', sub: 'supports / refutes / NEI', kind: 'model', col: 4, row: 0 },
      ],
      edges: [
        { from: 'ui', to: 'pipe' },
        { from: 'pipe', to: 'retr', label: 'claim' },
        { from: 'retr', to: 'filt', label: 'evidence' },
        { from: 'filt', to: 'nli', label: 'top-k' },
      ],
    },
    featured: 4,
    case: {
      motivation:
        'This project is my NLP end-to-end: take a raw claim, gather real evidence, and produce a defensible verdict. It forced me to deal with retrieval quality, model selection, and the honesty problem of reporting metrics you cannot reproduce.',
      solution:
        'A pipeline retrieves candidate evidence from a web search API and Wikipedia, filters it with Sentence-BERT for semantic relevance, then runs a DistilBERT NLI model over claim-evidence pairs to produce a verdict. A Streamlit app exposes it interactively.',
      architecture:
        'Retriever, semantic filter and NLI model are separate modules with bounded retries and a small cache. The pipeline validates the claim and fails fast if the trained checkpoint is absent, rather than silently falling back to an untrained model.',
      dataFlow:
        'Claim -> normalise -> retrieve evidence (web + Wikipedia) -> SBERT ranks evidence by relevance to the claim -> NLI model scores each claim-evidence pair -> aggregate to Supports / Refutes / Not Enough Info with the supporting snippets.',
      decisions: [
        { title: 'No silent fallback', body: 'An untrained classification head produces confident nonsense, so a missing checkpoint raises instead of degrading quietly.' },
        { title: 'Separate filter and NLI', body: 'Retrieved web text is noisy; a semantic filter keeps only evidence relevant to the claim before the expensive NLI pass.' },
        { title: 'Bounded network', body: 'Retrieval retries and cache are bounded so a flaky search API cannot hang the pipeline.' },
      ],
      challenges: [
        { title: 'Honest metrics', body: 'The reported FEVER figures come from a trained checkpoint that is not published; I document that the metrics are not reproduced from the repo instead of overclaiming.' },
        { title: 'Evidence relevance', body: 'Raw search results often miss the claim; the semantic filter materially changed verdict quality.' },
      ],
      testing:
        'Mocked pytest covers pipeline fail-fast, filter behaviour and NLI plumbing; CI runs the suite. The trained-model inference path is verified locally.',
      limitations: [
        'The fine-tuned checkpoint is not published, so reported FEVER metrics are not reproduced from this repository.',
        'Training data is Wikipedia-2017 (FEVER); the model is English-only and inherits that bias.',
      ],
    },
  },
  {
    slug: 'multi-agent',
    title: 'Multi-Agent Article Generator',
    tagline: 'A LangGraph editorial workflow with manager, researcher, writer, reviewer and editor.',
    problem:
      'A single prompt cannot research, draft, critique and revise an article well. Splitting the work across specialised agents only helps if the orchestration — routing, iteration caps, and return paths — is correct.',
    year: '2026',
    role: 'Solo project — graph design, agent prompts, tool hardening.',
    stack: ['Python', 'LangGraph', 'Ollama', 'Serper', 'Streamlit'],
    capabilities: [
      'Five specialised agents with distinct prompts and responsibilities',
      'Revision cap read from config and enforced by the router',
      'Reviewer -> manager return edge so reviews loop back instead of dead-ending',
      'Tool timeouts and error isolation for search/page fetch',
      'Mocked tests and CI',
    ],
    github: 'https://github.com/Gautamo1/multi-agent',
    demo: null,
    image: null,
    imageAlt: '',
    diagram: {
      nodes: [
        { id: 'mgr', label: 'Manager', sub: 'plan + route', kind: 'api', col: 0, row: 0 },
        { id: 'res', label: 'Researcher', sub: 'Serper search', kind: 'tool', col: 1, row: 0 },
        { id: 'wr', label: 'Writer', sub: 'draft', kind: 'model', col: 2, row: 0 },
        { id: 'ed', label: 'Editor', sub: 'polish', kind: 'model', col: 3, row: 0 },
        { id: 'rev', label: 'Reviewer', sub: 'critique', kind: 'model', col: 4, row: 0 },
      ],
      edges: [
        { from: 'mgr', to: 'res' },
        { from: 'res', to: 'wr' },
        { from: 'wr', to: 'ed' },
        { from: 'ed', to: 'rev' },
        { from: 'rev', to: 'mgr', label: 'revise (capped)', back: true },
      ],
    },
    featured: 5,
    case: {
      motivation:
        'Multi-agent demos usually break on orchestration, not on the agents. I built this to learn where LangGraph workflows actually fail: missing return edges, hardcoded iteration caps, and tools without timeouts.',
      solution:
        'A LangGraph graph where a manager plans and routes, a researcher gathers with web search, a writer drafts, an editor polishes, and a reviewer critiques. Reviews route back to the manager for a capped number of revisions.',
      architecture:
        'State carries the article, research notes and a revision counter. The router reads the revision cap from config (not a hardcoded constant) and adds an explicit reviewer -> manager edge so a review cannot terminate the workflow early.',
      dataFlow:
        'Manager decomposes the topic -> Researcher searches and summarises -> Writer drafts -> Editor polishes -> Reviewer critiques -> router increments revision counter and returns to Manager until the cap is reached, then finalises.',
      decisions: [
        { title: 'Config-driven cap', body: 'Reading MAX_REVISIONS from config means changing the constant actually changes behaviour, which a hardcoded counter did not.' },
        { title: 'Explicit return edge', body: 'Adding reviewer -> manager removed a dead-end where a review silently ended the run.' },
        { title: 'Tool hardening', body: 'Search and page-fetch calls have timeouts and error isolation so one bad fetch cannot crash the graph.' },
      ],
      challenges: [
        { title: 'Model config', body: 'An early version pointed Ollama at a Hugging Face URL; Ollama needs a pulled local model name, which I fixed and documented.' },
        { title: 'Import hygiene', body: 'Top-level imports made the package fragile; switching to package-relative imports and a __main__ entry point made it runnable.' },
      ],
      testing:
        'Mocked pytest covers the router, revision cap, return edge, agent prompts and tool error handling; CI runs the suite.',
      limitations: [
        'Live Ollama/Serper runs are unverified in CI (mocked tests only).',
        'The page-fetch tool has no SSRF/private-IP guard and is intended for trusted local CLI use.',
      ],
    },
  },
  {
    slug: 'car-dealership',
    title: 'Car Dealership Inventory',
    tagline: 'Inventory and purchase workflow with JWT authentication and role-based access.',
    problem:
      'A dealership needs inventory, restock and purchase flows with real access control. The interesting engineering problem here was auth: the original signup allowed anyone to register as an admin.',
    year: '2026',
    role: 'Solo project — backend auth remediation, frontend, tests.',
    stack: ['FastAPI', 'SQLAlchemy', 'SQLite', 'React', 'Vite', 'JWT', 'pytest'],
    capabilities: [
      'Public registration always creates a customer; admins are provisioned by an operator CLI',
      'JWT `sub` parsing hardened to return 401 instead of 500 on malformed tokens',
      'Direct bcrypt hashing with >72-byte rejection (broken passlib stack removed)',
      'Regression tests asserting a self-registered user cannot become admin',
      'Backend pytest + frontend lint/test/build in CI',
    ],
    github: 'https://github.com/Gautamo1/car-dealership',
    demo: null,
    image: null,
    imageAlt: '',
    diagram: {
      nodes: [
        { id: 'ui', label: 'React client', sub: 'Vite frontend', kind: 'client', col: 0, row: 0 },
        { id: 'api', label: 'FastAPI', sub: 'JWT auth + RBAC', kind: 'api', col: 1, row: 0 },
        { id: 'orm', label: 'SQLAlchemy', sub: 'repositories + services', kind: 'data', col: 2, row: 0 },
        { id: 'db', label: 'SQLite', sub: 'single file', kind: 'data', col: 3, row: 0 },
        { id: 'cli', label: 'Admin CLI', sub: 'create-admin', kind: 'tool', col: 1, row: 1 },
      ],
      edges: [
        { from: 'ui', to: 'api', label: 'JWT' },
        { from: 'api', to: 'orm' },
        { from: 'orm', to: 'db' },
        { from: 'cli', to: 'orm', label: 'provision' },
      ],
    },
    featured: 6,
    case: {
      motivation:
        'I wanted a full-stack app with genuine role-based access, and then to harden the auth after finding a privilege-escalation hole. Fixing a real security bug end-to-end (schema, route, service, UI, tests) was the point.',
      solution:
        'A layered FastAPI backend (api / schemas / services / repositories / models) with JWT auth and role checks, a SQLAlchemy model over SQLite, and a React frontend. Admins are provisioned out-of-band via a CLI instead of public signup.',
      architecture:
        'Requests flow through route -> service -> repository -> model. Authorization reads the role from the database row, not from the request body. The public registration schema no longer accepts a role field at all.',
      dataFlow:
        'User registers (always customer) or logs in -> API issues a signed JWT -> authenticated requests carry the token -> the API loads the user row and enforces role-based access for inventory/restock/purchase operations.',
      decisions: [
        { title: 'No role in public signup', body: 'Removing `role` from the public request schema makes admin self-registration structurally impossible, not just unvalidated.' },
        { title: 'Operator CLI for admins', body: 'A `create-admin` CLI keeps admin provisioning under operator control instead of exposing it over HTTP.' },
        { title: 'Defensive JWT parsing', body: 'A missing or non-numeric `sub` claim now returns 401 rather than raising a 500.' },
      ],
      challenges: [
        { title: 'Broken hashing stack', body: 'The pinned passlib + bcrypt 5 combination failed outright; replacing it with direct bcrypt and a >72-byte rejection restored working, tested hashing.' },
        { title: 'Proving the fix', body: 'Regression tests now assert that posting role=admin at signup still yields a customer, so the hole cannot silently return.' },
      ],
      testing:
        'Backend pytest covers auth, roles and the provisioning CLI; the frontend suite covers login/register/admin-route behaviour. Both run in CI with lint and build.',
      limitations: [
        'No login/register rate limiting or refresh-token rotation.',
        'SQLite single-file store; JWT is kept in localStorage, which has XSS implications.',
      ],
    },
  },
  {
    slug: 'electrohub',
    title: 'ElectroHub',
    tagline: 'Electronics discovery and comparison app with a hardened API layer.',
    problem:
      'Choosing between dozens of similar devices needs search, filters and side-by-side comparison. ElectroHub is a full-stack storefront, and the engineering interest was in securing a typical CORS/TLS-heavy API.',
    year: '2026',
    role: 'Solo project — full-stack build, security hardening, tests.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Render'],
    capabilities: [
      'Exact-origin CORS allowlist (rejects wildcard)',
      'trust-proxy configured as hop count / IP list, not blind trust',
      'Strict Content-Security-Policy with an external theme script',
      'Verified database TLS for remote hosts',
      'Server unit + PostgreSQL integration tests and CI',
    ],
    github: 'https://github.com/Gautamo1/electrohub',
    demo: null,
    image: '/images/electrohub.webp',
    imageAlt: 'ElectroHub home page with device search, category browsing and comparison calls to action.',
    diagram: {
      nodes: [
        { id: 'client', label: 'React client', sub: 'Vite + Tailwind', kind: 'client', col: 0, row: 0 },
        { id: 'api', label: 'Express API', sub: 'Helmet + CSP + CORS', kind: 'api', col: 1, row: 0 },
        { id: 'db', label: 'PostgreSQL', sub: 'verified TLS', kind: 'data', col: 2, row: 0 },
        { id: 'render', label: 'Render', sub: 'deploy blueprint', kind: 'tool', col: 3, row: 0 },
      ],
      edges: [
        { from: 'client', to: 'api', label: 'REST' },
        { from: 'api', to: 'db', label: 'SQL' },
        { from: 'api', to: 'render' },
      ],
    },
    featured: 7,
    case: {
      motivation:
        'ElectroHub is my "boring but correct" full-stack app: a complete React + Express + PostgreSQL product. I used it to practise the security checklist that most deployed APIs actually need — CORS, proxy trust, CSP and database TLS.',
      solution:
        'A React/Vite client with search, category filters, comparison and a contact flow, backed by an Express API over PostgreSQL with seeded demo devices and a Render deployment blueprint.',
      architecture:
        'The server sets security headers (Helmet), a strict CSP, an exact-origin CORS allowlist, and configures trust-proxy explicitly. Database connections verify TLS certificates for remote hosts. The client is a static SPA served separately.',
      dataFlow:
        'Client queries devices/categories -> API validates input and runs parameterized SQL against PostgreSQL -> results render with filters and comparison; the contact form posts to a server endpoint.',
      decisions: [
        { title: 'Exact-origin CORS', body: 'An allowlist of concrete origins (rejecting `*`) is the only safe default for a credentialed API.' },
        { title: 'Explicit proxy trust', body: 'Configuring trust-proxy as a hop count avoids trusting arbitrary X-Forwarded-* headers from any client.' },
        { title: 'Verified DB TLS', body: 'Disabling certificate validation made remote database connections MITM-able; verification is now enforced with a CA override option.' },
      ],
      challenges: [
        { title: 'CSP without breaking the SPA', body: 'Inlining scripts broke the CSP, so the theme bootstrap was moved to an external file to keep a strict policy.' },
        { title: 'Tests against a real DB', body: 'Integration tests run against a PostgreSQL service in CI to exercise the SQL paths, not just mocks.' },
      ],
      testing:
        'Server unit tests plus PostgreSQL integration tests and a client build run in CI; dependency audits are part of the pipeline.',
      limitations: [
        'The contact endpoint has no rate limiting or CAPTCHA.',
        'There are no user accounts; the live Render deployment path is unverified.',
      ],
    },
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export const featuredProjects: Project[] = [...projects].sort((a, b) => a.featured - b.featured)