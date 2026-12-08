import { useEffect, useState } from "react";
import { PATHS } from "./logos.js";

const CHANNELS = {
  whatsapp: { name: "WhatsApp", sub: "Cart recovery, order updates, broadcasts", tile: "#E8FAEF", fill: "#25D366" },
  instagram: { name: "Instagram", sub: "Comment-to-DM, DM replies", tile: "#FDECF3", fill: "url(#ig)" },
  messenger: { name: "Messenger", sub: "Facebook Page messages", tile: "#EDF0FF", fill: "url(#ms)" },
};

function Logo({ id }) {
  const c = CHANNELS[id];
  return (
    <span className="tile" style={{ background: c.tile }} aria-hidden>
      <svg viewBox="0 0 24 24">
        <defs>
          <linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FEDA75" /><stop offset=".25" stopColor="#FA7E1E" />
            <stop offset=".5" stopColor="#D62976" /><stop offset=".75" stopColor="#962FBF" />
            <stop offset="1" stopColor="#4F5BD5" />
          </linearGradient>
          <linearGradient id="ms" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#0099FF" /><stop offset=".6" stopColor="#A033FF" />
            <stop offset=".9" stopColor="#FF5280" /><stop offset="1" stopColor="#FF7061" />
          </linearGradient>
        </defs>
        <path d={PATHS[id]} fill={c.fill} />
      </svg>
    </span>
  );
}

function Step({ index, state, title, desc, onClick }) {
  return (
    <button className={`step ${state}`} onClick={onClick} aria-expanded={state === "current"}>
      <span className="ind">{state === "done" ? "✓" : index}</span>
      <span>
        <div className="t">{title}</div>
        <div className="d">{desc}</div>
      </span>
    </button>
  );
}

export default function App() {
  const [connected, setConnected] = useState(null); // channel id once connected
  const [trained, setTrained] = useState(false);
  const [automation, setAutomation] = useState(false);
  const [selected, setSelected] = useState("whatsapp");
  const [open, setOpen] = useState(2); // which step is expanded
  const [toast, setToast] = useState("");

  const doneCount = 1 + !!connected + trained + automation;
  const live = !!connected;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  // Keep exactly one current step: the one the user opened, else the first open one.
  const firstOpen = !connected ? 2 : !trained ? 3 : !automation ? 4 : null;
  const current = [2, 3, 4].includes(open) && !isDone(open) ? open : firstOpen;
  function isDone(n) { return n === 1 || (n === 2 && connected) || (n === 3 && trained) || (n === 4 && automation); }
  const stateOf = (n) => (isDone(n) ? "done" : n === current ? "current" : "upcoming");

  const connect = () => {
    setConnected(selected);
    setOpen(3);
    setToast(`${CHANNELS[selected].name} connected (simulated). Your 14-day trial has started.`);
  };
  const reset = () => { setConnected(null); setTrained(false); setAutomation(false); setSelected("whatsapp"); setOpen(2); };

  const others = Object.keys(CHANNELS).filter((k) => k !== "whatsapp");

  return (
    <>
      <header className="topbar">
        <div className="logo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round"><path d="M6 8V7a6 6 0 0 1 12 0v1" /><rect x="3" y="8" width="18" height="13" rx="3" /><path d="M9 14c1.5 1.5 4.5 1.5 6 0" /></svg>
          Spur
        </div>
        <div className="search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          Search pages, actions and settings …<kbd>⌘K</kbd>
        </div>
        <div className="spacer" />
        {live
          ? <span className="badge badge-success">Trial · 14 days left</span>
          : <span className="badge badge-neutral">Trial not started</span>}
        <span className="small muted ws">Workspace 13985</span>
      </header>

      <main className="page">
        <section className="hero">
          <h1>{doneCount === 4 ? "You're live on Spur" : live ? "You're receiving messages. Two steps to go." : "Let's get your store live on Spur"}</h1>
          <p className="muted">
            {live
              ? "Customers can message you now. Finish setup so the AI agent can reply and carts get recovered automatically."
              : "Nothing is sending messages yet, and that's expected. Three steps and customers can reach you on WhatsApp, with the AI agent replying for you."}
          </p>
        </section>

        <div className="main">
          <section className="card" aria-label="Setup checklist">
            <div className="cl-head">
              <div>
                <h2>Get live</h2>
                <p className="small muted">{doneCount} of 4 done{doneCount < 4 ? ` · about ${(4 - doneCount) * 4} minutes left` : ""}</p>
              </div>
              <div className="progress" aria-hidden>
                {[1, 2, 3, 4].map((n) => <span key={n} className={isDone(n) ? "done" : n === current ? "now" : ""} />)}
              </div>
            </div>

            <Step index={1} state="done" title="Account created" desc="Workspace 13985 is ready." />

            <Step index={2} state={stateOf(2)} onClick={() => !connected && setOpen(2)}
              title={connected ? `${CHANNELS[connected].name} connected` : "Connect where customers message you"}
              desc={connected ? "Your 14-day trial started. Add more channels any time from Settings." : "Your free 14-day trial starts the moment one channel is connected. No card needed. Add the others any time."} />
            {current === 2 && (
              <div className="step-body">
                <span className="badge badge-brand" style={{ justifySelf: "start" }}>Recommended · ₹100 free WhatsApp credits</span>
                <div className="channels" role="radiogroup" aria-label="Choose a channel">
                  {["whatsapp", ...others].map((id) => (
                    <button key={id} role="radio" aria-checked={selected === id}
                      className={`ch ${id === "whatsapp" ? "featured" : ""} ${selected === id ? "selected" : ""}`}
                      onClick={() => (selected === id ? connect() : setSelected(id))}>
                      <Logo id={id} />
                      <span className="meta">
                        <span className="name">{CHANNELS[id].name}</span>
                        <span className="sub">{CHANNELS[id].sub}</span>
                      </span>
                      {selected === id
                        ? <span className="btn btn-primary">Connect {CHANNELS[id].name}</span>
                        : <span className="btn btn-secondary">Select</span>}
                    </button>
                  ))}
                </div>
                <div className="help">
                  <span className="muted">No Meta Business account yet?</span>
                  <button className="link" onClick={() => setToast("Opens a 3-minute guide to creating a Meta Business account.")}>We'll walk you through it →</button>
                </div>
              </div>
            )}

            <Step index={3} state={stateOf(3)} onClick={() => !trained && setOpen(3)}
              title={trained ? "AI agent trained" : "Teach your AI agent about your store"}
              desc={trained ? "It learned from your website. You can add FAQs any time." : "Add your website, Instagram or an FAQ. Takes 2 minutes. You skipped this earlier."} />
            {current === 3 && (
              <div className="step-body">
                <div className="ch" style={{ cursor: "default" }}>
                  <span className="meta">
                    <span className="name">Your website</span>
                    <span className="sub">We read your product pages, policies and FAQs.</span>
                  </span>
                  <button className="btn btn-primary" onClick={() => { setTrained(true); setOpen(4); setToast("AI agent trained on yourbrand.com (simulated)."); }}>Train on website</button>
                </div>
                <div className="help"><span className="muted">No website?</span><button className="link" onClick={() => setToast("Upload a PDF, paste text or add Q&A pairs instead.")}>Train it another way →</button></div>
              </div>
            )}

            <Step index={4} state={stateOf(4)} onClick={() => !automation && setOpen(4)}
              title={automation ? "Cart recovery is on" : "Turn on your first automation"}
              desc={automation ? "Abandoned carts get a WhatsApp nudge after 30 minutes." : "Abandoned cart recovery or COD confirmation. Pre-built, one toggle."} />
            {current === 4 && (
              <div className="step-body">
                <div className="channels">
                  {[["Abandoned cart recovery", "Most stores see their first recovered cart within a day."], ["COD confirmation", "Cuts fake orders by confirming on WhatsApp."]].map(([t, d]) => (
                    <div key={t} className="ch" style={{ cursor: "default" }}>
                      <span className="meta"><span className="name">{t}</span><span className="sub">{d}</span></span>
                      <button className="btn btn-secondary" disabled={!connected}
                        title={!connected ? "Connect a channel first" : ""}
                        onClick={() => { setAutomation(true); setToast(`${t} is on (simulated).`); }}>Turn on</button>
                    </div>
                  ))}
                </div>
                {!connected && <p className="small muted">Automations send through a channel, so connect one first.</p>}
              </div>
            )}
          </section>

          <aside className="side">
            <section className="card plan">
              <span className="badge badge-neutral" style={{ justifySelf: "start" }}>Your plan</span>
              <h3>{live ? "Free trial · 14 days left" : "Free trial, not started yet"}</h3>
              <dl>
                <dt>Starts</dt><dd>{live ? "Today" : "When you connect your first channel"}</dd>
                <dt>Length</dt><dd>14 days, everything included</dd>
                <dt>Card</dt><dd>Not needed to start</dd>
                <dt>After</dt><dd>Pick a plan, or Spur pauses sending. Your data stays.</dd>
              </dl>
              <button className="btn btn-ghost" onClick={() => setToast("Opens plan comparison.")}>Compare plans</button>
            </section>
            <section className="card plan" style={{ gap: 10 }}>
              <h3>Prefer a hand?</h3>
              <p className="small muted">Our team sets up WhatsApp with you on a 15-minute call.</p>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-secondary" onClick={() => setToast("Opens the booking calendar.")}>Book a call</button>
                <button className="btn btn-ghost" onClick={() => setToast("Opens a sandbox store with sample chats.")}>Try the demo</button>
              </div>
            </section>
          </aside>
        </div>

        <section>
          <div className="pv-head">
            <h2>{live ? "Your store" : "What you'll see here once you're live"}</h2>
            {!live && <span className="badge badge-neutral">Preview</span>}
          </div>
          <div className={`pv ${live ? "live" : ""}`}>
            {[["Recovered revenue", "₹0", "Carts won back over WhatsApp, in ₹."], ["Conversations", "0", "Every chat across WhatsApp, Instagram and Messenger."], ["Needs a reply", "0", "Chats the AI agent handed to your team."]].map(([t, v, d]) => (
              <div className="card" key={t}>
                <span className="muted" style={{ fontWeight: 500 }}>{t}</span>
                <span className={`metric ${live ? "" : "muted"}`}>{live ? v : "—"}</span>
                <span className="small muted">{live ? "Counting from today." : d}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="demo" role="note">
        Prototype · connections are simulated
        <button onClick={reset}>Reset</button>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
