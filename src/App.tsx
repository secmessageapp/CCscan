import { useState } from "react";
import AppDemo from "./components/AppDemo";
import { Check, Cross, Logo, TelegramLogo, WindowsLogo } from "./components/Icons";

const TG = "https://t.me/ccscanpro";
const EXE = "ccscan.exe";

const MENU = [
  { label: "Download", href: "#download" },
  { label: "Preview", href: "#preview" },
  { label: "Features", href: "#features" },
  { label: "Editions", href: "#editions" },
  { label: "Help", href: "#faq" },
];

const FEATURES = [
  { t: "Line rating", d: "A single 0–100 score built from stability, card coverage, latency and redundancy." },
  { t: "Cards & providers", d: "Full card list with CAID, provider, ident and hop – grouped and sortable." },
  { t: "Encryption systems", d: "See which systems your line carries and how they are distributed." },
  { t: "Stability probe", d: "Live keepalive response-time graph with automatic retries on transient drops." },
  { t: "Network & server", d: "Handshake time, uptime, latency class and server details at a glance." },
  { t: "History & changes", d: "Track every scan and instantly see what changed between two runs." },
  { t: "Smart advice", d: "Plain-language recommendations appear after each scan." },
  { t: "Export anywhere", d: "Save results as an image or export the full report with one click." },
];

const FREE = [
  "Full dashboard & line rating",
  "Cards, Providers & Systems tabs",
  "Stability probe with retries",
  "Quick paste line parser",
  "Export image & export report",
  "Free forever – no sign-up",
];

const PRO = [
  "Everything in CCscan Free",
  "Batch scanning of unlimited lines",
  "Scheduled 24/7 monitoring & alerts",
  "Cloud sync of history across PCs",
  "Branded PDF / HTML reports",
  "Advanced raw-protocol analyzer",
  "Side-by-side line comparison",
  "Priority support & early updates",
];

const COMPARE: [string, boolean | string, boolean | string][] = [
  ["Line rating & dashboard", true, true],
  ["Scan sessions", "Up to 3", "Unlimited"],
  ["Batch / multi-line scan", false, true],
  ["Scheduled monitoring & alerts", false, true],
  ["Cloud sync", false, true],
  ["Report export", "Image & basic", "PDF, HTML, branded"],
  ["Raw-protocol analyzer", "Viewer", "Advanced"],
  ["Line comparison", false, true],
  ["Support", "Community", "Priority via Telegram"],
];

const FAQ = [
  { q: "Is CCscan really free?", a: "Yes. ccscan.exe is free to download and use. CCscan PRO is an optional paid edition with professional-grade tools." },
  { q: "How do I buy CCscan PRO?", a: "Message @ccscanpro on Telegram. We will answer your questions and send you the license and installer directly." },
  { q: "Does it need installation?", a: "No. ccscan.exe is a single portable executable – download, double-click and scan. Press F5 to start a scan." },
  { q: "Windows shows a SmartScreen warning.", a: "For new or less-common downloads Windows may show a warning. Click “More info” → “Run anyway” if you downloaded the file from this page." },
  { q: "What should I use it for?", a: "CCscan is a diagnostic tool. Use it only on lines you own or are explicitly authorized to test." },
];

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="mx-auto text-[#2f9e44]" />;
  if (v === false) return <Cross className="mx-auto text-[#999]" />;
  return <span>{v}</span>;
}

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a href={EXE} download={EXE} className={`dl-btn ${className}`}>
      <WindowsLogo size={40} />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[12px] font-medium opacity-90">Free download for Windows</span>
        <span className="text-[22px] font-bold tracking-tight">Download ccscan.exe</span>
      </span>
    </a>
  );
}

export default function App() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen pb-[34px]">
      {/* window title bar + menu (sticky nav) */}
      <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_#c9c5be]">
        <div className="mx-auto flex h-[34px] max-w-[1280px] items-center justify-between pl-3 text-[12px]">
          <div className="flex items-center gap-2">
            <span className="grid h-[16px] w-[16px] place-items-center rounded-[3px] bg-navy text-[8px] font-bold text-white">CC</span>
            <span>CCscan &nbsp;- &nbsp;by CCengine</span>
          </div>
          <nav className="hidden items-center gap-1 sm:flex">
            {MENU.map((m) => (
              <a key={m.label} href={m.href} className="px-3 py-[6px] text-[13px] text-[#111] no-underline hover:bg-[#e5f1fb]">
                {m.label}
              </a>
            ))}
            <a href={TG} target="_blank" rel="noreferrer" className="ml-2 flex items-center gap-1.5 bg-navy px-3 py-[7px] text-[12px] font-semibold text-white no-underline hover:bg-[#1b2c4f]">
              <TelegramLogo size={14} /> Get PRO
            </a>
          </nav>
        </div>
      </header>

      {/* app header band */}
      <section className="border-b-2 border-[#2c8fe0] bg-navy">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4">
          <Logo size="md" />
          <span className="text-[12px] text-[#6fb3ff]">CCcam line inspector &amp; dashboard &nbsp;- &nbsp;v1.0 &nbsp;(2026-12-20)</span>
          <span className="ml-auto bg-[#2a3a5c] px-5 py-[7px] text-[12px] font-bold tracking-wide text-[#c9d4ee]">ONLINE</span>
        </div>
      </section>

      {/* hero */}
      <section id="download" className="relative overflow-hidden border-b border-[#cfcac2]">
        <div className="absolute inset-0 -z-0 opacity-[0.5]" style={{ backgroundImage: "linear-gradient(#d9d5ce 1px, transparent 1px), linear-gradient(90deg, #d9d5ce 1px, transparent 1px)", backgroundSize: "34px 34px", maskImage: "linear-gradient(180deg, #000, transparent 90%)", WebkitMaskImage: "linear-gradient(180deg, #000, transparent 90%)" }} />
        <div className="relative mx-auto max-w-[1280px] px-5 pb-14 pt-14 text-center md:pt-20">
          <p className="fade-up label-caps mx-auto inline-block border border-[#a9a59e] bg-white px-3 py-1 text-[12px] font-semibold tracking-widest text-[#0b3c70]">
            Windows 10 / 11 &nbsp;·&nbsp; Portable &nbsp;·&nbsp; 64-bit
          </p>
          <h1 className="fade-up mx-auto mt-6 max-w-[900px] text-[40px] font-extrabold leading-[1.05] tracking-tight text-navy md:text-[68px]" style={{ animationDelay: "0.08s" }}>
            Know your line.<br />
            <span className="text-accent">Inspect it in seconds.</span>
          </h1>
          <p className="fade-up mx-auto mt-6 max-w-[680px] text-[17px] leading-relaxed text-[#3a3a3a]" style={{ animationDelay: "0.16s" }}>
            CCscan is a fast, native Windows line inspector &amp; dashboard. Paste your line, press <kbd className="border border-[#a9a59e] bg-white px-1.5 text-[13px]">F5</kbd> and get a full rating,
            card list, stability graph and smart recommendations.
          </p>

          <div className="fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: "0.24s" }}>
            <DownloadButton />
            <a href={TG} target="_blank" rel="noreferrer" className="w-btn !gap-3 !px-6 !py-[22px] !text-[15px] font-semibold">
              <TelegramLogo size={20} /> Get CCscan PRO
            </a>
          </div>
          <p className="fade-up mt-4 text-[12px] text-[#555]" style={{ animationDelay: "0.3s" }}>
            ccscan.exe &nbsp;·&nbsp; Version 1.0 (2026-12-20) &nbsp;·&nbsp; Free &nbsp;·&nbsp; No installation required
          </p>
        </div>
      </section>

      {/* preview */}
      <section id="preview" className="mx-auto max-w-[1280px] scroll-mt-14 px-4 py-16 md:px-5">
        <div className="mb-8 text-center">
          <h2 className="text-[30px] font-extrabold tracking-tight text-navy md:text-[38px]">This is the real thing.</h2>
          <p className="mt-2 text-[#444]">Try the interactive preview – click <b>Start scan</b> to see the dashboard come alive.</p>
        </div>
        <AppDemo />
      </section>

      {/* features */}
      <section id="features" className="scroll-mt-14 border-y border-[#cfcac2] bg-[#e4e1db]">
        <div className="mx-auto max-w-[1280px] px-5 py-16">
          <h2 className="text-[30px] font-extrabold tracking-tight text-navy md:text-[38px]">Everything on one dashboard</h2>
          <p className="mt-2 max-w-[620px] text-[#444]">Twelve tabs, one window. Every metric you need to judge a line – no clutter, no guesswork.</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <div key={f.t} className="tile group min-h-[150px] p-4 transition hover:-translate-y-0.5 hover:bg-white">
                <div className="label-caps text-[#0b3c70]">{String(i + 1).padStart(2, "0")}</div>
                <div className="mt-1 text-[18px] font-bold text-[#2d261f]">{f.t}</div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#444]">{f.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-3 md:grid-cols-3">
            {[
              ["1", "Paste", "Drop your line into Quick Paste and hit Parse line – host, port, user and password fill in automatically."],
              ["2", "Scan", "Press Start scan (F5). CCscan listens, probes stability and auto-retries on connection drops."],
              ["3", "Export", "Review the dashboard, then export a clean image or report to share."],
            ].map(([n, t, d]) => (
              <div key={n} className="tile-flat flex gap-4 p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center bg-navy text-[18px] font-bold text-white">{n}</div>
                <div>
                  <div className="text-[17px] font-bold">{t}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#444]">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* editions */}
      <section id="editions" className="scroll-mt-14 mx-auto max-w-[1280px] px-5 py-20">
        <div className="text-center">
          <h2 className="text-[30px] font-extrabold tracking-tight text-navy md:text-[44px]">Choose your edition</h2>
          <p className="mx-auto mt-2 max-w-[640px] text-[#444]">Start free with a powerful scanner – or step up to a studio-grade toolkit built for professionals.</p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          {/* FREE */}
          <div className="flex flex-col border border-[#a9a59e] bg-[#f4f2ee] p-7 shadow-[inset_2px_2px_0_#fff]">
            <div className="flex items-center justify-between">
              <span className="label-caps font-bold tracking-widest text-[#0b3c70]">CCscan</span>
              <span className="bg-[#2fb34a] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">FREE</span>
            </div>
            <h3 className="mt-3 text-[34px] font-extrabold tracking-tight text-navy">ccscan.exe</h3>
            <p className="mt-1 text-[#444]">The standard edition. Regular, fast and surprisingly powerful.</p>
            <div className="mt-5 text-[40px] font-extrabold leading-none text-navy">$0 <span className="text-[14px] font-medium text-[#555]">forever</span></div>
            <ul className="mt-6 flex-1 space-y-3">
              {FREE.map((f) => (
                <li key={f} className="flex items-start gap-3"><Check className="mt-[3px] shrink-0 text-[#2f9e44]" />{f}</li>
              ))}
            </ul>
            <DownloadButton className="mt-8 w-full !justify-center" />
          </div>

          {/* PRO */}
          <div className="pro-glow relative flex flex-col overflow-hidden border border-[#2c8fe0]/60 p-7 text-white shadow-[0_30px_70px_-25px_rgba(11,19,36,0.8)]">
            <div className="absolute right-0 top-0 h-1 w-full bg-gradient-to-r from-[#0078d7] via-[#7b61ff] to-[#ff4d2e]" />
            <div className="flex items-center justify-between">
              <span className="font-bold uppercase tracking-widest text-[#6fb3ff] text-[12px]">CCscan</span>
              <span className="bg-gradient-to-r from-[#ff4d2e] to-[#ff8a3d] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">PROFESSIONAL</span>
            </div>
            <h3 className="mt-3 text-[34px] font-extrabold tracking-tight">ccscan<span className="text-[#ff6a3d]">PRO</span></h3>
            <p className="mt-1 text-[#b9c6e4]">Adobe-grade power and polish for teams and professionals who scan every day.</p>
            <div className="mt-5 text-[30px] font-extrabold leading-none">Licensed <span className="text-[14px] font-medium text-[#8fa3cc]">via Telegram</span></div>
            <ul className="mt-6 flex-1 space-y-3">
              {PRO.map((f) => (
                <li key={f} className="flex items-start gap-3"><Check className="mt-[3px] shrink-0 text-[#6fe39a]" />{f}</li>
              ))}
            </ul>
            <a
              href={TG}
              target="_blank"
              rel="noreferrer"
              className="mt-8 flex items-center justify-center gap-3 border border-[#ff8a3d] bg-gradient-to-b from-[#ff6a3d] to-[#e0421c] px-6 py-4 text-[18px] font-bold text-white no-underline shadow-[0_12px_30px_-8px_rgba(255,90,50,0.6)] transition hover:brightness-110"
            >
              <TelegramLogo size={24} /> Buy PRO on Telegram – @ccscanpro
            </a>
            <p className="mt-3 text-center text-[12px] text-[#8fa3cc]">Purchase by contacting @ccscanpro directly. Instant answers, personal onboarding.</p>
          </div>
        </div>

        {/* compare */}
        <div className="tile-flat mt-10 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[14px]">
            <thead>
              <tr className="bg-[#ece9e4]">
                <th className="border-b border-[#a9a59e] px-4 py-3 font-bold">Compare editions</th>
                <th className="border-b border-[#a9a59e] px-4 py-3 text-center font-bold">Free</th>
                <th className="border-b border-[#a9a59e] bg-navy px-4 py-3 text-center font-bold text-white">PRO</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([l, a, b]) => (
                <tr key={l} className="odd:bg-white even:bg-[#f7f5f2]">
                  <td className="px-4 py-2.5">{l}</td>
                  <td className="px-4 py-2.5 text-center"><Cell v={a} /></td>
                  <td className="px-4 py-2.5 text-center font-semibold text-navy"><Cell v={b} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* requirements + faq */}
      <section id="faq" className="scroll-mt-14 border-t border-[#cfcac2] bg-[#e4e1db]">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-[28px] font-extrabold tracking-tight text-navy">System requirements</h2>
            <dl className="tile-flat mt-5 divide-y divide-[#e0ddd7] text-[14px]">
              {[
                ["OS", "Windows 10 / 11 (64-bit)"],
                ["Install", "None – portable .exe"],
                ["Memory", "256 MB RAM"],
                ["Disk", "Under 50 MB"],
                ["Network", "Internet connection"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
                  <dt className="label-caps">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-[28px] font-extrabold tracking-tight text-navy">Frequently asked questions</h2>
            <div className="mt-5 space-y-2">
              {FAQ.map((f, i) => (
                <div key={f.q} className="tile-flat">
                  <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-4 py-3 text-left text-[15px] font-semibold">
                    {f.q}
                    <span className="text-[18px] text-[#555]">{open === i ? "−" : "+"}</span>
                  </button>
                  {open === i && <p className="px-4 pb-4 text-[14px] leading-relaxed text-[#444]">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* final CTA */}
      <section className="bg-navy text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-5 py-16 text-center">
          <Logo size="lg" />
          <p className="max-w-[520px] text-[#b9c6e4]">Download the free edition now, or message us on Telegram to unlock CCscan PRO.</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <DownloadButton />
            <a href={TG} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 border border-[#3c5686] px-7 py-4 text-[16px] font-semibold text-white no-underline transition hover:bg-[#16233f]">
              <TelegramLogo size={22} /> @ccscanpro
            </a>
          </div>
        </div>
        <div className="border-t border-[#1f2d4d] px-5 py-6 text-center text-[12px] leading-relaxed text-[#8fa3cc]">
          © 2026 CCengine. CCscan is a diagnostic utility – use only on lines you own or are authorized to test. Windows is a trademark of Microsoft Corporation; Telegram is a trademark of Telegram FZ-LLC.
        </div>
      </section>

      {/* status bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex gap-1 border-t border-[#d0ccc5] bg-win p-1 text-[12px]">
        <div className="tile-flat min-w-0 flex-1 truncate px-2 py-[3px]">Ready. Download ccscan.exe and press Start scan (F5).</div>
        <div className="tile-flat hidden px-2 py-[3px] text-[#1a4fa0] sm:block">CCscan 1.0 (2026-12-20) &nbsp;-&nbsp; powered by CCengine v1.0</div>
      </div>
    </div>
  );
}
