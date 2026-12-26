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
    slug: 'hackrx6',
    title: 'HackRx6.0',
    tagline: 'Document question answering over PDF, DOCX and EML with Gemini, FAISS and PostgreSQL.',
    problem:
      'Policy, insurance and HR documents are long and specific to each request. A general chatbot cannot reliably answer from one particular document, and rebuilding the same index for identical content wastes work. HackRx6.0 takes a document URL and up to 50 questions and answers from retrieved passages instead of the whole file.',
    year: '2025',
    role: 'Solo project — FastAPI service, retrieval pipeline, download guards, tests.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'FAISS', 'Gemini API', 'pdfplumber', 'mammoth', 'pytest'],
    capabilities: [
      'Bearer authentication with constant-time comparison and fail-closed missing-key handling',
      'Per-token sliding-window rate limit returning HTTP 429 with Retry-After',
      'SSRF-guarded downloads with per-hop checks, size limits and magic-byte validation',
      'SHA-256 document cache in PostgreSQL using FAISS-native bytes and JSONB chunks',
      'Concurrent Gemini embeddings, FAISS top-k retrieval and optional CrossEncoder reranking',
    ],
    github: 'https://github.com/Gautamo1/HackRx6.0',
    demo: null,
    image: null,
    imageAlt: '',
    diagram: {
      nodes: [
        { id: 'client', label: 'API client', sub: 'POST + Bearer token', kind: 'client', col: 0, row: 0 },
        { id: 'api', label: 'FastAPI', sub: 'auth + rate limit', kind: 'api', col: 1, row: 0 },
        { id: 'download', label: 'URL guard + download', sub: 'SSRF, size, file type', kind: 'gate', col: 2, row: 0 },
        { id: 'parse', label: 'Parser + chunker', sub: 'PDF / DOCX / EML', kind: 'tool', col: 3, row: 0 },
        { id: 'retrieve', label: 'Embed + FAISS', sub: 'Gemini + IndexFlatL2', kind: 'model', col: 4, row: 0 },
        { id: 'db', label: 'PostgreSQL', sub: 'FAISS bytes + JSON chunks', kind: 'data', col: 3, row: 1 },
        { id: 'llm', label: 'Gemini 2.5 Flash', sub: 'answers from top chunks', kind: 'model', col: 4, row: 1 },
      ],
      edges: [
        { from: 'client', to: 'api', label: 'POST' },
        { from: 'api', to: 'download', label: 'document URL' },
        { from: 'download', to: 'parse', label: 'temp file' },
        { from: 'parse', to: 'retrieve', label: 'chunks' },
        { from: 'parse', to: 'db', label: 'SHA-256 cache' },
        { from: 'retrieve', to: 'db', label: 'persist index', back: true },
        { from: 'retrieve', to: 'llm', label: 'top chunks' },
      ],
    },
    featured: 1,
    case: {
      motivation:
        'A document Q&A system has to solve two separate problems: find the passages that actually answer each question, and produce a short answer grounded in those passages. HackRx6.0 was built for HackRx 2025 as a single-document API. It also has to accept an arbitrary URL safely, cache repeated work, and fail clearly when the document or the configuration is bad.',
      solution:
        'One FastAPI endpoint, `POST /hackrx/run`, accepts a public PDF, DOCX or EML URL and 1–50 questions. The service authenticates the request, downloads and validates the file, extracts and chunks its text, embeds the chunks with Gemini and builds a FAISS index. The index and chunks are cached in PostgreSQL by SHA-256 hash. Each question is embedded, searched and answered by Gemini from the two highest-ranked chunks.',
      architecture:
        'The app is a FastAPI factory with startup database initialization and two unauthenticated status routes (`GET /` and `HEAD /`). The query route depends on a Bearer-token check that compares against `API_TOKEN` in constant time and returns 503 when the server token is missing. A per-token sliding-window limiter runs before any download and returns 429 with `Retry-After` instead of sleeping. The downloader validates the URL and every redirect hop against an SSRF guard, caps the response at 25 MiB, and identifies the format from file bytes rather than the URL suffix or Content-Type. Indexes are stored with `faiss.serialize_index` and chunk text as JSONB; pickle payloads are rejected. CrossEncoder reranking is optional and falls back to FAISS order when the package is absent or fails to load.',
      dataFlow:
        'Document workflow: the client sends a URL and questions → FastAPI checks the Bearer token, request schema and rate limit → the downloader validates the URL, follows up to 5 redirects with re-validation, streams the file to a random temp name and checks magic bytes → SHA-256 hashes the file → PostgreSQL is queried by hash. On a miss, the parser extracts text (pdfplumber, mammoth or stdlib email), the chunker creates sentence-aware chunks of about 250 words with one-sentence overlap, Gemini embeds chunks concurrently (`models/embedding-001` by default), and FAISS builds an `IndexFlatL2` that is saved to PostgreSQL as native bytes along with the JSONB chunk list. Retrieval: each question is embedded, FAISS returns the top 5 candidates, invalid indices are discarded, optional reranking keeps at most 3 chunks, and the first 2 chunks are inserted into a prompt answered by Gemini (`gemini-2.5-flash` by default). Questions run concurrently through `asyncio.gather`, and the response is `{"answers": [...]}`.',
      decisions: [
        { title: 'Cache by content hash', body: 'The SHA-256 of the downloaded bytes is the primary key, so the same document at a different URL reuses the stored index and chunks. The trade-off is that the file is always downloaded before the cache can be checked.' },
        { title: 'FAISS-native bytes + JSONB', body: 'Indexes use `faiss.serialize_index` instead of pickle, so tampered database rows cannot trigger arbitrary code execution during deserialization. Legacy pickle rows are detected and rejected with a re-ingest error rather than unpickled.' },
        { title: 'Guard every download hop', body: 'The URL guard rejects non-HTTP schemes, embedded credentials, non-public resolved IPs and hosts outside an optional allowlist. Redirects are followed manually and re-validated, and magic-byte checks reject HTML or renamed files disguised as documents.' },
        { title: 'Fail closed on auth and config', body: 'A missing server token returns 503, a wrong token returns 401, and a missing Gemini key returns 503. The rate limiter keys buckets by a SHA-256 fingerprint of the normalized token, so header casing or whitespace variants cannot multiply the limit.' },
      ],
      challenges: [
        { title: 'Safe persistence of vector indexes', body: 'Replacing pickle with FAISS-native serialization meant rejecting old rows explicitly and mapping malformed payloads to a re-ingest response instead of an unhandled deserialization error.' },
        { title: 'Retrieval without a local model stack', body: 'Gemini embeddings and FAISS avoid shipping a PyTorch model in the default install. Reranking is optional; when absent, the first three FAISS results are kept and the top two enter the prompt.' },
        { title: 'Bounding untrusted input', body: 'The API limits URLs to 4096 characters, documents to 25 MiB, and questions to 50 per request. The downloader removes partial files on failure and keeps signed query strings out of client-facing errors.' },
      ],
      testing:
        '179 pytest tests passed locally on Python 3.11.9 with PostgreSQL 18 (173 passed and 6 PostgreSQL tests skipped without `TEST_DATABASE_URL`). The suite covers URL/IP rules, redirect and size limits, magic-byte checks, FAISS serialization round-trips, legacy pickle rejection, real PostgreSQL index/chunk persistence, auth, rate limiting, route cache-hit/miss paths, FAISS result selection and prompt helpers. External HTTP and Gemini SDK calls are mocked. GitHub Actions CI passed on `main` with a PostgreSQL 16 service. Live Gemini calls, real remote downloads, real-world PDF/DOCX parsing, CrossEncoder reranking and any deployed instance are not verified.',
      limitations: [
        'The rate limiter is in-process and resets on restart; it does not coordinate across workers or instances.',
        'No OCR: scanned or image-only PDFs yield no extractable text and return 422.',
        'Answers are plain strings with no citations; after optional reranking, only the top two chunks are placed in the prompt.',
        'Live Gemini calls, real remote documents, real-world PDF/DOCX extraction, the optional CrossEncoder reranker and any deployment are not verified by the automated suite.',
        'The document is always downloaded before the cache lookup, and query embeddings use the same `retrieval_document` task type as document chunks; no retrieval-quality benchmark is included.',
        'Database failures and non-configuration Gemini errors surface as server errors, and downloaded files and parsed-text caches are not cleaned automatically.',
      ],
    },
  },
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
    featured: 2,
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
    featured: 4,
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
        { title: 'SSRF without breaking real URLs', body: 'Blocking private ranges had to still allow public internet hosts, validating each redirect hop and disabling remote URL downloads by default unless an allowlist or explicit opt-in is configured.' },
        { title: 'Keeping tests fast', body: 'The full model stack is heavy, so CI runs mocked security and API tests while the heavy path stays documented as unverified without a GPU environment.' },
      ],
      testing:
        '81 pytest tests passed in the project verification environment with the ML stack stubbed and network/model calls mocked (security, API endpoints, and retriever scoring). The repository CI runs those tests and builds the React frontend; the GPU/Mistral answer path and real model downloads were not executed there.',
      limitations: [
        'The Mistral/GPU answer-generation path, real model downloads and answer quality are unverified in the verification environment.',
        'There is no authentication or rate limiting; run on loopback or behind a proxy.',
        'Remote URL downloads are disabled by default and require an allowlist or explicit opt-in; DNS rebinding between validation and connect remains a residual risk without egress filtering.',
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
    featured: 5,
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
        '118 pytest tests passed in the project verification environment on Python 3.12 with the LLM, MCP and network boundaries replaced by fakes. The suite covers policy allow/deny decisions, fail-closed approval, step and time bounds, multi-call IDs, error paths and MCP adapter behaviour. CI passes on `main`; live Ollama generation, real MCP server connections and end-to-end task quality are not verified.',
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
    featured: 7,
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
        '58 pytest tests passed in Python 3.11 with network and ML calls mocked, covering retrieval, ranking, pipeline logic, evaluation metrics, semantic filtering, checkpoint refusal and model-loading plumbing. CI runs the mocked suite and byte-compiles sources. The trained checkpoint is not published, the Streamlit UI and full ML inference were not re-verified, and the reported FEVER metrics are not reproduced from this repository.',
      limitations: [
        'The fine-tuned checkpoint is not published, so reported FEVER metrics are not reproduced from this repository.',
        'Training data is Wikipedia-2017 (FEVER); the model is English-only and inherits that bias.',
      ],
    },
  },
  {
    slug: 'multi-agent',
    title: 'Multi-Agent Research Workflow',
    tagline: 'A LangGraph editorial workflow for researching, drafting, reviewing and revising an article.',
    problem:
      'A single prompt cannot research, draft, critique and revise an article well. Splitting the work across specialised agents only helps if the orchestration — routing, revision caps and return paths — is correct.',
    year: '2026',
    role: 'Solo project — graph design, agent prompts, tool safety, tests.',
    stack: ['Python', 'LangGraph', 'LangChain', 'Ollama', 'Serper', 'BeautifulSoup'],
    capabilities: [
      'Five roles: manager, researcher, writer, reviewer and editor',
      'Reviewer runs after every editor pass; the revision cap is read from config',
      'Router terminates repeated reviewer, writer or researcher loops instead of hitting recursion limits',
      'Guarded page fetch with public-IP checks on every redirect, a size cap and a deadline',
      'Mocked tests and CI (Ollama and Serper calls are faked)',
    ],
    github: 'https://github.com/Gautamo1/multi-agent',
    demo: null,
    image: null,
    imageAlt: '',
    diagram: {
      nodes: [
        { id: 'mgr', label: 'Manager', sub: 'plan + route', kind: 'api', col: 0, row: 0 },
        { id: 'res', label: 'Researcher', sub: 'Serper + page fetch', kind: 'tool', col: 1, row: 0 },
        { id: 'wr', label: 'Writer', sub: 'draft', kind: 'model', col: 2, row: 0 },
        { id: 'rev', label: 'Reviewer', sub: 'good / poor', kind: 'model', col: 3, row: 0 },
        { id: 'ed', label: 'Editor', sub: 'revise if poor', kind: 'model', col: 4, row: 0 },
      ],
      edges: [
        { from: 'mgr', to: 'res', label: 'research' },
        { from: 'res', to: 'wr', label: 'notes' },
        { from: 'wr', to: 'rev', label: 'draft' },
        { from: 'rev', to: 'ed', label: 'if poor' },
        { from: 'ed', to: 'mgr', label: 'revise (capped)', back: true },
      ],
    },
    featured: 3,
    case: {
      motivation:
        'Multi-agent demos often break on orchestration, not on the agents. I built this to understand where LangGraph workflows fail: missing return edges, hardcoded iteration caps, unguarded tools and ambiguous routing.',
      solution:
        'A CLI runs a LangGraph workflow where a manager routes work between a researcher, writer, reviewer and editor. The researcher uses Serper web search and a guarded page-fetch tool, the writer drafts, the reviewer returns structured good/poor feedback, and the editor revises until the article is approved or the revision cap is reached.',
      architecture:
        'State carries the article, research notes, reviewer feedback and a revision counter. Every worker returns to the manager, which picks the next role. The deterministic router reads `MAX_REVISIONS` from config, forces a reviewer pass after every editor pass, and stops repeated reviewer, writer or researcher loops. The researcher and writer cannot overwrite existing research or a draft. Search and page-fetch calls have timeouts and error isolation; page fetches validate public IPs on every redirect, cap response size and enforce an overall deadline.',
      dataFlow:
        'Topic → manager chooses the next role → researcher gathers facts with Serper search and guarded page fetches → writer drafts the article → reviewer returns quality and feedback → if poor, editor revises and increments the revision counter → reviewer runs again → manager ends the run when the review is good or the revision cap is reached. Every worker returns control to the manager.',
      decisions: [
        { title: 'Config-driven revision cap', body: '`MAX_REVISIONS` is read from config at runtime, so changing the environment value or setting actually changes the router behaviour and bounds the loop.' },
        { title: 'Review after every edit', body: 'After the editor runs, the deterministic router always sends the draft to the reviewer. The model can choose the next role, but it cannot skip verification of a revision.' },
        { title: 'Explicit reviewer return edge', body: 'Reviewer, writer, researcher and editor all route back to the manager, so a critique loops into another decision instead of dead-ending the workflow.' },
        { title: 'Guarded research tools', body: '`fetch_page` rejects private, loopback, link-local and other non-public destinations on every hop, caps responses at 2 MiB and closes responses on all paths so one bad page cannot hang the graph.' },
      ],
      challenges: [
        { title: 'Loop termination', body: 'Even with a revision cap, a model can keep choosing the same role. The router ends repeated reviewer, writer or researcher loops after a review instead of running into LangGraph recursion limits.' },
        { title: 'Model configuration', body: 'Ollama expects a pulled local model name such as `qwen3:8b`; an earlier Hugging Face URL was invalid and is now rejected by config validation.' },
        { title: 'Package imports', body: 'Switching to package-relative imports and a `python -m article_generator` entry point made the workflow runnable from the repository root rather than only from inside the package directory.' },
      ],
      testing:
        '111 pytest tests passed locally on Python 3.12 with Ollama, HTTP, DNS and Serper calls replaced by fakes. The suite covers routing, the revision cap, forced reviewer passes, return edges, loop termination, agent prompts, config validation, guarded page fetches, tool errors and the CLI entry point. The CI workflow has passed on `main`. Live Ollama and Serper runs and generated article quality are not verified.',
      limitations: [
        'Live Ollama and Serper runs and article quality are unverified in CI; the tests fake the model and network boundaries.',
        'The workflow is CLI-only and in-memory: there is no persistence, resume or web UI.',
        'Page-fetch validation still leaves a DNS-rebinding window between resolution and connection, and prompt injection from fetched pages is not mitigated.',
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
    role: 'Solo project — auth hardening, backend, frontend, tests.',
    stack: ['FastAPI', 'SQLAlchemy', 'SQLite', 'React', 'Vite', 'JWT', 'pytest'],
    capabilities: [
      'Public registration always creates a customer; admins are provisioned by an operator CLI',
      'JWT `sub` parsing hardened to return 401 instead of 500 on malformed tokens',
      'Direct bcrypt hashing with >72-byte rejection (broken passlib stack removed)',
      'Regression tests asserting a self-registered user cannot become admin',
      'Atomic stock updates: conditional `UPDATE ... WHERE stock > 0` for purchases and in-database increments for restocks',
      'Database-backed concurrency tests (independent sessions, barriers, repeated runs) for last-unit races, restocks and rollbacks',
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
        { title: 'Atomic inventory updates', body: 'Purchases run one conditional `UPDATE ... SET stock = stock - 1 WHERE id = :id AND stock > 0` and check the affected row count; zero rows is a 404 for a missing vehicle or a 400 for out-of-stock. Restocks use `SET stock = stock + :quantity`, so concurrent increments are not lost.' },
      ],
      challenges: [
        { title: 'Broken hashing stack', body: 'The pinned passlib + bcrypt 5 combination failed outright; replacing it with direct bcrypt and a >72-byte rejection restored working, tested hashing.' },
        { title: 'Proving the fix', body: 'Regression tests now assert that posting role=admin at signup still yields a customer, so the hole cannot silently return.' },
        { title: 'Reproducing an oversell race', body: 'Against the previous read-modify-write code in an isolated worktree, 3 of 20 two-thread last-unit trials let both purchases succeed, and 50 competing purchases for 10 units recorded 43 successes with final stock 6. After switching to conditional SQL updates the same harness gives exactly one success per last-unit trial and 10 successes / 40 out-of-stock for the burst, with final stock 0.' },
      ],
      testing:
        'The repository verification notes report 65 backend pytest tests, including a concurrency suite against temporary file-backed SQLite databases (independent sessions and connections, thread barriers, HTTP bursts repeated over several runs, bounded timeouts, and rollback/session-reuse checks), plus 34 frontend Vitest tests across 13 files with lint and production build passing. On local SQLite (not a throughput benchmark), every one of 10 repeated 50-attempt purchase runs produced exactly 10 successes, 40 out-of-stock rejections and final stock 0; 10 concurrent restock runs always ended at 65 from 5 + 60; and 10 mixed purchase/restock runs conserved inventory. CI runs backend tests, frontend lint/tests/build and dependency audits. Live deployment and manual end-to-end browser flows were not re-verified for this portfolio update.',
      limitations: [
        'SQLite single-file store; atomic updates protect stock under concurrency, but there is no schema-level CHECK (stock >= 0) constraint (no migration tooling) and the admin vehicle-update request still accepts arbitrary stock values.',
        'No login/register rate limiting or refresh-token rotation; JWT is kept in localStorage, which has XSS implications.',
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
    featured: 8,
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
        'Repository verification notes report 12 server unit tests and 29 server tests with real PostgreSQL, plus a passing production client build and headless Chrome smoke check of the home and device pages. CI runs unit and PostgreSQL integration tests, client build and dependency audits. The live Render deployment was not verified.',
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