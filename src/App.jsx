import { useState, useEffect, useRef, useCallback } from "react"

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #060810;
    --bg2: #0b0f1a;
    --bg3: #111827;
    --surface: #141c2e;
    --surface2: #1a2540;
    --border: rgba(99,160,255,0.12);
    --border2: rgba(99,160,255,0.22);
    --blue: #4f8eff;
    --blue2: #63a0ff;
    --cyan: #00e5ff;
    --green: #00e676;
    --yellow: #ffea00;
    --red: #ff4444;
    --orange: #ff9100;
    --text: #e8edf5;
    --text2: #8899bb;
    --text3: #4a5a7a;
    --mono: 'Space Mono', monospace;
    --sans: 'Syne', sans-serif;
    --body: 'DM Sans', sans-serif;
    --radius: 12px;
    --radius2: 8px;
  }

  html, body { background: var(--bg); color: var(--text); font-family: var(--body); min-height: 100vh; overflow-x: hidden; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--surface2); border-radius: 2px; }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* NAV */
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 32px; height: 60px;
    background: rgba(6,8,16,0.9); backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    position: sticky; top: 0; z-index: 100;
  }
  .nav-brand { display: flex; align-items: center; gap: 10px; }
  .nav-logo {
    width: 32px; height: 32px; border-radius: 8px;
    background: linear-gradient(135deg, #4f8eff, #00e5ff);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--mono); font-size: 14px; font-weight: 700; color: #000;
  }
  .nav-title { font-family: var(--sans); font-size: 18px; font-weight: 800; color: var(--text); letter-spacing: -0.5px; }
  .nav-title span { color: var(--cyan); }
  .nav-tabs { display: flex; gap: 4px; }
  .nav-tab {
    padding: 6px 16px; border-radius: 6px; border: none; cursor: pointer;
    font-family: var(--sans); font-size: 12px; font-weight: 600; letter-spacing: 0.5px;
    background: transparent; color: var(--text2); transition: all 0.2s;
  }
  .nav-tab:hover { color: var(--text); background: var(--surface); }
  .nav-tab.active { background: var(--surface2); color: var(--blue2); border: 1px solid var(--border2); }
  .nav-badge {
    padding: 4px 10px; border-radius: 20px; font-family: var(--mono); font-size: 10px;
    background: rgba(0,229,255,0.1); color: var(--cyan); border: 1px solid rgba(0,229,255,0.25);
    display: flex; align-items: center; gap: 6px;
  }
  .live-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); animation: pulse 1.5s infinite; }

  /* HERO */
  .hero {
    padding: 48px 32px 32px;
    background: radial-gradient(ellipse 80% 50% at 50% 0%, rgba(79,142,255,0.08) 0%, transparent 60%);
    border-bottom: 1px solid var(--border);
  }
  .hero-label {
    font-family: var(--mono); font-size: 10px; font-weight: 700; letter-spacing: 3px;
    text-transform: uppercase; color: var(--cyan); margin-bottom: 12px;
    display: flex; align-items: center; gap: 8px;
  }
  .hero-label::before { content: ''; width: 24px; height: 1px; background: var(--cyan); }
  .hero-title {
    font-family: var(--sans); font-size: clamp(32px, 4vw, 52px);
    font-weight: 800; line-height: 1.05; letter-spacing: -1.5px;
    color: var(--text); margin-bottom: 8px;
  }
  .hero-title em { font-style: normal; color: var(--blue2); }
  .hero-sub { font-size: 15px; color: var(--text2); font-weight: 300; max-width: 560px; line-height: 1.6; margin-bottom: 28px; }

  /* SEARCH */
  .search-wrap { display: flex; gap: 10px; max-width: 720px; margin-bottom: 24px; }
  .search-box {
    flex: 1; display: flex; align-items: center; gap: 12px;
    background: var(--surface); border: 1px solid var(--border2);
    border-radius: var(--radius); padding: 0 16px; transition: border-color 0.2s;
  }
  .search-box:focus-within { border-color: var(--blue2); }
  .search-box input {
    flex: 1; background: none; border: none; outline: none; padding: 14px 0;
    font-family: var(--body); font-size: 14px; color: var(--text);
  }
  .search-box input::placeholder { color: var(--text3); }
  .search-icon { color: var(--text3); font-size: 16px; }
  .search-btn {
    padding: 0 24px; height: 50px; border-radius: var(--radius); border: none; cursor: pointer;
    background: linear-gradient(135deg, #4f8eff, #00cfff);
    font-family: var(--sans); font-size: 13px; font-weight: 700; color: #000;
    transition: opacity 0.2s; white-space: nowrap;
  }
  .search-btn:hover { opacity: 0.9; }
  .search-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  /* SAMPLE PILLS */
  .samples { display: flex; flex-wrap: wrap; gap: 8px; }
  .sample-pill {
    padding: 6px 14px; border-radius: 20px; border: 1px solid var(--border2);
    background: var(--surface); color: var(--text2); font-size: 12px; cursor: pointer;
    font-family: var(--mono); transition: all 0.2s;
  }
  .sample-pill:hover { border-color: var(--blue); color: var(--blue2); background: rgba(79,142,255,0.1); }

  /* MAIN LAYOUT */
  .main { display: grid; grid-template-columns: 1fr 340px; gap: 0; flex: 1; }
  .feed { padding: 24px 32px; border-right: 1px solid var(--border); }
  .sidebar { padding: 24px; background: var(--bg2); }

  /* SECTION HEADERS */
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .section-title { font-family: var(--sans); font-size: 13px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: var(--text2); display: flex; align-items: center; gap: 8px; }
  .section-title::before { content: ''; width: 3px; height: 14px; background: var(--blue); border-radius: 2px; }
  .section-count { font-family: var(--mono); font-size: 10px; color: var(--text3); background: var(--surface); padding: 3px 8px; border-radius: 4px; }

  /* FILTER BAR */
  .filter-bar { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
  .filter-btn {
    padding: 5px 12px; border-radius: 6px; border: 1px solid var(--border);
    background: transparent; color: var(--text2); font-size: 11px; font-family: var(--sans);
    font-weight: 600; cursor: pointer; transition: all 0.2s;
  }
  .filter-btn:hover { border-color: var(--border2); color: var(--text); }
  .filter-btn.active { background: var(--surface2); border-color: var(--blue); color: var(--blue2); }

  /* NEWS CARD */
  .news-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 18px; margin-bottom: 12px;
    cursor: pointer; transition: all 0.25s; position: relative; overflow: hidden;
  }
  .news-card::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
    background: var(--card-accent, var(--blue)); border-radius: 3px 0 0 3px;
  }
  .news-card:hover { border-color: var(--border2); transform: translateY(-1px); background: var(--surface2); }
  .news-card.selected { border-color: var(--blue); background: rgba(79,142,255,0.06); }
  .news-card.processing { animation: cardPulse 1.5s infinite; }

  .card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
  .card-source { font-family: var(--mono); font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: var(--text3); }
  .card-badges { display: flex; gap: 6px; flex-shrink: 0; flex-wrap: wrap; justify-content: flex-end; }
  .badge {
    padding: 3px 8px; border-radius: 4px; font-family: var(--mono); font-size: 9px; font-weight: 700;
    letter-spacing: 0.5px; border: 1px solid transparent;
  }
  .badge.real { background: rgba(0,230,118,0.12); color: var(--green); border-color: rgba(0,230,118,0.25); }
  .badge.fake { background: rgba(255,68,68,0.12); color: var(--red); border-color: rgba(255,68,68,0.25); }
  .badge.uncertain { background: rgba(255,145,0,0.12); color: var(--orange); border-color: rgba(255,145,0,0.25); }
  .badge.processing { background: rgba(99,160,255,0.12); color: var(--blue2); border-color: rgba(99,160,255,0.25); }
  .badge.sector { background: rgba(79,142,255,0.08); color: var(--text2); border-color: var(--border); }

  .card-headline {
    font-family: var(--sans); font-size: 15px; font-weight: 600; line-height: 1.4;
    color: var(--text); margin-bottom: 8px;
  }
  .card-meta { display: flex; align-items: center; gap: 12px; }
  .card-time { font-family: var(--mono); font-size: 10px; color: var(--text3); }
  .card-impact { font-size: 11px; font-weight: 500; display: flex; align-items: center; gap: 4px; }
  .card-impact.up { color: var(--green); }
  .card-impact.down { color: var(--red); }
  .card-impact.neutral { color: var(--text3); }

  /* TRUST METER */
  .trust-meter { margin-top: 10px; }
  .trust-meter-bar { height: 3px; background: var(--bg3); border-radius: 2px; overflow: hidden; }
  .trust-meter-fill { height: 100%; border-radius: 2px; transition: width 1s ease; }
  .trust-meter-label { display: flex; justify-content: space-between; margin-top: 4px; }
  .trust-score-text { font-family: var(--mono); font-size: 10px; }

  /* ANALYSIS PANEL */
  .analysis-panel {
    background: var(--surface); border: 1px solid var(--border2);
    border-radius: var(--radius); padding: 20px; margin-bottom: 12px;
    animation: fadeIn 0.3s ease;
  }
  .analysis-header { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
  .analysis-icon {
    width: 36px; height: 36px; border-radius: 8px;
    background: linear-gradient(135deg, rgba(79,142,255,0.2), rgba(0,229,255,0.1));
    border: 1px solid rgba(79,142,255,0.3);
    display: flex; align-items: center; justify-content: center; font-size: 16px;
  }
  .analysis-title { font-family: var(--sans); font-size: 14px; font-weight: 700; color: var(--text); }
  .analysis-sub { font-size: 11px; color: var(--text3); font-family: var(--mono); }

  .analysis-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px; }
  .analysis-stat {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: var(--radius2); padding: 12px;
  }
  .analysis-stat-label { font-size: 10px; color: var(--text3); font-family: var(--mono); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 6px; }
  .analysis-stat-value { font-family: var(--sans); font-size: 22px; font-weight: 800; line-height: 1; }
  .analysis-stat-sub { font-size: 10px; color: var(--text3); margin-top: 3px; }

  /* BIG TRUST SCORE */
  .trust-circle-wrap { display: flex; justify-content: center; margin: 16px 0; }
  .trust-circle {
    width: 100px; height: 100px; border-radius: 50%; position: relative;
    display: flex; align-items: center; justify-content: center; flex-direction: column;
  }
  .trust-circle-inner { text-align: center; }
  .trust-circle-score { font-family: var(--mono); font-size: 28px; font-weight: 700; line-height: 1; }
  .trust-circle-label { font-size: 9px; text-transform: uppercase; letter-spacing: 1px; color: var(--text3); margin-top: 2px; }

  /* ACTION CARD */
  .action-card {
    border-radius: var(--radius2); padding: 14px; margin-bottom: 8px;
    display: flex; align-items: flex-start; gap: 12px;
  }
  .action-card.buy { background: rgba(0,230,118,0.08); border: 1px solid rgba(0,230,118,0.2); }
  .action-card.sell { background: rgba(255,68,68,0.08); border: 1px solid rgba(255,68,68,0.2); }
  .action-card.hold { background: rgba(255,145,0,0.08); border: 1px solid rgba(255,145,0,0.2); }
  .action-card.wait { background: rgba(99,160,255,0.08); border: 1px solid rgba(99,160,255,0.2); }
  .action-icon { font-size: 20px; flex-shrink: 0; margin-top: 1px; }
  .action-label { font-family: var(--sans); font-size: 13px; font-weight: 700; margin-bottom: 3px; }
  .action-label.buy { color: var(--green); }
  .action-label.sell { color: var(--red); }
  .action-label.hold { color: var(--orange); }
  .action-label.wait { color: var(--blue2); }
  .action-desc { font-size: 12px; color: var(--text2); line-height: 1.5; }

  /* SIGNAL TAGS */
  .signal-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
  .signal-tag {
    padding: 4px 10px; border-radius: 4px; font-family: var(--mono); font-size: 9px;
    font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase;
  }
  .signal-tag.positive { background: rgba(0,230,118,0.1); color: var(--green); }
  .signal-tag.negative { background: rgba(255,68,68,0.1); color: var(--red); }
  .signal-tag.neutral { background: var(--bg3); color: var(--text3); }
  .signal-tag.warning { background: rgba(255,145,0,0.1); color: var(--orange); }

  /* SIDEBAR WIDGETS */
  .widget { margin-bottom: 20px; }
  .widget-title { font-family: var(--sans); font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: var(--text3); margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
  .widget-title::before { content: ''; width: 3px; height: 11px; background: var(--cyan); border-radius: 2px; }

  /* MARKET TICKER */
  .ticker-item { display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border); }
  .ticker-item:last-child { border-bottom: none; }
  .ticker-sym { font-family: var(--mono); font-size: 12px; font-weight: 700; color: var(--text); }
  .ticker-name { font-size: 10px; color: var(--text3); margin-top: 1px; }
  .ticker-right { text-align: right; }
  .ticker-price { font-family: var(--mono); font-size: 12px; color: var(--text); }
  .ticker-change { font-family: var(--mono); font-size: 10px; font-weight: 700; }
  .ticker-change.up { color: var(--green); }
  .ticker-change.down { color: var(--red); }

  /* ALERT ITEMS */
  .alert-item {
    padding: 10px 12px; border-radius: var(--radius2); margin-bottom: 6px;
    display: flex; gap: 10px; align-items: flex-start;
    background: var(--bg3); border: 1px solid var(--border);
  }
  .alert-item.high { border-color: rgba(255,68,68,0.3); background: rgba(255,68,68,0.06); }
  .alert-item.medium { border-color: rgba(255,145,0,0.3); background: rgba(255,145,0,0.06); }
  .alert-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
  .alert-dot.high { background: var(--red); }
  .alert-dot.medium { background: var(--orange); }
  .alert-dot.low { background: var(--blue2); }
  .alert-text { font-size: 11px; color: var(--text2); line-height: 1.5; }
  .alert-time { font-family: var(--mono); font-size: 9px; color: var(--text3); margin-top: 3px; }

  /* RISK METER */
  .risk-bar-wrap { margin-bottom: 8px; }
  .risk-bar-label { display: flex; justify-content: space-between; margin-bottom: 4px; }
  .risk-bar-name { font-size: 11px; color: var(--text2); }
  .risk-bar-val { font-family: var(--mono); font-size: 10px; }
  .risk-bar-bg { height: 4px; background: var(--bg3); border-radius: 2px; overflow: hidden; }
  .risk-bar-fill { height: 100%; border-radius: 2px; transition: width 1.2s ease; }

  /* ENTERPRISE TAB */
  .ent-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
  .ent-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 16px;
  }
  .ent-card-icon { font-size: 24px; margin-bottom: 8px; }
  .ent-card-title { font-family: var(--sans); font-size: 13px; font-weight: 700; color: var(--text); margin-bottom: 4px; }
  .ent-card-val { font-family: var(--mono); font-size: 22px; font-weight: 700; line-height: 1; }
  .ent-card-sub { font-size: 10px; color: var(--text3); margin-top: 4px; }

  /* VOICE PANEL */
  .voice-panel {
    background: linear-gradient(135deg, var(--surface), rgba(79,142,255,0.05));
    border: 1px solid var(--border2); border-radius: var(--radius); padding: 20px;
    text-align: center; margin-bottom: 20px;
  }
  .voice-btn {
    width: 64px; height: 64px; border-radius: 50%; border: 2px solid var(--blue2);
    background: rgba(79,142,255,0.1); cursor: pointer; display: flex; align-items: center;
    justify-content: center; font-size: 24px; margin: 0 auto 12px; transition: all 0.2s;
  }
  .voice-btn:hover { background: rgba(79,142,255,0.2); transform: scale(1.05); }
  .voice-btn.listening { background: rgba(0,229,255,0.15); border-color: var(--cyan); animation: pulse 1s infinite; }
  .voice-title { font-family: var(--sans); font-size: 14px; font-weight: 700; margin-bottom: 4px; }
  .voice-sub { font-size: 12px; color: var(--text3); margin-bottom: 12px; }
  .lang-grid { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
  .lang-tag {
    padding: 4px 10px; border-radius: 20px; font-size: 10px; cursor: pointer;
    border: 1px solid var(--border); color: var(--text2); background: var(--bg2);
    transition: all 0.2s; font-family: var(--mono);
  }
  .lang-tag:hover, .lang-tag.active { background: rgba(79,142,255,0.15); border-color: var(--blue); color: var(--blue2); }

  /* LOADING */
  .loading-bar {
    height: 2px; background: var(--bg3); border-radius: 2px; overflow: hidden; margin-bottom: 12px;
  }
  .loading-fill { height: 100%; background: linear-gradient(90deg, var(--blue), var(--cyan)); animation: loading 2s ease infinite; }

  .skeleton { background: var(--surface); border-radius: var(--radius2); animation: shimmer 1.5s infinite; }

  /* TOAST */
  .toast {
    position: fixed; bottom: 24px; right: 24px; z-index: 999;
    background: var(--surface2); border: 1px solid var(--border2);
    border-radius: var(--radius); padding: 12px 16px;
    font-size: 13px; color: var(--text); max-width: 300px;
    animation: slideUp 0.3s ease;
    display: flex; align-items: center; gap: 10px;
  }

  /* EMPTY STATE */
  .empty-state { text-align: center; padding: 60px 20px; }
  .empty-icon { font-size: 48px; margin-bottom: 16px; opacity: 0.4; }
  .empty-title { font-family: var(--sans); font-size: 18px; font-weight: 700; color: var(--text2); margin-bottom: 8px; }
  .empty-sub { font-size: 13px; color: var(--text3); line-height: 1.6; }

  /* ANIMATIONS */
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
  @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes loading { 0%{transform:translateX(-100%)} 100%{transform:translateX(300%)} }
  @keyframes shimmer { 0%,100%{opacity:0.6} 50%{opacity:1} }
  @keyframes cardPulse { 0%,100%{border-color:var(--border)} 50%{border-color:var(--blue)} }
  @keyframes spin { to{transform:rotate(360deg)} }

  .spinner { width:16px;height:16px;border:2px solid var(--border2);border-top-color:var(--blue2);border-radius:50%;animation:spin 0.7s linear infinite;display:inline-block; }

  /* RESPONSIVE */
  @media (max-width: 900px) { .main { grid-template-columns: 1fr; } .sidebar { display: none; } }
  @media (max-width: 600px) { .nav-tabs { display: none; } .analysis-grid { grid-template-columns: 1fr; } }

  /* PROGRESS RING */
  .progress-ring { transform: rotate(-90deg); }
  .progress-ring-circle { transition: stroke-dashoffset 1s ease; }

  /* DIVIDER */
  .divider { height: 1px; background: var(--border); margin: 16px 0; }

  /* MARKET IMPACT BAR */
  .impact-visual {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: var(--radius2); padding: 12px; margin-bottom: 10px;
  }
  .impact-label { font-size: 10px; color: var(--text3); font-family: var(--mono); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
  .impact-row { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
  .impact-name { font-size: 11px; color: var(--text2); width: 60px; flex-shrink: 0; }
  .impact-track { flex: 1; height: 6px; background: var(--bg3); border-radius: 3px; overflow: hidden; }
  .impact-fill { height: 100%; border-radius: 3px; transition: width 1s ease; }
  .impact-pct { font-family: var(--mono); font-size: 10px; width: 36px; text-align: right; flex-shrink: 0; }

  /* scroll padding */
  .feed-scroll { max-height: calc(100vh - 260px); overflow-y: auto; padding-right: 4px; }
  .sidebar-scroll { max-height: calc(100vh - 80px); overflow-y: auto; }
`

// ── Sample news data ──────────────────────────────────────────
const SAMPLE_NEWS = [
  {
    id: 1, source: "Economic Times", time: "2 min ago",
    sector: "Banking", headline: "RBI to impose emergency restrictions on Yes Bank withdrawals amid liquidity crisis",
    trustScore: 82, verdict: "real", impactDir: "down", impactPct: 7.2,
    marketImpact: { stocks: 72, crypto: 18, banking: 88 },
    action: "sell", actionMsg: "Verified by multiple credible sources. Consider reducing exposure to private banking sector stocks.",
    signals: ["VERIFIED SOURCE","MULTIPLE CONFIRMATIONS","HIGH IMPACT","SELL SIGNAL"],
    signalTypes: ["positive","negative","warning","negative"],
    sentiment: -0.72, confidence: 88
  },
  {
    id: 2, source: "WhatsApp Forward", time: "15 min ago",
    sector: "Crypto", headline: "BREAKING: Tata Group to invest ₹50,000 Cr in Bitcoin — official announcement soon",
    trustScore: 12, verdict: "fake", impactDir: "up", impactPct: 0,
    marketImpact: { stocks: 5, crypto: 22, banking: 3 },
    action: "wait", actionMsg: "No official statement found. Tata Group has not filed any regulatory disclosures. High probability of market manipulation attempt.",
    signals: ["UNVERIFIED","NO OFFICIAL FILING","MANIPULATION RISK","MISINFORMATION"],
    signalTypes: ["negative","negative","warning","negative"],
    sentiment: 0.91, confidence: 94
  },
  {
    id: 3, source: "Bloomberg India", time: "28 min ago",
    sector: "IT", headline: "Infosys raises FY25 revenue guidance to 4.5–5% after strong Q3 deal wins",
    trustScore: 95, verdict: "real", impactDir: "up", impactPct: 3.1,
    marketImpact: { stocks: 85, crypto: 5, banking: 12 },
    action: "buy", actionMsg: "Strong fundamentals confirmed. Q3 deal wins exceed analyst estimates by 18%. IT sector momentum positive.",
    signals: ["VERIFIED","GUIDANCE UPGRADE","SECTOR POSITIVE","BUY SIGNAL"],
    signalTypes: ["positive","positive","positive","positive"],
    sentiment: 0.88, confidence: 96
  },
  {
    id: 4, source: "Twitter/X Viral", time: "45 min ago",
    sector: "Pharma", headline: "Sun Pharma CEO arrested — major FDA investigation launched in US",
    trustScore: 31, verdict: "uncertain", impactDir: "down", impactPct: 2.8,
    marketImpact: { stocks: 55, crypto: 8, banking: 15 },
    action: "hold", actionMsg: "Partially verified. FDA investigation exists but arrest claim unconfirmed by official sources. Monitor before acting.",
    signals: ["PARTIAL VERIFICATION","MONITOR","FDA WATCH","VOLATILE"],
    signalTypes: ["warning","neutral","warning","warning"],
    sentiment: -0.45, confidence: 61
  },
  {
    id: 5, source: "Mint", time: "1 hr ago",
    sector: "Auto", headline: "Tata Motors EV sales hit record 20,000 units in November, market share crosses 60%",
    trustScore: 91, verdict: "real", impactDir: "up", impactPct: 4.5,
    marketImpact: { stocks: 78, crypto: 3, banking: 8 },
    action: "buy", actionMsg: "Official sales data confirmed. EV dominance strengthening. Long-term bullish signal for Tata Motors.",
    signals: ["VERIFIED DATA","RECORD SALES","EV DOMINANCE","BUY SIGNAL"],
    signalTypes: ["positive","positive","positive","positive"],
    sentiment: 0.94, confidence: 92
  }
]

const MARKET_DATA = [
  { sym: "NIFTY", name: "Nifty 50", price: "21,853", change: "+0.42%", dir: "up" },
  { sym: "SENSEX", name: "BSE Sensex", price: "72,240", change: "-0.18%", dir: "down" },
  { sym: "BTC", name: "Bitcoin", price: "₹35.2L", change: "+1.82%", dir: "up" },
  { sym: "GOLD", name: "Gold MCX", price: "₹62,450", change: "+0.31%", dir: "up" },
  { sym: "USD", name: "USD/INR", price: "83.12", change: "-0.05%", dir: "down" },
]

const ALERTS = [
  { level: "high", text: "HDFC Bank options showing unusual activity — possible insider information.", time: "3 min ago" },
  { level: "high", text: "Adani Group stock circuit breaker triggered — 5% lower circuit hit.", time: "12 min ago" },
  { level: "medium", text: "RBI MPC meeting minutes leaked early — interest rate unchanged.", time: "35 min ago" },
  { level: "medium", text: "Zerodha reporting unusual order volumes in mid-cap segment.", time: "1 hr ago" },
]

const LANGUAGES = ["English","हिंदी","தமிழ்","తెలుగు","ಕನ್ನಡ","മലയാളം","বাংলা","ਪੰਜਾਬੀ","मराठी","ગુજરાતી"]

// ── Helpers ───────────────────────────────────────────────────
function getTrustColor(score) {
  if (score >= 75) return "#00e676"
  if (score >= 45) return "#ff9100"
  return "#ff4444"
}

function getActionConfig(action) {
  return {
    buy:  { icon:"📈", label:"BUY SIGNAL",  cls:"buy",  desc:"Strong positive signal detected." },
    sell: { icon:"📉", label:"SELL / EXIT", cls:"sell", desc:"Risk detected — consider reducing exposure." },
    hold: { icon:"⏸",  label:"HOLD",        cls:"hold", desc:"Mixed signals — wait for confirmation." },
    wait: { icon:"🚫", label:"AVOID",       cls:"wait", desc:"Unverified — do not act on this news." },
  }[action] || { icon:"⏸", label:"HOLD", cls:"hold", desc:"Monitor situation." }
}

// ── Progress Ring SVG ─────────────────────────────────────────
function ProgressRing({ score, size = 100 }) {
  const r = (size - 8) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = getTrustColor(score)
  return (
    <svg width={size} height={size} className="progress-ring">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg3)" strokeWidth={6} />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={6} strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={offset}
        className="progress-ring-circle"
      />
    </svg>
  )
}

// ── AI Analysis using Anthropic API ──────────────────────────
async function analyzeWithAI(headline, source) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 800,
        messages: [{
          role: "user",
          content: `You are TruthForge AI — a financial news credibility and market impact analyzer for Indian investors.

Analyze this news headline and provide a JSON response (no markdown, pure JSON only):

Headline: "${headline}"
Source: "${source}"

Return ONLY this JSON structure:
{
  "trustScore": <0-100 integer>,
  "verdict": "<real|fake|uncertain>",
  "sentiment": <-1.0 to 1.0 float>,
  "impactDir": "<up|down|neutral>",
  "impactPct": <0-15 float>,
  "action": "<buy|sell|hold|wait>",
  "actionMsg": "<2-3 sentence actionable advice for Indian retail investor>",
  "signals": ["<SIGNAL1>","<SIGNAL2>","<SIGNAL3>","<SIGNAL4>"],
  "signalTypes": ["<positive|negative|warning|neutral>","...","...","..."],
  "marketImpact": {"stocks": <0-100>, "crypto": <0-100>, "banking": <0-100>},
  "confidence": <50-100 integer>,
  "riskLevel": "<low|medium|high|critical>",
  "briefAnalysis": "<1 sentence summary of why this trust score>"
}`
        }]
      })
    })
    const data = await res.json()
    const text = data.content?.[0]?.text || "{}"
    const clean = text.replace(/```json|```/g, "").trim()
    return JSON.parse(clean)
  } catch {
    return null
  }
}

// ── Main App ──────────────────────────────────────────────────
export default function TruthForge() {
  const [activeTab, setActiveTab] = useState("feed")
  const [query, setQuery] = useState("")
  const [newsList, setNewsList] = useState(SAMPLE_NEWS)
  const [selectedNews, setSelectedNews] = useState(null)
  const [filter, setFilter] = useState("all")
  const [analyzing, setAnalyzing] = useState(false)
  const [loadingId, setLoadingId] = useState(null)
  const [activeLang, setActiveLang] = useState("English")
  const [listening, setListening] = useState(false)
  const [toast, setToast] = useState(null)
  const [ticker, setTicker] = useState(MARKET_DATA)
  const inputRef = useRef()

  const showToast = useCallback((msg, icon = "✦") => {
    setToast({ msg, icon })
    setTimeout(() => setToast(null), 3000)
  }, [])

  // Simulate live ticker updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTicker(prev => prev.map(t => ({
        ...t,
        price: t.price,
        change: (Math.random() > 0.5 ? "+" : "-") + (Math.random() * 2).toFixed(2) + "%",
        dir: Math.random() > 0.5 ? "up" : "down"
      })))
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleAnalyze = async (customHeadline, customSource) => {
    const headline = customHeadline || query.trim()
    const source = customSource || "User Query"
    if (!headline) { inputRef.current?.focus(); return }
    setAnalyzing(true)
    const tempId = Date.now()
    setLoadingId(tempId)
    const newItem = {
      id: tempId, source, time: "Just now", sector: "General",
      headline, trustScore: 0, verdict: "processing",
      impactDir: "neutral", impactPct: 0,
      marketImpact: { stocks: 0, crypto: 0, banking: 0 },
      action: "wait", actionMsg: "Analyzing...",
      signals: ["ANALYZING"], signalTypes: ["neutral"],
      sentiment: 0, confidence: 0
    }
    setNewsList(prev => [newItem, ...prev])
    setSelectedNews(newItem)
    const result = await analyzeWithAI(headline, source)
    if (result) {
      const updated = { ...newItem, ...result }
      setNewsList(prev => prev.map(n => n.id === tempId ? updated : n))
      setSelectedNews(updated)
      showToast("Analysis complete", "✦")
    } else {
      // Fallback demo analysis
      const fallback = {
        ...newItem, trustScore: 65, verdict: "uncertain",
        impactDir: "neutral", impactPct: 1.5,
        marketImpact: { stocks: 45, crypto: 20, banking: 30 },
        action: "hold", actionMsg: "Unable to fully verify. Exercise caution and cross-check with official sources before making any financial decision.",
        signals: ["UNVERIFIED","MONITOR","CROSS-CHECK","CAUTION"],
        signalTypes: ["warning","neutral","warning","warning"],
        sentiment: 0.1, confidence: 55
      }
      setNewsList(prev => prev.map(n => n.id === tempId ? fallback : n))
      setSelectedNews(fallback)
    }
    setAnalyzing(false)
    setLoadingId(null)
    setQuery("")
  }

  const filtered = newsList.filter(n => {
    if (filter === "all") return true
    if (filter === "real") return n.verdict === "real"
    if (filter === "fake") return n.verdict === "fake"
    if (filter === "uncertain") return n.verdict === "uncertain"
    if (filter === "high-impact") return n.impactPct > 4
    return true
  })

  const SAMPLES = [
    "Adani Group wins airport contract worth ₹20,000 Cr",
    "RBI hikes interest rates by 25 basis points",
    "Paytm loses RBI licence permanently",
    "SEBI bans F&O trading for retail investors",
    "Reliance launches ₹5 unlimited 5G plan",
  ]

  return (
    <div className="app">
      <style>{STYLES}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-brand">
          <div className="nav-logo">TF</div>
          <div className="nav-title">Truth<span>Forge</span></div>
        </div>
        <div className="nav-tabs">
          {[
            { id:"feed", label:"📰 News Feed" },
            { id:"enterprise", label:"🏢 Enterprise" },
            { id:"voice", label:"🎙 Voice AI" },
          ].map(t => (
            <button key={t.id} className={`nav-tab ${activeTab===t.id?"active":""}`} onClick={() => setActiveTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="nav-badge"><div className="live-dot" />LIVE</div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="hero-label">Real-Time Financial Intelligence</div>
        <h1 className="hero-title">Don't invest on<br /><em>rumors.</em> Invest on truth.</h1>
        <p className="hero-sub">AI-powered news credibility detection, market impact prediction and personalized financial advice for Indian investors — in real time.</p>

        <div className="search-wrap">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleAnalyze()}
              placeholder="Paste any news headline, WhatsApp forward, or financial claim…"
            />
            {analyzing && <span className="spinner" />}
          </div>
          <button className="search-btn" onClick={() => handleAnalyze()} disabled={analyzing || !query.trim()}>
            {analyzing ? "Analyzing…" : "Analyze →"}
          </button>
        </div>

        <div className="samples">
          <span style={{ fontSize:11, color:"var(--text3)", alignSelf:"center", fontFamily:"var(--mono)" }}>TRY:</span>
          {SAMPLES.map(s => (
            <button key={s} className="sample-pill" onClick={() => handleAnalyze(s, "Sample Query")}>
              {s.slice(0, 38)}{s.length > 38 ? "…" : ""}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div className="main">
        {/* FEED / ENTERPRISE / VOICE */}
        <div className="feed">

          {activeTab === "feed" && (
            <>
              <div className="section-header">
                <div className="section-title">Live Analysis Feed</div>
                <div className="section-count">{filtered.length} items</div>
              </div>

              <div className="filter-bar">
                {[
                  { id:"all", label:"All" },
                  { id:"real", label:"✅ Verified" },
                  { id:"fake", label:"🚫 Fake" },
                  { id:"uncertain", label:"⚠️ Uncertain" },
                  { id:"high-impact", label:"🔥 High Impact" },
                ].map(f => (
                  <button key={f.id} className={`filter-btn ${filter===f.id?"active":""}`} onClick={() => setFilter(f.id)}>
                    {f.label}
                  </button>
                ))}
              </div>

              {analyzing && (
                <div className="loading-bar"><div className="loading-fill" /></div>
              )}

              <div className="feed-scroll">
                {filtered.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <div className="empty-title">No results</div>
                    <div className="empty-sub">Try a different filter or analyze a new headline above.</div>
                  </div>
                )}
                {filtered.map(news => {
                  const color = getTrustColor(news.trustScore)
                  const isProcessing = news.verdict === "processing"
                  return (
                    <div
                      key={news.id}
                      className={`news-card ${selectedNews?.id===news.id?"selected":""} ${isProcessing?"processing":""}`}
                      style={{ "--card-accent": isProcessing ? "var(--blue)" : color }}
                      onClick={() => setSelectedNews(news)}
                    >
                      <div className="card-top">
                        <div>
                          <div className="card-source">{news.source}</div>
                        </div>
                        <div className="card-badges">
                          <span className="badge sector">{news.sector}</span>
                          <span className={`badge ${news.verdict}`}>
                            {isProcessing ? "ANALYZING…" : news.verdict.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="card-headline">{news.headline}</div>
                      <div className="card-meta">
                        <span className="card-time">{news.time}</span>
                        {!isProcessing && news.impactPct > 0 && (
                          <span className={`card-impact ${news.impactDir}`}>
                            {news.impactDir === "up" ? "▲" : "▼"} {news.impactPct}% market impact
                          </span>
                        )}
                      </div>
                      {!isProcessing && (
                        <div className="trust-meter">
                          <div className="trust-meter-bar">
                            <div className="trust-meter-fill" style={{ width: news.trustScore + "%", background: color }} />
                          </div>
                          <div className="trust-meter-label">
                            <span className="trust-score-text" style={{ color: "var(--text3)" }}>Trust Score</span>
                            <span className="trust-score-text" style={{ color }}>{news.trustScore}/100</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </>
          )}

          {activeTab === "enterprise" && (
            <>
              <div className="section-header">
                <div className="section-title">Enterprise Risk Dashboard</div>
              </div>
              <div className="ent-grid">
                {[
                  { icon:"🚨", title:"Active Threats", val:"7", sub:"Across 3 sectors", color:"var(--red)" },
                  { icon:"📊", title:"Risk Score",     val:"68/100", sub:"Elevated — monitor", color:"var(--orange)" },
                  { icon:"🛡",  title:"Fraud Signals",  val:"3",   sub:"Detected today", color:"var(--yellow)" },
                  { icon:"📰", title:"News Analyzed",  val:"1,248", sub:"Last 24 hours", color:"var(--blue2)" },
                  { icon:"⚡", title:"Real-time Alerts", val:"12", sub:"Active monitors", color:"var(--cyan)" },
                  { icon:"🎯", title:"Accuracy Rate",  val:"94.2%", sub:"Verified vs actual", color:"var(--green)" },
                ].map((c,i) => (
                  <div key={i} className="ent-card">
                    <div className="ent-card-icon">{c.icon}</div>
                    <div className="ent-card-title">{c.title}</div>
                    <div className="ent-card-val" style={{ color: c.color }}>{c.val}</div>
                    <div className="ent-card-sub">{c.sub}</div>
                  </div>
                ))}
              </div>

              <div className="section-header" style={{ marginTop:8 }}>
                <div className="section-title">Sector Risk Monitor</div>
              </div>
              {[
                { name:"Banking & Finance", val:78, color:"var(--red)" },
                { name:"IT & Technology",   val:42, color:"var(--blue2)" },
                { name:"Pharma & Health",   val:61, color:"var(--orange)" },
                { name:"Auto & EV",         val:35, color:"var(--green)" },
                { name:"Crypto & Web3",     val:84, color:"var(--yellow)" },
                { name:"Real Estate",       val:55, color:"var(--orange)" },
              ].map((r,i) => (
                <div key={i} className="risk-bar-wrap">
                  <div className="risk-bar-label">
                    <span className="risk-bar-name">{r.name}</span>
                    <span className="risk-bar-val" style={{ color: r.color }}>{r.val}%</span>
                  </div>
                  <div className="risk-bar-bg">
                    <div className="risk-bar-fill" style={{ width: r.val + "%", background: r.color }} />
                  </div>
                </div>
              ))}

              <div className="divider" />
              <div className="section-header">
                <div className="section-title">Reputation Signals</div>
              </div>
              {[
                { company:"Adani Group",   score:42, trend:"↓ worsening",  color:"var(--red)" },
                { company:"HDFC Bank",     score:78, trend:"→ stable",     color:"var(--green)" },
                { company:"Reliance Ind.", score:71, trend:"↑ improving",  color:"var(--green)" },
                { company:"Paytm",         score:29, trend:"↓ critical",   color:"var(--red)" },
              ].map((r,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid var(--border)" }}>
                  <div style={{ fontFamily:"var(--sans)", fontSize:13, fontWeight:600, color:"var(--text)" }}>{r.company}</div>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <span style={{ fontFamily:"var(--mono)", fontSize:11, color:r.color }}>{r.trend}</span>
                    <span style={{ fontFamily:"var(--mono)", fontSize:14, fontWeight:700, color:r.color }}>{r.score}</span>
                  </div>
                </div>
              ))}
            </>
          )}

          {activeTab === "voice" && (
            <>
              <div className="section-header">
                <div className="section-title">Multilingual Voice Assistant</div>
              </div>
              <div className="voice-panel">
                <button
                  className={`voice-btn ${listening?"listening":""}`}
                  onClick={() => { setListening(!listening); if(!listening) showToast("Voice AI listening…","🎙") }}
                >
                  {listening ? "🔴" : "🎙"}
                </button>
                <div className="voice-title">{listening ? "Listening… speak now" : "Ask TruthForge anything"}</div>
                <div className="voice-sub">Speak or type in your language — AI responds in the same language</div>
                <div className="lang-grid">
                  {LANGUAGES.map(l => (
                    <span key={l} className={`lang-tag ${activeLang===l?"active":""}`} onClick={() => { setActiveLang(l); showToast(`Language set: ${l}`, "🌐") }}>{l}</span>
                  ))}
                </div>
              </div>

              <div className="section-header">
                <div className="section-title">Sample Voice Queries</div>
              </div>
              {[
                { q:"क्या आज HDFC Bank का शेयर खरीदना चाहिए?", lang:"हिंदी", a:"HDFC Bank आज fundamentally strong है। Recent Q3 results positive हैं। Short-term hold recommended, long-term buy signal active." },
                { q:"Is Adani Group news real or fake today?", lang:"English", a:"Multiple fake narratives detected about Adani Group. Verified: Q4 results pending. Unverified: Acquisition rumor. Trust score: 38/100 — exercise caution." },
                { q:"இன்று Nifty எப்படி இருக்கும்?", lang:"தமிழ்", a:"Nifty இன்று 0.4% உயர்ந்துள்ளது. IT மற்றும் Auto sectors positive. Banking sector watch-list-ல் உள்ளது. Safe to hold index funds." },
              ].map((item,i) => (
                <div key={i} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius)", padding:16, marginBottom:12 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                    <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--cyan)" }}>USER · {item.lang}</span>
                    <span style={{ fontFamily:"var(--mono)", fontSize:9, color:"var(--text3)" }}>SAMPLE</span>
                  </div>
                  <div style={{ fontSize:14, color:"var(--text)", fontWeight:500, marginBottom:10, lineHeight:1.5 }}>"{item.q}"</div>
                  <div style={{ background:"var(--bg2)", borderRadius:"var(--radius2)", padding:"10px 12px", borderLeft:"2px solid var(--blue)" }}>
                    <div style={{ fontFamily:"var(--mono)", fontSize:9, color:"var(--blue2)", marginBottom:4 }}>TRUTHFORGE AI</div>
                    <div style={{ fontSize:13, color:"var(--text2)", lineHeight:1.6 }}>{item.a}</div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-scroll">

            {/* Selected news analysis */}
            {selectedNews && selectedNews.verdict !== "processing" && (
              <div className="analysis-panel">
                <div className="analysis-header">
                  <div className="analysis-icon">🧠</div>
                  <div>
                    <div className="analysis-title">AI Analysis</div>
                    <div className="analysis-sub">{selectedNews.source} · {selectedNews.time}</div>
                  </div>
                </div>

                {/* Trust circle */}
                <div className="trust-circle-wrap">
                  <div style={{ position:"relative", display:"inline-flex", alignItems:"center", justifyContent:"center" }}>
                    <ProgressRing score={selectedNews.trustScore} size={100} />
                    <div style={{ position:"absolute", textAlign:"center" }}>
                      <div className="trust-circle-score" style={{ color: getTrustColor(selectedNews.trustScore) }}>
                        {selectedNews.trustScore}
                      </div>
                      <div className="trust-circle-label">TRUST</div>
                    </div>
                  </div>
                </div>

                <div className="analysis-grid">
                  <div className="analysis-stat">
                    <div className="analysis-stat-label">Verdict</div>
                    <div className="analysis-stat-value" style={{ fontSize:16, color: selectedNews.verdict==="real"?"var(--green)":selectedNews.verdict==="fake"?"var(--red)":"var(--orange)" }}>
                      {selectedNews.verdict.toUpperCase()}
                    </div>
                    <div className="analysis-stat-sub">by TruthForge AI</div>
                  </div>
                  <div className="analysis-stat">
                    <div className="analysis-stat-label">Confidence</div>
                    <div className="analysis-stat-value" style={{ color:"var(--blue2)" }}>{selectedNews.confidence || 75}%</div>
                    <div className="analysis-stat-sub">model certainty</div>
                  </div>
                  <div className="analysis-stat">
                    <div className="analysis-stat-label">Impact</div>
                    <div className="analysis-stat-value" style={{ color: selectedNews.impactDir==="up"?"var(--green)":"var(--red)" }}>
                      {selectedNews.impactDir==="up"?"▲":"▼"} {selectedNews.impactPct}%
                    </div>
                    <div className="analysis-stat-sub">price movement</div>
                  </div>
                  <div className="analysis-stat">
                    <div className="analysis-stat-label">Sentiment</div>
                    <div className="analysis-stat-value" style={{ color: selectedNews.sentiment > 0 ? "var(--green)" : "var(--red)" }}>
                      {selectedNews.sentiment > 0 ? "+" : ""}{typeof selectedNews.sentiment === "number" ? (selectedNews.sentiment * 100).toFixed(0) : 0}%
                    </div>
                    <div className="analysis-stat-sub">news tone</div>
                  </div>
                </div>

                {/* Market impact bars */}
                <div className="impact-visual">
                  <div className="impact-label">Market Impact Prediction</div>
                  {[
                    { name:"Stocks", val: selectedNews.marketImpact?.stocks || 0, color:"var(--blue2)" },
                    { name:"Crypto", val: selectedNews.marketImpact?.crypto || 0, color:"var(--cyan)" },
                    { name:"Banking",val: selectedNews.marketImpact?.banking || 0, color:"var(--orange)" },
                  ].map(m => (
                    <div key={m.name} className="impact-row">
                      <span className="impact-name">{m.name}</span>
                      <div className="impact-track">
                        <div className="impact-fill" style={{ width: m.val + "%", background: m.color }} />
                      </div>
                      <span className="impact-pct" style={{ color: m.color }}>{m.val}%</span>
                    </div>
                  ))}
                </div>

                {/* Action */}
                {(() => { const ac = getActionConfig(selectedNews.action); return (
                  <div className={`action-card ${ac.cls}`}>
                    <div className="action-icon">{ac.icon}</div>
                    <div>
                      <div className={`action-label ${ac.cls}`}>{ac.label}</div>
                      <div className="action-desc">{selectedNews.actionMsg || ac.desc}</div>
                    </div>
                  </div>
                )})()}

                {/* Signals */}
                <div className="signal-tags">
                  {(selectedNews.signals || []).map((sig, i) => (
                    <span key={i} className={`signal-tag ${selectedNews.signalTypes?.[i] || "neutral"}`}>{sig}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Market Ticker */}
            <div className="widget">
              <div className="widget-title">Live Market</div>
              {ticker.map(t => (
                <div key={t.sym} className="ticker-item">
                  <div>
                    <div className="ticker-sym">{t.sym}</div>
                    <div className="ticker-name">{t.name}</div>
                  </div>
                  <div className="ticker-right">
                    <div className="ticker-price">{t.price}</div>
                    <div className={`ticker-change ${t.dir}`}>{t.change}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Alerts */}
            <div className="widget">
              <div className="widget-title">Risk Alerts</div>
              {ALERTS.map((a,i) => (
                <div key={i} className={`alert-item ${a.level}`}>
                  <div className={`alert-dot ${a.level}`} />
                  <div>
                    <div className="alert-text">{a.text}</div>
                    <div className="alert-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </aside>
      </div>

      {/* TOAST */}
      {toast && (
        <div className="toast">
          <span>{toast.icon}</span>
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  )
}
