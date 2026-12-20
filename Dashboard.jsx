import React, { useState, useEffect, useMemo } from "react";
import { Phone, Clock, PhoneMissed, TrendingUp, Search, ChevronDown, ChevronUp, RefreshCw, Martini } from "lucide-react";

import { getDemoCalls } from "./demoCalls.js";

const COL = {
  date: "Date",
  time: "Time",
  caller: "Caller Number",
  duration: "Duration",
  summary: "Summary",
  transcript: "Transcript",
  recording: "Recording URL",
};

function parseDuration(d) {
  if (!d) return 0;
  if (!isNaN(d)) return Number(d);
  const parts = String(d).split(":").map(Number);
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return 0;
}

function formatDuration(secs) {
  const s = Math.round(secs);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

export default function Dashboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [lastFetched, setLastFetched] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(getDemoCalls());
      setExpanded(null);
      setLastFetched(new Date());
    } catch (e) {
      setError("Could not load the demonstration call log. " + (e.message || ""));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter((r) =>
      Object.values(r).some((v) => String(v || "").toLowerCase().includes(q))
    );
  }, [rows, search]);

  const kpis = useMemo(() => {
    const total = rows.length;
    const durations = rows.map((r) => parseDuration(r[COL.duration]));
    const avgSecs = durations.length ? durations.reduce((a, b) => a + b, 0) / durations.length : 0;
    const missed = rows.filter((r) => {
      const s = (r[COL.summary] || "").toLowerCase();
      return s.includes("no answer") || s.includes("missed") || parseDuration(r[COL.duration]) < 5;
    }).length;
    const today = new Date().toLocaleDateString("en-CA");
    const todayCount = rows.filter((r) => (r[COL.date] || "").includes(today)).length;
    return { total, avgSecs, missed, todayCount };
  }, [rows]);

  return (
    <div style={{ minHeight: "100vh", background: "#12100D", color: "#EFE9DD", fontFamily: "'IBM Plex Sans', -apple-system, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&display=swap');
        * { box-sizing: border-box; }
        .mono { font-family: 'IBM Plex Mono', monospace; }
        .display { font-family: 'Fraunces', serif; }
        table { border-collapse: collapse; width: 100%; }
        th, td { text-align: left; padding: 11px 14px; border-bottom: 1px solid #2A241C; white-space: nowrap; }
        th { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.08em; color: #9C9182; font-weight: 500; position: sticky; top: 0; background: #1B1712; }
        tr:hover td { background: #201B14; }
        ::-webkit-scrollbar { height: 8px; width: 8px; }
        ::-webkit-scrollbar-thumb { background: #33291C; border-radius: 4px; }
        @media (max-width: 640px) {
          .kpi-grid { grid-template-columns: repeat(2, 1fr) !important; }
          th, td { padding: 8px 8px; font-size: 12px; }
          .hero-title { font-size: 32px !important; }
        }
        .row-toggle { cursor: pointer; }
        .refresh-btn { transition: transform 0.4s ease; }
        .refresh-btn.spin { animation: spin 0.8s linear; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .pour-line { position: relative; overflow: hidden; }
        .pour-line::after {
          content: ''; position: absolute; left: 0; bottom: 0; height: 2px; width: 100%;
          background: linear-gradient(90deg, transparent, var(--pour-color, #C77B3E), transparent);
          opacity: 0.7;
        }
        .kpi-card { position: relative; transition: transform 0.2s ease, border-color 0.2s ease; }
        .kpi-card:hover { transform: translateY(-2px); border-color: var(--pour-color, #C77B3E); }
      `}</style>

      {/* Hero */}
      <div style={{
        background: "radial-gradient(ellipse 900px 400px at 15% -10%, rgba(199,123,62,0.18), transparent), linear-gradient(180deg, #171310 0%, #12100D 100%)",
        borderBottom: "1px solid #2A241C",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px 30px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <div style={{ width: 26, height: 26, borderRadius: 6, background: "#C77B3E", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Martini size={14} color="#12100D" strokeWidth={2.5} />
            </div>
            <span className="mono" style={{ fontSize: 11, color: "#C77B3E", letterSpacing: "0.16em", fontWeight: 500 }}>
              HOSPITALITY · DEMO DATA
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
            <div>
              <h1 className="display hero-title" style={{ fontSize: 42, margin: 0, fontWeight: 700, color: "#F7F2E7", letterSpacing: "-0.01em", lineHeight: 1.05 }}>
                Front of House
              </h1>
              <p style={{ margin: "8px 0 0", color: "#9C9182", fontSize: 14, maxWidth: 420 }}>
                Fictional call logs, reservation inquiries and receptionist activity. No live customer data.
              </p>
            </div>
            <button
              onClick={load}
              className="mono"
              style={{
                display: "flex", alignItems: "center", gap: 8, background: "#1E1913", border: "1px solid #33291C",
                color: "#D8CFBE", padding: "10px 16px", borderRadius: 8, fontSize: 12, cursor: "pointer",
              }}
            >
              <RefreshCw size={13} className={`refresh-btn ${loading ? "spin" : ""}`} />
              {loading ? "Refreshing" : "Refresh"}
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 20px 60px" }}>
        {/* KPI Cards */}
        <div className="kpi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
          <KpiCard icon={<Phone size={16} />} label="Total calls" value={kpis.total} accent="#C77B3E" />
          <KpiCard icon={<TrendingUp size={16} />} label="Calls today" value={kpis.todayCount} accent="#D9A441" />
          <KpiCard icon={<Clock size={16} />} label="Avg. duration" value={formatDuration(kpis.avgSecs)} accent="#7B9E8F" />
          <KpiCard icon={<PhoneMissed size={16} />} label="Missed / short" value={kpis.missed} accent="#B85C4A" />
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: 14 }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: 11, color: "#7A7365" }} />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setExpanded(null); }}
            aria-label="Search call logs"
            placeholder="Search caller, summary, transcript..."
            className="mono"
            style={{
              width: "100%", background: "#1B1712", border: "1px solid #2A241C", borderRadius: 8,
              padding: "10px 12px 10px 34px", color: "#EFE9DD", fontSize: 13, outline: "none",
            }}
          />
        </div>

        {/* Table */}
        <div className="pour-line" style={{ "--pour-color": "#C77B3E", background: "#1B1712", border: "1px solid #2A241C", borderRadius: 10, overflow: "hidden" }}>
          <div style={{ overflowX: "auto", maxHeight: 560 }}>
            {error ? (
              <div style={{ padding: 40, textAlign: "center", color: "#B85C4A" }}>
                Couldn't load the call log. {error}
              </div>
            ) : loading && rows.length === 0 ? (
              <div style={{ padding: 40, textAlign: "center", color: "#7A7365" }}>Loading calls…</div>
            ) : filtered.length === 0 ? (
              <div style={{ padding: 40, textAlign: "center", color: "#7A7365" }}>
                {rows.length === 0 ? "No demonstration calls available." : "No calls match your search."}
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Caller</th>
                    <th>Duration</th>
                    <th>Summary</th>
                    <th>Recording</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r, i) => {
                    const isOpen = expanded === i;
                    return (
                      <React.Fragment key={i}>
                        <tr className="row-toggle" onClick={() => setExpanded(isOpen ? null : i)}>
                          <td style={{ color: "#7A7365" }}>
                            <button type="button" aria-label={isOpen ? "Hide transcript" : "Show transcript"} aria-expanded={isOpen} onClick={(e) => { e.stopPropagation(); setExpanded(isOpen ? null : i); }} style={{background:"none", border:0, color:"inherit", cursor:"pointer", padding:4}}>{isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</button>
                          </td>
                          <td className="mono" style={{ color: "#D8CFBE" }}>{r[COL.date] || "—"}</td>
                          <td className="mono" style={{ color: "#D8CFBE" }}>{r[COL.time] || "—"}</td>
                          <td className="mono" style={{ color: "#D8CFBE" }}>{r[COL.caller] || "—"}</td>
                          <td className="mono" style={{ color: "#D8CFBE" }}>{r[COL.duration] || "—"}</td>
                          <td style={{ maxWidth: 320, overflow: "hidden", textOverflow: "ellipsis", color: "#E8E2D4" }}>
                            {r[COL.summary] || <span style={{ color: "#5C5647" }}>—</span>}
                          </td>
                          <td>
                            <span style={{ color: "#9C9182" }}>Not included</span>
                          </td>
                        </tr>
                        {isOpen && (
                          <tr>
                            <td colSpan={7} style={{ background: "#0F0C08", whiteSpace: "normal" }}>
                              <div style={{ padding: "16px 14px", fontSize: 13.5, lineHeight: 1.7, color: "#F1EBDD", whiteSpace: "pre-line" }}>
                                <div className="mono" style={{ fontSize: 10, color: "#E0A85C", marginBottom: 8, letterSpacing: "0.1em", fontWeight: 500 }}>
                                  TRANSCRIPT
                                </div>
                                {r[COL.transcript] || <span style={{ color: "#7A7365" }}>No transcript available for this call.</span>}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="mono" style={{ fontSize: 10.5, color: "#5C5647", marginTop: 14, textAlign: "right" }}>
          {lastFetched ? `Last updated ${lastFetched.toLocaleTimeString()}` : ""}
        </div>
      </div>
    </div>
  );
}

function KpiCard({ icon, label, value, accent }) {
  return (
    <div
      className="kpi-card"
      style={{
        "--pour-color": accent,
        background: "#1B1712",
        border: "1px solid #2A241C",
        borderRadius: 10,
        padding: "16px 16px 14px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12, color: accent }}>
        {icon}
        <span className="mono" style={{ fontSize: 10.5, color: "#9C9182", letterSpacing: "0.07em", textTransform: "uppercase" }}>
          {label}
        </span>
      </div>
      <div className="display" style={{ fontSize: 28, fontWeight: 700, color: "#F7F2E7", lineHeight: 1 }}>{value}</div>
      <div style={{ marginTop: 12, height: 3, background: "#2A241C", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", width: "100%", background: accent, opacity: 0.5, borderRadius: 2 }} />
      </div>
    </div>
  );
}
