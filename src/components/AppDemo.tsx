import { useEffect, useRef, useState } from "react";
import { Logo } from "./Icons";

const TABS = ["Dashboard", "Cards", "Providers", "Systems", "Connection", "Network & Server", "Changes", "History", "Monitor", "Cloud", "Raw protocol", "Log"];

type Status = "idle" | "scanning" | "done";

const RTT = [41, 38, 36, 44, 39, 37, 35, 40, 42, 36, 34, 38, 37, 39, 35, 36, 41, 38, 33, 37];
const HOPS = [
  { l: "Hop 0", v: 38 },
  { l: "Hop 1", v: 46 },
  { l: "Hop 2", v: 12 },
  { l: "Hop 3+", v: 4 },
];
const SYSTEMS = [
  { l: "Seca / Mediaguard", v: 34 },
  { l: "Viaccess", v: 26 },
  { l: "Irdeto", v: 18 },
  { l: "Nagravision", v: 14 },
  { l: "Conax", v: 8 },
];

function Gauge({ score, status }: { score: number; status: Status }) {
  const r = 82;
  const C = 2 * Math.PI * r;
  const arc = C * 0.75;
  const fill = (arc * score) / 100;
  const color = status === "idle" ? "#9e9a93" : score > 80 ? "#2f9e44" : score > 55 ? "#e0a100" : "#d9480f";
  return (
    <svg viewBox="0 0 200 200" className="w-full max-w-[230px]">
      <circle cx="100" cy="100" r={r} fill="none" stroke="#9e9a93" strokeOpacity={status === "idle" ? 1 : 0.35} strokeWidth="14" strokeDasharray={`${arc} ${C}`} transform="rotate(135 100 100)" />
      {status !== "idle" && (
        <circle cx="100" cy="100" r={r} fill="none" stroke={color} strokeWidth="14" strokeDasharray={`${fill} ${C}`} transform="rotate(135 100 100)" style={{ transition: "stroke 0.3s" }} />
      )}
      <text x="100" y="112" textAnchor="middle" fontSize={status === "idle" ? 40 : 46} fontWeight="800" fill="#5c5147">
        {status === "idle" ? "-" : Math.round(score)}
      </text>
    </svg>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="tile min-h-[112px] p-[10px]">
      <div className="label-caps">{label}</div>
      <div className="mt-[6px] text-[26px] font-extrabold leading-none text-[#4a4036]">{value}</div>
    </div>
  );
}

function Panel({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="font-bold text-[13px] mb-[2px]">{title}</div>
      <div className="tile-flat min-h-[72px] p-3 text-[12px]">{children}</div>
    </div>
  );
}

function Bars({ data, status }: { data: { l: string; v: number }[]; status: Status }) {
  if (status !== "done") return <span className="text-[#333]">{status === "scanning" ? "Reading cards…" : "No cards yet"}</span>;
  return (
    <div className="space-y-[5px]">
      {data.map((d) => (
        <div key={d.l} className="flex items-center gap-2">
          <span className="w-[110px] shrink-0 truncate">{d.l}</span>
          <div className="h-[8px] flex-1 bg-[#e7e4de]">
            <div className="h-full bg-[#4a7fb5]" style={{ width: `${d.v * 2}%`, transition: "width 0.8s" }} />
          </div>
          <span className="w-8 text-right tabular-nums">{d.v}%</span>
        </div>
      ))}
    </div>
  );
}

function RttChart({ status }: { status: Status }) {
  if (status === "idle")
    return <div className="grid h-full place-items-center text-[12px]">Response-time samples appear during the stability probe</div>;
  const n = status === "done" ? RTT.length : 8;
  const pts = RTT.slice(0, n);
  const W = 1000;
  const H = 150;
  const max = 50;
  const path = pts.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (RTT.length - 1)) * W},${H - (v / max) * H + 0}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full w-full">
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#e7e4de" />
      ))}
      <path d={path} fill="none" stroke="#0078d7" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      {pts.map((v, i) => (
        <circle key={i} cx={(i / (RTT.length - 1)) * W} cy={H - (v / max) * H} r="4" fill="#0078d7" />
      ))}
    </svg>
  );
}

function SimpleTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="tile-flat overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-[12px]">
        <thead>
          <tr className="bg-[#ece9e4]">
            {head.map((h) => (
              <th key={h} className="border-b border-[#a9a59e] px-3 py-1.5 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="odd:bg-white even:bg-[#f7f5f2]">
              {r.map((c, j) => (
                <td key={j} className="px-3 py-1.5 tabular-nums">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AppDemo() {
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [tab, setTab] = useState("Dashboard");
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef<number | null>(null);

  const stop = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
  };

  const start = () => {
    stop();
    setStatus("scanning");
    setProgress(0);
    setElapsed(0);
    let p = 0;
    timer.current = window.setInterval(() => {
      p += 2.5;
      setProgress(Math.min(p, 100));
      setElapsed(Math.round((p / 100) * 28));
      if (p >= 100) {
        stop();
        setStatus("done");
      }
    }, 90);
  };

  const reset = () => {
    stop();
    setStatus("idle");
    setProgress(0);
    setElapsed(0);
  };

  useEffect(() => stop, []);

  const done = status === "done";
  const score = status === "idle" ? 0 : (progress / 100) * 92;
  const v = (x: string) => (done ? x : "-");
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  const badge = status === "idle" ? "IDLE" : status === "scanning" ? "SCANNING" : "DONE";
  const badgeColor = status === "idle" ? "bg-[#2a3a5c] text-[#c9d4ee]" : status === "scanning" ? "bg-[#7a5a00] text-[#ffe08a]" : "bg-[#1b5e30] text-[#bff2cd]";

  return (
    <div className="mx-auto w-full max-w-[1180px] border border-[#7b7b7b] bg-win shadow-[0_40px_80px_-30px_rgba(11,19,36,0.55)]">
      {/* title bar */}
      <div className="flex h-[30px] items-center justify-between bg-white pl-2 text-[12px]">
        <div className="flex items-center gap-2">
          <span className="grid h-[16px] w-[16px] place-items-center rounded-[3px] bg-navy text-[8px] font-bold text-white">CC</span>
          <span>CCscan &nbsp;- &nbsp;by CCengine</span>
        </div>
        <div className="flex h-full text-[#111]">
          <span className="grid w-[46px] place-items-center">—</span>
          <span className="grid w-[46px] place-items-center">☐</span>
          <span className="grid w-[46px] place-items-center text-[15px]">✕</span>
        </div>
      </div>
      <div className="flex gap-4 bg-white px-2 pb-[3px] text-[12px]">
        {["File", "Scan", "Tools", "Help"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      {/* header */}
      <div className="flex items-center gap-4 border-b-2 border-[#2c8fe0] bg-navy px-5 py-[14px]">
        <Logo size="sm" />
        <span className="text-[11px] text-[#6fb3ff] sm:text-[12px]">CCcam line inspector &amp; dashboard &nbsp;- &nbsp;v1.0 &nbsp;(2026-12-20)</span>
        <span className={`ml-auto px-5 py-[7px] text-[12px] font-bold tracking-wide ${badgeColor}`}>{badge}</span>
      </div>

      <div className="px-4 pb-4 pt-4">
        {/* toolbar */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-[12px]">
          <div className="flex min-w-[260px] flex-1 items-center gap-3">
            <span className="label-caps">Quick paste</span>
            <input className="w-input flex-1" readOnly placeholder="C: host port user pass" />
            <button className="w-btn" onClick={() => {}} type="button">Parse line</button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {[
              ["Sessions", "3"],
              ["Listen s", "10"],
              ["Stability s", "15"],
              ["Gap s", "5"],
              ["Retries", "2"],
            ].map(([l, val]) => (
              <label key={l} className="flex items-center gap-2">
                <span className="label-caps">{l}</span>
                <input className="w-input w-[56px]" defaultValue={val} readOnly />
              </label>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3 text-[12px]">
          {["Host", "Port", "User", "Password"].map((l) => (
            <label key={l} className="flex items-center gap-2">
              <span className="label-caps">{l}</span>
              <input className={`w-input ${l === "Host" ? "w-[160px]" : l === "Port" ? "w-[60px]" : "w-[110px]"}`} readOnly />
            </label>
          ))}
          <label className="flex items-center gap-2"><input type="checkbox" readOnly /> Show</label>
          <div className="ml-auto flex flex-wrap gap-2">
            <button type="button" className="w-btn primary min-w-[112px]" onClick={start} disabled={status === "scanning"}>
              <span className="text-[10px]">▶</span> Start scan
            </button>
            <button type="button" className="w-btn min-w-[112px]" onClick={reset}>
              <span className="text-[10px]">■</span> Stop
            </button>
            <button type="button" className="w-btn min-w-[112px]">Export image…</button>
            <button type="button" className="w-btn min-w-[100px]">Export…</button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-4">
          <div className="h-[18px] flex-1 border border-[#8d8981] bg-white">
            <div className={`h-full ${status === "scanning" ? "progress-bar" : "bg-[#2fb34a]"}`} style={{ width: `${progress}%`, transition: "width 0.1s linear" }} />
          </div>
          <label className="flex items-center gap-2 text-[12px]"><input type="checkbox" readOnly /> Auto-export</label>
          <span className="text-[12px] tabular-nums text-[#333]">{mm}:{ss}</span>
        </div>

        {/* tabs */}
        <div className="mt-4 flex flex-wrap items-end border-b border-[#a9a59e]">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`-mb-px border border-[#a9a59e] px-3 text-[12px] ${
                tab === t ? "border-b-win bg-win py-[7px] font-medium" : "my-[2px] border-b-[#a9a59e] bg-[#e3e0da] py-[4px] hover:bg-[#f0eeea]"
              }`}
              style={tab === t ? { borderBottomColor: "#ece9e4" } : undefined}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="pt-3">
          {tab === "Dashboard" && (
            <div className="space-y-3">
              <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,3.1fr)]">
                <div>
                  <div className="mb-[2px] font-bold text-[13px]">Line rating</div>
                  <div className="tile-flat flex h-[calc(100%-22px)] min-h-[260px] flex-col items-center justify-center gap-3 p-4">
                    <Gauge score={score} status={status} />
                    <div className="text-[13px] font-bold text-[#333]">
                      {status === "idle" ? "No scan yet" : status === "scanning" ? "Scanning…" : "Excellent line"}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
                  <Stat label="Cards" value={v("312")} />
                  <Stat label="Encryption systems" value={v("5")} />
                  <Stat label="Unique idents" value={v("48")} />
                  <Stat label="Average hop" value={v("1.8")} />
                  <Stat label="Single-source" value={v("6%")} />
                  <Stat label="Success rate" value={v("99.2%")} />
                  <Stat label="Handshake" value={v("142 ms")} />
                  <Stat label="Keepalive RTT" value={v("38 ms")} />
                  <Stat label="Uptime" value={v("99.9%")} />
                  <Stat label="Network" value={v("Low-latency")} />
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <Panel title="Score breakdown">
                  {done ? (
                    <ul className="space-y-1">
                      <li className="flex justify-between"><span>Stability</span><b>96</b></li>
                      <li className="flex justify-between"><span>Card coverage</span><b>91</b></li>
                      <li className="flex justify-between"><span>Latency</span><b>93</b></li>
                      <li className="flex justify-between"><span>Redundancy</span><b>86</b></li>
                    </ul>
                  ) : (
                    <span className="pl-1">{status === "scanning" ? "Calculating…" : "Run a scan to see the breakdown"}</span>
                  )}
                </Panel>
                <Panel title="Hop distribution"><Bars data={HOPS} status={status} /></Panel>
                <Panel title="Encryption systems"><Bars data={SYSTEMS} status={status} /></Panel>
                <Panel title="Recommendations">
                  {done ? (
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Line is stable – no action needed.</li>
                      <li>Consider a second source for 6% of cards.</li>
                    </ul>
                  ) : (
                    <span className="pl-1">Advice appears after a scan.</span>
                  )}
                </Panel>
              </div>

              <div>
                <div className="mb-[2px] font-bold text-[13px]">Keepalive response time (ms)</div>
                <div className="tile-flat h-[170px] p-3"><RttChart status={status} /></div>
              </div>
            </div>
          )}

          {tab === "Cards" && (
            done ? (
              <SimpleTable
                head={["#", "CAID", "Provider", "Ident", "Hop", "System"]}
                rows={[
                  ["1", "0500", "0023D3", "A4F1", "0", "Viaccess"],
                  ["2", "1801", "007301", "B2C0", "1", "Nagravision"],
                  ["3", "0100", "0064", "9E22", "1", "Seca"],
                  ["4", "0604", "000000", "1D08", "2", "Irdeto"],
                  ["5", "0B00", "000000", "7C54", "0", "Conax"],
                ]}
              />
            ) : (
              <EmptyTab text="Run a scan to list cards." />
            )
          )}

          {tab === "Providers" && (
            done ? (
              <SimpleTable
                head={["Provider", "Cards", "Avg hop", "Share"]}
                rows={[
                  ["Provider A", "96", "1.2", "31%"],
                  ["Provider B", "74", "1.6", "24%"],
                  ["Provider C", "58", "1.9", "19%"],
                  ["Provider D", "52", "2.1", "17%"],
                  ["Other", "32", "2.4", "9%"],
                ]}
              />
            ) : (
              <EmptyTab text="Run a scan to list providers." />
            )
          )}

          {!["Dashboard", "Cards", "Providers"].includes(tab) && (
            <EmptyTab text={`The “${tab}” view is available in the full CCscan app. Download it to explore every tab.`} />
          )}
        </div>
      </div>

      {/* status bar */}
      <div className="flex flex-wrap gap-1 border-t border-[#d0ccc5] p-1 text-[12px]">
        <div className="tile-flat min-w-0 flex-1 px-2 py-[3px]">
          {status === "idle" && "Ready. Enter your line and press Start scan (F5). RETRIES auto-recovers from transient connection drops."}
          {status === "scanning" && "Scanning… probing keepalive and reading card list."}
          {status === "done" && "Scan complete. Demo data shown – download CCscan to inspect your own line."}
        </div>
        <div className="tile-flat px-2 py-[3px] text-[#1a4fa0]">CCscan 1.0 (2026-12-20) &nbsp;-&nbsp; powered by CCengine v1.0</div>
      </div>
    </div>
  );
}

function EmptyTab({ text }: { text: string }) {
  return <div className="tile-flat grid min-h-[200px] place-items-center p-6 text-center text-[13px] text-[#333]">{text}</div>;
}
