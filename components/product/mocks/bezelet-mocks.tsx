import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Panel, { Dot } from "./mock-window";

/* The app's own colors, as in its README artwork. */
const NAVY = "#13244a";
const TAPE = "#fade8c";

const files = [
  { name: "Trip photo.heic", when: "Just now", color: "#7db48a" },
  { name: "Meeting notes.pdf", when: "3 min ago", color: "#d9705f" },
  { name: "Presentation.key", when: "1 hr ago", color: "#5d8fd6" },
  { name: "Receipt.pdf", when: "Yesterday", color: "#d9705f" },
] as const;

const FileIcon = ({ color }: { color: string }) => (
  <span className="h-3.5 w-[11px] shrink-0 rounded-[2px]" style={{ background: color }} />
);

const Tape = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "flex items-center justify-center rounded-l-[5px] px-[3px] py-2 text-[9.5px] font-semibold text-[#4f4730] [writing-mode:vertical-rl]",
      className,
    )}
    style={{ background: TAPE }}
  >
    Downloads
  </span>
);

const Screen = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("relative overflow-hidden rounded-lg", className)} style={{ background: NAVY }}>
    {children}
  </div>
);

const Folder = ({ selected = 0, query, className }: { selected?: number; query?: string; className?: string }) => (
  <div className={cn("rounded-lg bg-[#fbf8f2] p-2.5 text-[#1c1c1e]", className)}>
    <div className="flex gap-2.5 text-[10.5px]">
      <span className="font-semibold">Downloads</span>
      <span className="text-[#85827c]">Documents</span>
      <span className="text-[#85827c]">Design</span>
    </div>
    <div className={cn("mt-1.5 text-[10.5px]", query ? "text-[#1c1c1e]" : "text-[#85827c]")}>{query ?? "Search"}</div>
    <div className="mt-1.5 grid gap-0.5">
      {files
        .filter((file) => !query || file.name.toLowerCase().includes(query))
        .map((file, index) => (
          <div
            key={file.name}
            className={cn("flex items-center gap-2 rounded-md px-1.5 py-1 text-[10.5px]", index === selected && "bg-[#f3e3b8]")}
          >
            <FileIcon color={file.color} />
            <span className="truncate">{file.name}</span>
            <span className="ml-auto shrink-0 text-[9.5px] text-[#77736b]">{file.when}</span>
          </div>
        ))}
    </div>
  </div>
);

export const BezeletTapeMock = () => (
  <Panel title="Bezelet" status={<><Dot tone="run" /> hover to open</>}>
    <div className="grid gap-3 sm:grid-cols-[1fr_1.7fr]">
      <div>
        <Screen className="h-[178px]">
          <Tape className="absolute top-1/2 right-0 -translate-y-1/2" />
        </Screen>
        <div className="mt-2 text-[10.5px]">pointer elsewhere · just a tape</div>
      </div>
      <div>
        <Screen className="flex h-[178px] items-center justify-end">
          <Folder className="mr-1 ml-3 min-w-0 flex-1" />
          <Tape className="shrink-0" />
        </Screen>
        <div className="mt-2 text-[10.5px]">pointer on the tape · the folder</div>
      </div>
    </div>
  </Panel>
);

const moves = [
  { action: "drag out", result: "into the app you are using" },
  { action: "drop in", result: "moves the file here" },
  { action: "⌥ + drop in", result: "copies it instead" },
] as const;

export const BezeletDragMock = () => (
  <Panel title="Downloads" status={<><Dot tone="done" /> nothing overwritten</>}>
    <div className="grid gap-1.5">
      {moves.map((move) => (
        <div key={move.action} className="flex items-center gap-3 rounded-lg border border-line bg-card px-3 py-2">
          <span className="font-semibold text-ink">{move.action}</span>
          <span className="ml-auto text-right">{move.result}</span>
        </div>
      ))}
    </div>
    <div className="mt-3 border-t border-line pt-2.5">
      <div className="text-[10px] uppercase tracking-[0.12em] text-faint2">same name</div>
      <div className="mt-1.5 grid gap-1 text-ink">
        <span className="flex items-center gap-2"><FileIcon color="#d9705f" /> Receipt.pdf</span>
        <span className="flex items-center gap-2"><FileIcon color="#d9705f" /> Receipt 2.pdf <span className="ml-auto text-run">added</span></span>
      </div>
    </div>
  </Panel>
);

export const BezeletSearchMock = () => (
  <Panel title="⌃ ⌥ B" status={<><Dot tone="accent" /> ready to search</>}>
    <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
      <Screen className="p-3">
        <Folder query="pdf" />
      </Screen>
      <div className="flex flex-col rounded-lg border border-line bg-card p-3">
        <div className="text-[10px] uppercase tracking-[0.12em] text-faint2">space · preview</div>
        <div className="mt-2 font-semibold text-ink">Meeting notes.pdf</div>
        <div className="mt-2.5 grid gap-1.5">
          <i className="h-1.5 w-full rounded-full bg-line2" />
          <i className="h-1.5 w-4/5 rounded-full bg-line2" />
          <i className="h-1.5 w-11/12 rounded-full bg-line2" />
          <i className="h-1.5 w-3/5 rounded-full bg-line2" />
        </div>
      </div>
    </div>
  </Panel>
);

const edges = [
  { name: "top", bar: "top-0 left-1/2 h-1.5 w-8 -translate-x-1/2 rounded-b-[3px]" },
  { name: "bottom", bar: "bottom-0 left-1/2 h-1.5 w-8 -translate-x-1/2 rounded-t-[3px]" },
  { name: "left", bar: "left-0 top-1/2 h-8 w-1.5 -translate-y-1/2 rounded-r-[3px]" },
  { name: "right", bar: "right-0 top-1/2 h-8 w-1.5 -translate-y-1/2 rounded-l-[3px]" },
] as const;

const folders = [
  { name: "Downloads", view: "list", sort: "date added" },
  { name: "Documents", view: "icons", sort: "name" },
  { name: "Design", view: "large icons", sort: "date modified" },
] as const;

export const BezeletPlaceMock = () => (
  <Panel title="position · folders" status={<><Dot tone="done" /> kept per folder</>}>
    <div className="grid grid-cols-4 gap-2">
      {edges.map((edge) => (
        <div key={edge.name}>
          <Screen className="h-14">
            <span className={cn("absolute", edge.bar)} style={{ background: TAPE }} />
          </Screen>
          <div className="mt-1 text-center text-[10.5px]">{edge.name}</div>
        </div>
      ))}
    </div>
    <div className="mt-3 border-t border-line pt-1.5">
      {folders.map((folder) => (
        <div key={folder.name} className="grid grid-cols-3 gap-2 py-1">
          <span className="text-ink">{folder.name}</span>
          <span>{folder.view}</span>
          <span className="text-right">{folder.sort}</span>
        </div>
      ))}
    </div>
  </Panel>
);
