import type { DiagramEdge, DiagramNode } from '../data/projects'

interface Props {
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  title: string
  compact?: boolean
}

const COL_W = 240
const ROW_H = 104
const NODE_W = 170
const NODE_H = 66
const PAD = 14

function nodePos(n: DiagramNode) {
  return { x: PAD + n.col * COL_W, y: PAD + n.row * ROW_H }
}

/** Orthogonal, data-driven SVG architecture diagram. */
export function ArchitectureDiagram({ nodes, edges, title, compact = false }: Props) {
  const cols = Math.max(...nodes.map((n) => n.col)) + 1
  const rows = Math.max(...nodes.map((n) => n.row)) + 1
  const width = PAD * 2 + (cols - 1) * COL_W + NODE_W
  const height = PAD * 2 + (rows - 1) * ROW_H + NODE_H
  const byId = new Map(nodes.map((n) => [n.id, n]))

  const paths: { d: string; label?: string | undefined; lx?: number | undefined; ly?: number | undefined; back: boolean }[] = []

  for (const e of edges) {
    const from = byId.get(e.from)
    const to = byId.get(e.to)
    if (!from || !to) continue
    const fp = nodePos(from)
    const tp = nodePos(to)

    if (e.back || to.col < from.col) {
      // Route below both nodes with a dashed return path.
      const fbx = fp.x + NODE_W / 2
      const fby = fp.y + NODE_H
      const tbx = tp.x + NODE_W / 2
      const tby = tp.y + NODE_H
      const below = Math.max(fby, tby) + 26
      const d = `M ${fbx} ${fby} L ${fbx} ${below} L ${tbx} ${below} L ${tbx} ${tby + 6}`
      paths.push({ d, label: e.label, lx: (fbx + tbx) / 2, ly: below - 6, back: true })
    } else if (to.col === from.col) {
      const sx = fp.x + NODE_W / 2
      const sy = fp.y + NODE_H
      const ty = tp.y
      paths.push({ d: `M ${sx} ${sy} L ${sx} ${ty - 6}`, label: e.label, lx: sx + 8, ly: (sy + ty) / 2, back: false })
    } else {
      const sx = fp.x + NODE_W
      const sy = fp.y + NODE_H / 2
      const tx = tp.x
      const ty = tp.y + NODE_H / 2
      const mid = (sx + tx) / 2
      const d = `M ${sx} ${sy} L ${mid} ${sy} L ${mid} ${ty} L ${tx - 6} ${ty}`
      paths.push({ d, label: e.label, lx: mid, ly: (sy + ty) / 2 - 6, back: false })
    }
  }

  return (
    <figure
      className="w-full overflow-x-auto rounded-md border border-line bg-surface"
      role="img"
      aria-label={`Architecture diagram: ${title}`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mx-auto block h-auto w-full"
        style={{ minWidth: compact ? 520 : 640, maxWidth: 900 }}
        aria-hidden="true"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-accent)" />
          </marker>
        </defs>

        {paths.map((p, i) => (
          <g key={i}>
            <path
              d={p.d}
              fill="none"
              stroke={p.back ? 'var(--color-faint)' : 'var(--color-accent)'}
              strokeWidth={1.4}
              strokeDasharray={p.back ? '4 4' : undefined}
              markerEnd="url(#arrow)"
              opacity={p.back ? 0.8 : 0.9}
            />
            {p.label && (
              <text
                x={p.lx}
                y={p.ly}
                textAnchor="middle"
                fontSize={9.5}
                fontFamily="var(--font-mono)"
                fill="var(--color-dim)"
              >
                {p.label}
              </text>
            )}
          </g>
        ))}

        {nodes.map((n) => {
          const { x, y } = nodePos(n)
          return (
            <g key={n.id}>
              <rect x={x} y={y} width={NODE_W} height={NODE_H} rx={6} fill="var(--color-surface2)" stroke="var(--color-line-strong)" strokeWidth={1} />
              <rect x={x} y={y} width={3} height={NODE_H} rx={1.5} fill="var(--color-accent)" opacity={0.85} />
              <text x={x + 14} y={y + 27} fontSize={13} fontWeight={600} fontFamily="var(--font-display)" fill="var(--color-ink)">
                {n.label}
              </text>
              {n.sub && !compact && (
                <text x={x + 14} y={y + 46} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--color-dim)">
                  {n.sub}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <figcaption className="sr-only">{title} architecture</figcaption>
    </figure>
  )
}