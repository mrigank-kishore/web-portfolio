// A tiny SVG kit for architecture diagrams.
// Everything is drawn with the site's CSS variables, so diagrams follow the light/dark theme.
// Diagrams are generic by rule: no employer names, products or screenshots.

import type { ReactNode } from 'react'
import type { DiagramId } from '@/data/case-studies'

interface BoxProps {
  x: number
  y: number
  w: number
  h: number
  title: string
  lines?: string[]
  accent?: boolean
}

function Box({ x, y, w, h, title, lines = [], accent = false }: BoxProps) {
  const lineHeight = 18
  const blockHeight = 20 + lines.length * lineHeight
  const top = y + (h - blockHeight) / 2 + 14
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill={accent ? 'var(--accent-soft)' : 'var(--surface)'}
        stroke={accent ? 'var(--accent)' : 'var(--text-muted)'}
        strokeWidth={1.5}
      />
      <text x={x + w / 2} y={top} textAnchor="middle" fontSize={15} fontWeight={600} fill="var(--text-primary)">
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={x + w / 2}
          y={top + 22 + i * lineHeight}
          textAnchor="middle"
          fontSize={12.5}
          fill="var(--text-secondary)"
        >
          {line}
        </text>
      ))}
    </g>
  )
}

function Group({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={16} fill="none" stroke="var(--text-muted)" strokeDasharray="6 6" />
      <text x={x + 16} y={y + 24} fontSize={12.5} fontWeight={600} fill="var(--text-muted)" letterSpacing={1}>
        {label.toUpperCase()}
      </text>
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label?: string }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--accent)" strokeWidth={2} markerEnd="url(#arrowhead)" />
      {label && (
        <text
          x={(x1 + x2) / 2}
          y={(y1 + y2) / 2 - 8}
          textAnchor="middle"
          fontSize={12}
          fill="var(--text-secondary)"
        >
          {label}
        </text>
      )}
    </g>
  )
}

function Svg({ title, children, height }: { title: string; children: ReactNode; height: number }) {
  return (
    <svg viewBox={`0 0 880 ${height}`} role="img" aria-label={title} className="w-full h-auto" fontFamily="var(--font-sans), system-ui, sans-serif">
      <defs>
        <marker id="arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent)" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

function EdgeAiDiagram() {
  return (
    <Svg title="Edge-AI traffic platform architecture" height={430}>
      <Group x={10} y={10} w={860} h={300} label="Air-gapped deployment" />
      <Box x={30} y={110} w={170} h={110} title="Roadside devices" lines={['Cameras', 'IoT sensors']} />
      <Box x={250} y={90} w={190} h={150} title="Edge AI" lines={['Number-plate recognition', 'Vehicle classification', 'Incident detection']} accent />
      <Box x={490} y={125} w={110} h={80} title="Events" lines={['Event-driven']} />
      <Box x={650} y={50} w={200} h={70} title="Command centre" lines={['Operations, hotlists']} accent />
      <Box x={650} y={135} w={200} h={70} title="Video platform" lines={['Chunked, redundant storage']} />
      <Box x={650} y={220} w={200} h={70} title="Analytics" />
      <Arrow x1={200} y1={165} x2={248} y2={165} />
      <Arrow x1={440} y1={165} x2={488} y2={165} />
      <Arrow x1={600} y1={150} x2={648} y2={90} />
      <Arrow x1={600} y1={165} x2={648} y2={170} />
      <Arrow x1={600} y1={180} x2={648} y2={250} />
      <Box x={560} y={340} w={290} h={80} title="Responders" lines={['WhatsApp alerts, evidence and video Q&A']} />
      {/* Alerts and evidence go from the command centre to responders */}
      <path d="M 850 85 L 862 85 L 862 380 L 854 380" fill="none" stroke="var(--accent)" strokeWidth={2} markerEnd="url(#arrowhead)" />
    </Svg>
  )
}

function MigrationDiagram() {
  return (
    <Svg title="Cloud migration architecture" height={400}>
      <Box x={20} y={70} w={170} h={90} title="On-premises" lines={['Data centres']} />
      <Box x={20} y={230} w={170} h={90} title="Azure" lines={['Existing workloads']} />
      <Arrow x1={190} y1={115} x2={278} y2={180} label="" />
      <Arrow x1={190} y1={275} x2={278} y2={215} />
      <text x={215} y={200} textAnchor="middle" fontSize={12} fill="var(--text-secondary)">500+</text>
      <text x={215} y={216} textAnchor="middle" fontSize={12} fill="var(--text-secondary)">services</text>
      <Group x={280} y={10} w={590} h={380} label="AWS, multi-account" />
      <Box x={300} y={50} w={550} h={60} title="Hub: shared networking, central ingress and egress" accent />
      <Group x={300} y={130} w={265} h={240} label="Region A" />
      <Group x={585} y={130} w={265} h={240} label="Region B" />
      <Box x={320} y={170} w={225} h={80} title="Microservices" lines={['Active']} />
      <Box x={605} y={170} w={225} h={80} title="Microservices" lines={['Active']} />
      <Box x={320} y={270} w={225} h={80} title="Data and cache" lines={['Redis, CDN']} />
      <Box x={605} y={270} w={225} h={80} title="Data and cache" lines={['Redis, CDN']} />
      <Arrow x1={545} y1={210} x2={603} y2={210} />
      <Arrow x1={605} y1={220} x2={547} y2={220} />
      <text x={575} y={200} textAnchor="middle" fontSize={11} fill="var(--text-secondary)">DR</text>
    </Svg>
  )
}

function PlatformDiagram() {
  return (
    <Svg title="Internal developer platform and landing zones" height={420}>
      <Box x={20} y={20} w={840} h={70} title="40+ product teams" lines={['Ship through golden paths, not tickets']} />
      <Arrow x1={440} y1={90} x2={440} y2={118} />
      <Box x={20} y={120} w={840} h={80} title="Internal developer platform" lines={['Self-service infrastructure · CI/CD templates · onboarding']} accent />
      <Arrow x1={220} y1={200} x2={220} y2={238} />
      <Arrow x1={660} y1={200} x2={660} y2={238} />
      <Group x={20} y={240} w={400} h={170} label="AWS accounts" />
      <Group x={460} y={240} w={400} h={170} label="Azure subscriptions" />
      <Box x={40} y={280} w={170} h={110} title="Hub" lines={['Networking', 'Ingress / egress', 'Policies']} accent />
      <Box x={230} y={280} w={170} h={110} title="Spokes" lines={['One per team', 'or product']} />
      <Box x={480} y={280} w={170} h={110} title="Hub" lines={['Networking', 'Ingress / egress', 'Policies']} accent />
      <Box x={670} y={280} w={170} h={110} title="Spokes" lines={['One per team', 'or product']} />
    </Svg>
  )
}

function DataPlatformDiagram() {
  return (
    <Svg title="Real-time data platform architecture" height={300}>
      <Box x={10} y={90} w={150} h={110} title="Source systems" lines={['Applications', 'Databases']} />
      <Box x={200} y={90} w={160} h={110} title="Capture" lines={['Change capture', 'Streaming']} accent />
      <Box x={400} y={90} w={150} h={110} title="Process" lines={['Transform', 'Validate']} />
      <Box x={590} y={90} w={130} h={110} title="Warehouse" lines={['Redshift']} accent />
      <Box x={760} y={90} w={110} h={110} title="15+ teams" lines={['Analytics', 'Reporting']} />
      <Arrow x1={160} y1={145} x2={198} y2={145} />
      <Arrow x1={360} y1={145} x2={398} y2={145} />
      <Arrow x1={550} y1={145} x2={588} y2={145} />
      <Arrow x1={720} y1={145} x2={758} y2={145} />
      <text x={440} y={250} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--accent)">
        Around 4 hours → 5–10 minutes, TB-scale daily
      </text>
    </Svg>
  )
}

function RagDiagram() {
  return (
    <Svg title="Enterprise RAG assistant architecture" height={360}>
      <Group x={10} y={10} w={420} h={170} label="Ingestion" />
      <Box x={30} y={60} w={160} h={100} title="Enterprise" lines={['documents']} />
      <Box x={240} y={60} w={170} h={100} title="Prepare and index" lines={['For retrieval']} />
      <Arrow x1={190} y1={110} x2={238} y2={110} />
      <Box x={490} y={60} w={180} h={100} title="Azure AI Search" lines={['Index']} accent />
      <Arrow x1={410} y1={110} x2={488} y2={110} />
      <Group x={10} y={200} w={860} h={150} label="Question time" />
      <Box x={30} y={245} w={160} h={85} title="User question" />
      <Box x={240} y={245} w={170} h={85} title="Orchestration" lines={['Retrieve, then prompt']} />
      <Box x={490} y={245} w={180} h={85} title="Azure OpenAI" lines={['Grounded answer']} accent />
      <Box x={720} y={245} w={130} h={85} title="Answer" lines={['To the user']} />
      <Arrow x1={190} y1={287} x2={238} y2={287} />
      <Arrow x1={410} y1={270} x2={540} y2={162} />
      <Arrow x1={410} y1={300} x2={488} y2={300} />
      <Arrow x1={670} y1={287} x2={718} y2={287} />
    </Svg>
  )
}

function PaasDiagram() {
  return (
    <Svg title="Internal PaaS for microservices" height={320}>
      <Box x={10} y={110} w={150} h={100} title="Product teams" lines={['Many tenants']} />
      <Group x={200} y={20} w={420} h={280} label="Internal PaaS" />
      <Box x={225} y={70} w={170} h={90} title="Multi-tenant CI/CD" lines={['Build, test, package']} accent />
      <Box x={425} y={70} w={170} h={90} title="Containers" lines={['Containerised services']} />
      <Box x={225} y={190} w={370} h={80} title="Release strategies" lines={['Blue-green · canary']} accent />
      <Box x={680} y={110} w={190} h={100} title="AWS" lines={['Microservices running']} />
      <Arrow x1={160} y1={160} x2={223} y2={115} />
      <Arrow x1={395} y1={115} x2={423} y2={115} />
      <Arrow x1={510} y1={160} x2={510} y2={188} />
      <Arrow x1={595} y1={230} x2={678} y2={175} />
    </Svg>
  )
}

const diagrams: Record<DiagramId, () => JSX.Element> = {
  'edge-ai': EdgeAiDiagram,
  migration: MigrationDiagram,
  platform: PlatformDiagram,
  'data-platform': DataPlatformDiagram,
  rag: RagDiagram,
  paas: PaasDiagram,
}

export default function Diagram({ id, caption }: { id: DiagramId; caption: string }) {
  const Component = diagrams[id]
  return (
    <figure className="card overflow-x-auto">
      <div className="min-w-[640px]">
        <Component />
      </div>
      <figcaption className="mt-4 text-sm text-[var(--text-muted)]">{caption}</figcaption>
    </figure>
  )
}
