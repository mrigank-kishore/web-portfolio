// The architecture diagrams, and the small kit they are drawn with.
// Their colours are in case-study.css, so they follow the light/dark theme.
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

const TITLE = 22
const LINE = 19

/** A box. With `accent` it is solid: the part that was designed and built here. */
function Box({ x, y, w, h, title, lines = [], accent = false }: BoxProps) {
  const top = y + (h - TITLE - lines.length * LINE) / 2 + 16
  return (
    <g className={accent ? 'box solid' : 'box'}>
      <rect x={x} y={y} width={w} height={h} rx={5} />
      <text x={x + w / 2} y={top} className="name">
        {title}
      </text>
      {lines.map((line, i) => (
        <text key={line} x={x + w / 2} y={top + TITLE + i * LINE}>
          {line}
        </text>
      ))}
    </g>
  )
}

/** A boundary around other boxes. One inside another is `inner`. */
function Group({ x, y, w, h, label, inner }: { x: number; y: number; w: number; h: number; label: string; inner?: boolean }) {
  return (
    <g className={inner ? 'group inner' : 'group'}>
      <rect x={x} y={y} width={w} height={h} rx={8} />
      <text x={x + 20} y={y + 27}>
        {label}
      </text>
    </g>
  )
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <path d={`M${x1} ${y1}L${x2} ${y2}`} className="arrow" markerEnd="url(#arrowhead)" />
}

/** The viewBox ends where the drawing does, so that a diagram lines up with the text around it. */
function Svg({ title, viewBox, children }: { title: string; viewBox: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={title}>
      <defs>
        <marker id="arrowhead" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M0 0L10 5L0 10z" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

function EdgeAiDiagram() {
  return (
    <Svg title="Edge-AI traffic platform architecture" viewBox="10 10 867 411">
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
      <path d="M850 85H875V380H852" className="arrow" markerEnd="url(#arrowhead)" />
    </Svg>
  )
}

function MigrationDiagram() {
  return (
    <Svg title="Cloud migration architecture" viewBox="19 10 851 380">
      <Box x={20} y={70} w={170} h={90} title="On-premises" lines={['Data centres']} />
      <Box x={20} y={230} w={170} h={90} title="Azure" lines={['Existing workloads']} />
      <Arrow x1={190} y1={115} x2={278} y2={180} />
      <Arrow x1={190} y1={275} x2={278} y2={215} />
      <text x={224} y={192}>
        500+
      </text>
      <text x={224} y={210}>
        services
      </text>
      <Group x={280} y={10} w={590} h={380} label="AWS, multi-account" />
      <Box x={300} y={50} w={550} h={60} title="Hub: shared networking, central ingress and egress" accent />
      <Group x={300} y={130} w={265} h={240} label="Region A" inner />
      <Group x={585} y={130} w={265} h={240} label="Region B" inner />
      <Box x={320} y={170} w={225} h={80} title="Microservices" lines={['Active']} />
      <Box x={605} y={170} w={225} h={80} title="Microservices" lines={['Active']} />
      <Box x={320} y={270} w={225} h={80} title="Data and cache" lines={['Redis, CDN']} />
      <Box x={605} y={270} w={225} h={80} title="Data and cache" lines={['Redis, CDN']} />
      <Arrow x1={545} y1={204} x2={603} y2={204} />
      <Arrow x1={605} y1={226} x2={547} y2={226} />
      <text x={575} y={189}>
        DR
      </text>
    </Svg>
  )
}

function PlatformDiagram() {
  return (
    <Svg title="Internal developer platform and landing zones" viewBox="19 19 842 392">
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
    <Svg title="Real-time data platform architecture" viewBox="9 89 862 172">
      <Box x={10} y={90} w={150} h={110} title="Source systems" lines={['Applications', 'Databases']} />
      <Box x={200} y={90} w={160} h={110} title="Capture" lines={['Change capture', 'Streaming']} accent />
      <Box x={400} y={90} w={150} h={110} title="Process" lines={['Transform', 'Validate']} />
      <Box x={590} y={90} w={130} h={110} title="Warehouse" lines={['Redshift']} accent />
      <Box x={760} y={90} w={110} h={110} title="15+ teams" lines={['Analytics', 'Reporting']} />
      <Arrow x1={160} y1={145} x2={198} y2={145} />
      <Arrow x1={360} y1={145} x2={398} y2={145} />
      <Arrow x1={550} y1={145} x2={588} y2={145} />
      <Arrow x1={720} y1={145} x2={758} y2={145} />
      <text x={440} y={252} className="name">
        Around 4 hours → 5–10 minutes, TB-scale daily
      </text>
    </Svg>
  )
}

function RagDiagram() {
  return (
    <Svg title="Enterprise RAG assistant architecture" viewBox="10 10 860 340">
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
    <Svg title="Internal PaaS for microservices" viewBox="9 20 872 280">
      <Box x={10} y={110} w={140} h={100} title="Product teams" lines={['Many tenants']} />
      <Group x={190} y={20} w={510} h={280} label="Internal PaaS" />
      <Box x={212} y={70} w={136} h={90} title="Request" lines={['Self-service']} accent />
      <Box x={377} y={70} w={136} h={90} title="Approval" lines={['Stakeholders']} />
      <Box x={542} y={70} w={136} h={90} title="Set-up" lines={['Automated']} accent />
      <Box x={212} y={190} w={466} h={85} title="Multi-tenant CI/CD" lines={['Build, test, release · blue-green, canary']} accent />
      <Box x={740} y={110} w={140} h={100} title="Kubernetes" lines={['Shared, on AWS']} />
      <Arrow x1={150} y1={150} x2={210} y2={118} />
      <Arrow x1={150} y1={175} x2={210} y2={225} />
      <Arrow x1={348} y1={115} x2={375} y2={115} />
      <Arrow x1={513} y1={115} x2={540} y2={115} />
      <Arrow x1={678} y1={118} x2={738} y2={150} />
      <Arrow x1={678} y1={225} x2={738} y2={175} />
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
    <figure className="diagram">
      <div>
        <Component />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
