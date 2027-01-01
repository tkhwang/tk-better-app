import Panel, { Dot, Lines, Row, Tag } from "./mock-window";

const links = [
  { kind: "paper", title: "Attention Is All You Need", from: "arxiv.org" },
  { kind: "video", title: "Let's build GPT: from scratch", from: "youtube.com" },
  { kind: "repo", title: "tkhwang/bezelet", from: "github.com" },
] as const;

export const KnowledgeNoteMock = () => (
  <Panel title="Todoist Inbox → Obsidian" status={<><Dot tone="run" /> every 5 min</>}>
    <div className="grid gap-3 sm:grid-cols-[1fr_1.25fr]">
      <div className="grid content-start gap-1.5">
        {links.map((link) => (
          <div key={link.kind} className="rounded-lg border border-line bg-card px-2.5 py-2">
            <div className="flex items-center gap-2">
              <Tag tone={link.kind === "paper" ? "accent" : link.kind === "video" ? "wait" : "run"}>{link.kind}</Tag>
              <span className="truncate text-[10.5px]">{link.from}</span>
            </div>
            <div className="mt-1 truncate text-ink">{link.title}</div>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-line bg-card p-3">
        <Lines className="text-[10.5px]">
          ---{"\n"}
          type: source{"\n"}
          author: <span className="text-ink">&quot;Ashish Vaswani; …&quot;</span>{"\n"}
          url: <span className="text-ink">&quot;https://arxiv.org/…&quot;</span>{"\n"}
          kind: <span className="text-accent">&quot;paper&quot;</span>{"\n"}
          ---{"\n"}
          <span className="font-semibold text-ink"># Attention Is All You Need</span>{"\n"}
          {"\n"}
          ## Summary{"\n"}
          ## Highlights{"\n"}
          ## My take
        </Lines>
      </div>
    </div>
  </Panel>
);

const stops = [
  { name: "Obsidian", detail: "note with title and authors", state: "created", tone: "run" },
  { name: "Papers folder", detail: "Dropbox · iCloud · Google Drive", state: "saved", tone: "run" },
  { name: "Calibre", detail: "title, authors, tag paper", state: "waits while open", tone: "wait" },
  { name: "Notability", detail: "macOS only", state: "opened once", tone: "done" },
] as const;

export const KnowledgePapersMock = () => (
  <Panel title="Attention Is All You Need.pdf" status={<><Dot tone="accent" /> paper</>}>
    <div className="grid gap-1.5">
      {stops.map((stop) => (
        <div key={stop.name} className="flex items-center gap-3 rounded-lg border border-line bg-card px-3 py-2">
          <div className="min-w-0">
            <div className="font-semibold text-ink">{stop.name}</div>
            <div className="truncate text-[10.5px]">{stop.detail}</div>
          </div>
          <span className="ml-auto flex shrink-0 items-center gap-2"><Dot tone={stop.tone} /> {stop.state}</span>
        </div>
      ))}
    </div>
  </Panel>
);

export const KnowledgeOnceMock = () => (
  <Panel title="next import" status={<><Dot tone="done" /> your notes untouched</>}>
    <Row label="new link"><Dot tone="run" /> one note</Row>
    <Row label="note moved or renamed"><Dot tone="idle" /> skipped</Row>
    <Row label="note deleted"><Dot tone="idle" /> not created again</Row>
    <Row label="link already in the vault"><Dot tone="idle" /> skipped</Row>
    <Row label="page unreachable"><Dot tone="wait" /> tried again next time</Row>
    <div className="mt-2 rounded-lg border border-line bg-card p-3">
      <div className="text-ink">## Todoist memo</div>
      <div className="mt-1">read section 3 before Friday</div>
    </div>
  </Panel>
);

export const KnowledgePrivacyMock = () => (
  <Panel title="Todoist" status={<><Dot tone="done" /> read only</>}>
    <Row label="read Inbox tasks"><Dot tone="run" /> yes</Row>
    <Row label="complete a task"><Dot tone="idle" hollow /> never</Row>
    <Row label="edit a task"><Dot tone="idle" hollow /> never</Row>
    <Row label="delete a task"><Dot tone="idle" hollow /> never</Row>
    <div className="mt-2 border-t border-line pt-1.5">
      <Row label="API token">Obsidian secret storage</Row>
      <Row label="sent to">Todoist only</Row>
    </div>
  </Panel>
);
