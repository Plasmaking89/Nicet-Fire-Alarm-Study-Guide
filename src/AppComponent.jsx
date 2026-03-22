
import React from 'react';

// ─────────────────────────────────────────────────────────────────────────────

// AD COMPONENTS

// Replace slot IDs with your real AdSense slot numbers from adsense.google.com

// ─────────────────────────────────────────────────────────────────────────────



// Pushes a new AdSense ad each time it mounts

function AdUnit({ slot, format = "auto", style = {} }) {

  const adRef = React.useRef(null);

  React.useEffect(() => {

    try {

      if (window.adsbygoogle && adRef.current) {

        window.adsbygoogle.push({});

      }

    } catch (e) {}

  }, []);

  return (

    <div style={{ textAlign: "center", ...style }}>

      <ins

        ref={adRef}

        className="adsbygoogle"

        style={{ display: "block", ...style }}

        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"  // ← your Publisher ID

        data-ad-slot={slot}

        data-ad-format={format}

        data-full-width-responsive="true"

      />

    </div>

  );

}



// ── Banner ad — sits at top of content area, non-intrusive horizontal bar

function BannerAd() {

  return (

    <div style={{

      background: "#0d1117",

      border: "1px solid #1e2433",

      borderRadius: 8,

      padding: "6px",

      marginBottom: 20,

      textAlign: "center",

      minHeight: 90,

    }}>

      <div style={{ fontSize: 9, color: "#374151", fontFamily: "monospace", marginBottom: 4 }}>

        ADVERTISEMENT

      </div>

      {/* Replace SLOT_BANNER_ID with your AdSense horizontal banner slot (728×90 or responsive) */}

      <AdUnit slot="SLOT_BANNER_ID" format="horizontal" style={{ minHeight: 90 }} />

    </div>

  );

}



// ── Between-question ad — shows after every 10 questions answered

function InterstitialAd({ onClose }) {

  const [seconds, setSeconds] = React.useState(5);

  React.useEffect(() => {

    if (seconds <= 0) return;

    const t = setTimeout(() => setSeconds(s => s - 1), 1000);

    return () => clearTimeout(t);

  }, [seconds]);

  return (

    <div style={{

      position: "fixed", inset: 0, background: "#000000cc",

      zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center",

      padding: 20,

    }}>

      <div style={{

        background: "#111827", border: "2px solid #f97316",

        borderRadius: 16, padding: 24, maxWidth: 520, width: "100%",

        textAlign: "center",

      }}>

        <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", marginBottom: 8 }}>

          ADVERTISEMENT — supports free access to this study tool

        </div>

        {/* Replace SLOT_INTERSTITIAL_ID with your AdSense rectangle slot (300×250) */}

        <AdUnit slot="SLOT_INTERSTITIAL_ID" format="rectangle" style={{ minHeight: 250, marginBottom: 16 }} />

        <button

          onClick={onClose}

          disabled={seconds > 0}

          style={{

            padding: "12px 32px",

            background: seconds > 0 ? "#1e2433" : "linear-gradient(135deg,#f97316,#ef4444)",

            border: "none", borderRadius: 10,

            color: seconds > 0 ? "#6b7280" : "#fff",

            fontWeight: 800, fontSize: 15,

            cursor: seconds > 0 ? "not-allowed" : "pointer",

            fontFamily: "monospace",

          }}

        >

          {seconds > 0 ? `Continue in ${seconds}s` : "Continue Studying →"}

        </button>

        <div style={{ marginTop: 10, fontSize: 11, color: "#374151" }}>

          Ads keep this tool free for all fire alarm techs

        </div>

      </div>

    </div>

  );

}



// ── Sidebar ad — right rail on desktop, hidden on mobile

function SidebarAd() {

  return (

    <div style={{ width: 160, flexShrink: 0 }} className="sidebar-ad">

      <div style={{

        position: "sticky", top: 80,

        background: "#0d1117", border: "1px solid #1e2433",

        borderRadius: 8, padding: 6, textAlign: "center",

      }}>

        <div style={{ fontSize: 9, color: "#374151", fontFamily: "monospace", marginBottom: 4 }}>AD</div>

        {/* Replace SLOT_SIDEBAR_ID with your AdSense vertical slot (160×600) */}

        <AdUnit slot="SLOT_SIDEBAR_ID" format="vertical" style={{ minHeight: 600, width: 160 }} />

      </div>

    </div>

  );

}



// ─────────────────────────────────────────────────────────────────────────────

// MAIN APP

// ─────────────────────────────────────────────────────────────────────────────

export default function App() {

  const [screen, setScreen] = React.useState("home");

  const [level, setLevel] = React.useState("both");

  const [fcDeck, setFcDeck] = React.useState(0);

  const [showInterstitial, setShowInterstitial] = React.useState(false);

  const [answeredCount, setAnsweredCount] = React.useState(0);

  const [isPro, setIsPro] = React.useState(false); // future: unlock via payment



  const filteredTopics = React.useMemo(() =>

    STUDY_TOPICS.filter(t => level === "both" || t.level === level || t.level === "both"),

    [level]

  );

  const filteredQuestions = React.useMemo(() =>

    PRACTICE_QUESTIONS.filter(q => level === "both" || q.level === level || q.level === "both"),

    [level]

  );



  // Fire interstitial every 10 answered questions

  function onQuestionAnswered() {

    const next = answeredCount + 1;

    setAnsweredCount(next);

    if (!isPro && next % 10 === 0) {

      setShowInterstitial(true);

    }

  }



  const SECTIONS = [

    { id:"outline", label:"Exam Outline",    icon:"📋", desc:"Official NICET task domains & exam weights",   color:"#f97316" },

    { id:"study",   label:"Study Guide",      icon:"📖", desc:"16 topic sections — definitions, rules, code", color:"#3b82f6" },

    { id:"flash",   label:"Flashcards",       icon:"🃏", desc:"42 cards across 3 decks — flip to reveal",     color:"#8b5cf6" },

    { id:"quiz",    label:"Practice Quiz",    icon:"✏️", desc:"150 exam-style questions with code references", color:"#10b981" },

    { id:"tables",  label:"Reference Tables", icon:"📊", desc:"cd levels, ITM freq, pathway classes & more",  color:"#f43f5e" },

  ];



  function BackBar({ title }) {

    return (

      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:24 }}>

        <button

          onClick={() => setScreen("home")}

          style={{

            display:"flex", alignItems:"center", gap:8,

            padding:"12px 20px", background:"#111827",

            border:"1px solid #1e2433", borderRadius:12,

            color:"#f1f5f9", fontSize:15, fontWeight:700, cursor:"pointer",

          }}

        >← Home</button>

        <div style={{ fontSize:22, fontWeight:800, color:"#f1f5f9" }}>{title}</div>

      </div>

    );

  }



  function LevelPicker() {

    return (

      <div style={{ display:"flex", gap:10, marginBottom:24, flexWrap:"wrap" }}>

        {[["both","All Levels","#8b5cf6"],["L1","Level 1 Only","#f97316"],["L2","Level 2 Only","#3b82f6"]].map(([v,l,c]) => (

          <button key={v} onClick={() => setLevel(v)} style={{

            padding:"12px 22px", borderRadius:12, flex:1, minWidth:110,

            border:"2px solid "+(level===v ? c : "#1e2433"),

            background:level===v ? c+"22" : "#111827",

            color:level===v ? c : "#6b7280",

            fontWeight:700, fontSize:15, cursor:"pointer",

          }}>{l}</button>

        ))}

      </div>

    );

  }



  const adStyle = `

    @media(max-width:768px){ .sidebar-ad{ display:none !important; } }

  `;



  return (

    <div style={{ minHeight:"100vh", background:"#0a0c10", fontFamily:"'Inter',sans-serif", color:"#e2e8f0" }}>

      <style>{CSS + adStyle}</style>



      {/* Interstitial ad overlay */}

      {showInterstitial && <InterstitialAd onClose={() => setShowInterstitial(false)} />}



      {/* ── HEADER ── */}

      <div style={{ background:"#0d1117", borderBottom:"2px solid #1e2433", position:"sticky", top:0, zIndex:100 }}>

        <div style={{ maxWidth:1100, margin:"0 auto", padding:"14px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, flexWrap:"wrap" }}>

          <div style={{ display:"flex", alignItems:"center", gap:12 }}>

            <div style={{ width:42, height:42, borderRadius:12, background:"linear-gradient(135deg,#f97316,#ef4444)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, boxShadow:"0 0 20px #f9731655", flexShrink:0 }}>🔥</div>

            <div>

              <div style={{ fontSize:19, fontWeight:800, lineHeight:1, letterSpacing:-.5 }}>

                <span style={{ color:"#f97316" }}>NICET</span>

                <span style={{ color:"#f1f5f9" }}> Fire Alarm Study</span>

              </div>

              <div style={{ fontSize:10, color:"#6b7280", fontFamily:"'JetBrains Mono',monospace", letterSpacing:2, marginTop:2 }}>

                LEVEL I & II · NFPA 72 2022 · FREE EXAM PREP

              </div>

            </div>

          </div>

          <div style={{ display:"flex", gap:10, alignItems:"center" }}>

            {!isPro && (

              <button

                onClick={() => alert("Pro upgrade coming soon! Remove ads + unlock bonus questions for $9.99 one-time.")}

                style={{

                  padding:"8px 16px", background:"linear-gradient(135deg,#f97316,#ef4444)",

                  border:"none", borderRadius:8, color:"#fff",

                  fontWeight:800, fontSize:12, cursor:"pointer",

                }}

              >⭐ Go Pro — Remove Ads</button>

            )}

            {screen !== "home" && (

              <button onClick={() => setScreen("home")} style={{ padding:"10px 18px", background:"#111827", border:"1px solid #1e2433", borderRadius:10, color:"#f97316", fontWeight:700, fontSize:14, cursor:"pointer" }}>

                ← Home

              </button>

            )}

          </div>

        </div>

      </div>



      {/* ── PAGE BODY with optional sidebar ── */}

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 20px", display:"flex", gap:24, alignItems:"flex-start" }}>



        {/* Main content */}

        <div style={{ flex:1, minWidth:0 }}>



          {/* Top banner ad on all screens except home */}

          {screen !== "home" && !isPro && <BannerAd />}



          {/* ════ HOME ════ */}

          {screen === "home" && (

            <div className="fade-up">

              <div style={{ textAlign:"center", marginBottom:36 }}>

                <div style={{ fontSize:12, color:"#f97316", fontFamily:"monospace", letterSpacing:3, marginBottom:10 }}>FIRE ALARM SYSTEMS CERTIFICATION</div>

                <h1 style={{ fontSize:"clamp(26px,5vw,46px)", fontWeight:800, margin:"0 0 10px", lineHeight:1.1 }}>

                  Pass Your NICET Exam<br />

                  <span style={{ background:"linear-gradient(135deg,#f97316,#ef4444)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Level I & Level II</span>

                </h1>

                <p style={{ color:"#6b7280", fontSize:16, maxWidth:500, margin:"0 auto 8px" }}>

                  150 practice questions, flashcards, study guides, and reference tables — all based on NFPA 72 (2022) and the official NICET content outline.

                </p>

                <p style={{ color:"#374151", fontSize:13, maxWidth:500, margin:"0 auto" }}>

                  Free to use · Ads support free access for all fire alarm technicians

                </p>

              </div>



              {/* Exam cards */}

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:28 }}>

                {[

                  { lv:"Level I",  col:"#f97316", q:85,  min:110, exp:"6 months",  fee:"$230", badge:"Entry Level" },

                  { lv:"Level II", col:"#3b82f6", q:110, min:155, exp:"24 months", fee:"$310", badge:"Technician"  },

                ].map(info => (

                  <div key={info.lv} style={{ background:"#111827", border:"2px solid "+info.col+"44", borderRadius:16, padding:"20px" }}>

                    <div style={{ fontSize:12, color:info.col, fontFamily:"monospace", letterSpacing:1, marginBottom:6 }}>{info.badge.toUpperCase()}</div>

                    <div style={{ fontSize:20, fontWeight:800, color:"#f1f5f9", marginBottom:16 }}>{info.lv}</div>

                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>

                      {[["Questions",info.q],["Minutes",info.min],["Experience",info.exp],["Exam Fee",info.fee]].map(([k,v]) => (

                        <div key={k} style={{ background:"#0f1319", borderRadius:10, padding:"10px 12px" }}>

                          <div style={{ fontSize:10, color:"#6b7280", fontFamily:"monospace", marginBottom:3 }}>{k.toUpperCase()}</div>

                          <div style={{ fontSize:14, fontWeight:800, color:"#f1f5f9" }}>{v}</div>

                        </div>

                      ))}

                    </div>

                  </div>

                ))}

              </div>



              {/* Home banner ad */}

              {!isPro && <BannerAd />}



              {/* Big nav tiles */}

              <div style={{ fontSize:12, color:"#6b7280", fontFamily:"monospace", letterSpacing:2, marginBottom:14 }}>CHOOSE A STUDY SECTION</div>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:14, marginBottom:28 }}>

                {SECTIONS.map(sec => (

                  <button key={sec.id} onClick={() => setScreen(sec.id)} style={{

                    background:"#111827", border:"2px solid "+sec.color+"44",

                    borderRadius:18, padding:"26px 22px", cursor:"pointer", textAlign:"left",

                    transition:"all .15s", outline:"none",

                  }}

                  onMouseEnter={e => { e.currentTarget.style.borderColor=sec.color; e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 8px 28px "+sec.color+"33"; }}

                  onMouseLeave={e => { e.currentTarget.style.borderColor=sec.color+"44"; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}

                  >

                    <div style={{ fontSize:38, marginBottom:14 }}>{sec.icon}</div>

                    <div style={{ fontSize:18, fontWeight:800, color:"#f1f5f9", marginBottom:6 }}>{sec.label}</div>

                    <div style={{ fontSize:13, color:"#6b7280", lineHeight:1.5 }}>{sec.desc}</div>

                    <div style={{ marginTop:16, display:"inline-block", padding:"6px 14px", background:sec.color+"22", border:"1px solid "+sec.color+"66", borderRadius:8, color:sec.color, fontSize:12, fontWeight:700, fontFamily:"monospace" }}>

                      OPEN →

                    </div>

                  </button>

                ))}

              </div>



              {/* References */}

              <div style={{ background:"#111827", border:"1px solid #1e2433", borderRadius:16, padding:"20px 22px" }}>

                <div style={{ fontSize:13, fontWeight:700, color:"#f97316", marginBottom:14 }}>📚 KEY REFERENCES ON THE EXAM</div>

                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:10 }}>

                  {[

                    { ref:"NFPA 72 (2022)",  note:"Primary — all topics",     col:"#f97316" },

                    { ref:"NFPA 70 Art.760", note:"Fire alarm wiring",         col:"#3b82f6" },

                    { ref:"NFPA 101 (2021)", note:"Occupancy requirements",    col:"#8b5cf6" },

                    { ref:"NFPA 13 (2022)",  note:"Sprinkler interfaces",      col:"#10b981" },

                    { ref:"NFPA 25 (2020)",  note:"Water-based ITM",           col:"#10b981" },

                    { ref:"ASME A17.1",      note:"Elevator recall",           col:"#f43f5e" },

                  ].map(r => (

                    <div key={r.ref} style={{ background:"#0f1319", borderRadius:10, padding:"12px 14px", borderLeft:"3px solid "+r.col }}>

                      <div style={{ fontSize:13, fontWeight:700, color:"#f1f5f9", fontFamily:"monospace" }}>{r.ref}</div>

                      <div style={{ fontSize:12, color:"#6b7280", marginTop:3 }}>{r.note}</div>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          )}



          {/* ════ EXAM OUTLINE ════ */}

          {screen === "outline" && (

            <div className="fade-up">

              <BackBar title="📋 Exam Content Outline" />

              <LevelPicker />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:24 }}>Official NICET task domains with exact exam weighting percentages. Updated March 25, 2024.</p>

              {(level==="both" ? [["L1",CONTENT_OUTLINE.L1],["L2",CONTENT_OUTLINE.L2]] : [[level,CONTENT_OUTLINE[level]]]).map(([lv,domains]) => (

                <div key={lv} style={{ marginBottom:32 }}>

                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>

                    <div style={{ padding:"8px 18px", background:lv==="L1"?"#f9731622":"#3b82f622", border:"2px solid "+(lv==="L1"?"#f97316":"#3b82f6"), borderRadius:10, fontSize:15, fontWeight:800, color:lv==="L1"?"#f97316":"#60a5fa" }}>

                      {lv==="L1" ? "Level I" : "Level II"}

                    </div>

                    <div style={{ fontSize:14, color:"#6b7280" }}>{lv==="L1" ? "85 questions · 110 min · $230" : "110 questions · 155 min · $310"}</div>

                  </div>

                  <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

                    {domains.map(domain => (

                      <div key={domain.domain} style={{ background:"#111827", border:"2px solid "+domain.color+"44", borderRadius:14, overflow:"hidden" }}>

                        <div style={{ background:domain.color+"18", borderBottom:"1px solid "+domain.color+"33", padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>

                          <div style={{ fontSize:17, fontWeight:800, color:"#f1f5f9" }}>{domain.domain}</div>

                          <div style={{ padding:"6px 16px", background:domain.color+"33", border:"1px solid "+domain.color, borderRadius:20, color:domain.color, fontSize:14, fontWeight:800, fontFamily:"monospace" }}>{domain.pct}</div>

                        </div>

                        <div style={{ padding:"14px 20px", display:"flex", flexDirection:"column", gap:10 }}>

                          {domain.tasks.map(task => (

                            <div key={task.id} style={{ background:"#0f1319", borderRadius:10, padding:"14px 16px", display:"flex", gap:14 }}>

                              <span style={{ fontSize:13, fontFamily:"monospace", color:domain.color, flexShrink:0, fontWeight:700 }}>{task.id}</span>

                              <div>

                                <div style={{ fontSize:14, color:"#e2e8f0", lineHeight:1.55 }}>{task.desc}</div>

                                <div style={{ fontSize:11, color:"#6b7280", marginTop:6, fontFamily:"monospace" }}>{task.refs.join(" · ")}</div>

                              </div>

                            </div>

                          ))}

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              ))}

            </div>

          )}



          {/* ════ STUDY GUIDE ════ */}

          {screen === "study" && (

            <div className="fade-up">

              <BackBar title="📖 Study Guide" />

              <LevelPicker />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:20 }}>{filteredTopics.length} topic sections — tap any card to expand.</p>

              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>

                {filteredTopics.map((topic, i) => (

                  <React.Fragment key={topic.id}>

                    <StudyCard topic={topic} />

                    {/* Banner ad after every 4th study card */}

                    {!isPro && (i+1) % 4 === 0 && <BannerAd />}

                  </React.Fragment>

                ))}

              </div>

            </div>

          )}



          {/* ════ FLASHCARDS ════ */}

          {screen === "flash" && (

            <div className="fade-up">

              <BackBar title="🃏 Flashcards" />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:20 }}>Pick a deck, tap the card to flip. Mark cards you know.</p>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:12, marginBottom:28 }}>

                {FLASHCARD_SETS.map((deck, i) => (

                  <button key={deck.id} onClick={() => setFcDeck(i)} style={{

                    padding:"20px", borderRadius:14, cursor:"pointer", textAlign:"left",

                    background:fcDeck===i ? "#8b5cf622" : "#111827",

                    border:"2px solid "+(fcDeck===i ? "#8b5cf6" : "#1e2433"),

                    transition:"all .15s",

                  }}>

                    <div style={{ fontSize:28, marginBottom:10 }}>🃏</div>

                    <div style={{ fontSize:16, fontWeight:800, color:"#f1f5f9", marginBottom:4 }}>{deck.title}</div>

                    <div style={{ fontSize:13, color:"#6b7280" }}>{deck.cards.length} cards</div>

                    {fcDeck===i && <div style={{ marginTop:10, fontSize:12, color:"#8b5cf6", fontFamily:"monospace" }}>● ACTIVE</div>}

                  </button>

                ))}

              </div>

              <div style={{ maxWidth:620, margin:"0 auto" }}>

                <FlashcardDeck deck={FLASHCARD_SETS[fcDeck]} />

                {/* Ad below flashcard deck */}

                {!isPro && <div style={{ marginTop:24 }}><BannerAd /></div>}

              </div>

            </div>

          )}



          {/* ════ PRACTICE QUIZ ════ */}

          {screen === "quiz" && (

            <div className="fade-up">

              <BackBar title="✏️ Practice Quiz" />

              <LevelPicker />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:20 }}>

                {filteredQuestions.length} questions · Every answer includes the exact NFPA 72 section or code reference.

              </p>

              <PracticeQuizWithAds

                questions={filteredQuestions}

                isPro={isPro}

                onQuestionAnswered={onQuestionAnswered}

              />

            </div>

          )}



          {/* ════ REFERENCE TABLES ════ */}

          {screen === "tables" && (

            <div className="fade-up">

              <BackBar title="📊 Reference Tables" />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:20 }}>Critical NFPA 72 values. Tap any table to expand.</p>

              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>

                {REFERENCE_TABLES.map((t, i) => (

                  <React.Fragment key={i}>

                    <RefTable table={t} />

                    {!isPro && (i+1) % 3 === 0 && <BannerAd />}

                  </React.Fragment>

                ))}

              </div>

            </div>

          )}



        </div>



        {/* ── SIDEBAR AD (desktop only, hidden on mobile via CSS) ── */}

        {screen !== "home" && !isPro && <SidebarAd />}

      </div>



      {/* ── FOOTER ── */}

      <div style={{ borderTop:"1px solid #1e2433", padding:"20px", textAlign:"center", fontSize:11, color:"#374151", fontFamily:"monospace", lineHeight:2 }}>

        NICET Fire Alarm Study · Based on NICET Official Content Outlines (2024) · NFPA 72 (2022 Edition)<br />

        Not affiliated with or endorsed by NICET or NFPA. For exam preparation only — verify at <a href="https://www.nicet.org" target="_blank" rel="noopener noreferrer" style={{ color:"#f97316" }}>nicet.org</a><br />

        <span style={{ color:"#1e2433" }}>·</span> <a href="mailto:contact@yourdomain.com" style={{ color:"#6b7280" }}>Contact</a>

        &nbsp;·&nbsp;<a href="#" style={{ color:"#6b7280" }}>Privacy Policy</a>

      </div>

    </div>

  );

}



// ─────────────────────────────────────────────────────────────────────────────

// QUIZ WITH AD INJECTION — replaces plain PracticeQuiz for the website

// Shows a banner ad after every 10 questions in the list

// ─────────────────────────────────────────────────────────────────────────────

function PracticeQuizWithAds({ questions, isPro, onQuestionAnswered }) {

  const [answers, setAnswers] = React.useState({});

  const [revealed, setRevealed] = React.useState({});

  const [filter, setFilter] = React.useState("all");



  const filtered = React.useMemo(() => {

    if (filter === "all") return questions;

    if (filter === "L1") return questions.filter(q => q.level === "L1" || q.level === "both");

    if (filter === "L2") return questions.filter(q => q.level === "L2" || q.level === "both");

    return questions.filter(q => q.difficulty === filter);

  }, [filter, questions]);



  const score = Object.keys(revealed).filter(id => answers[id] === questions.find(q => q.id === id)?.answer).length;

  const attempted = Object.keys(revealed).length;



  return (

    <div>

      {/* Filter bar */}

      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap", alignItems:"center" }}>

        <span style={{ fontSize:12, color:"#6b7280", fontFamily:"monospace" }}>FILTER:</span>

        {["all","L1","L2","Basic","Intermediate","Advanced"].map(f => (

          <button key={f} onClick={() => setFilter(f)} style={{

            padding:"8px 14px", borderRadius:8, border:"1px solid "+(filter===f ? "#f97316" : "#1e2433"),

            background:filter===f ? "#f9731622" : "transparent",

            color:filter===f ? "#f97316" : "#6b7280",

            fontSize:13, cursor:"pointer", fontFamily:"monospace", fontWeight:700,

          }}>{f}</button>

        ))}

        {attempted > 0 && (

          <span style={{ marginLeft:"auto", fontSize:14, color:"#6b7280", fontFamily:"monospace", fontWeight:700 }}>

            Score: <span style={{ color:score/attempted>=0.7 ? "#4ade80" : "#f87171" }}>{score}/{attempted}</span>

          </span>

        )}

      </div>



      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

        {filtered.map((q, qi) => {

          const chosen = answers[q.id];

          const isRevealed = revealed[q.id];

          const isCorrect = chosen === q.answer;

          return (

            <React.Fragment key={q.id}>

              {/* Banner ad every 10 questions */}

              {!isPro && qi > 0 && qi % 10 === 0 && <BannerAd />}



              <div className="fade-up" style={{

                background:"#111827",

                border:"1px solid "+(isRevealed ? (isCorrect?"#16a34a":"#dc2626") : "#1e2433"),

                borderRadius:12, padding:"20px",

                animationDelay:(qi*0.03)+"s",

              }}>

                {/* Question meta tags */}

                <div style={{ display:"flex", gap:8, marginBottom:14, flexWrap:"wrap" }}>

                  <span className="tag" style={{ background:"#f9731622", color:"#f97316" }}>Q{qi+1}</span>

                  <span className="tag" style={{ background:"#1e2433", color:"#94a3b8" }}>{q.domain}</span>

                  <span className="tag" style={{

                    background:q.difficulty==="Basic"?"#16a34a22":q.difficulty==="Intermediate"?"#f9731622":"#dc262622",

                    color:q.difficulty==="Basic"?"#4ade80":q.difficulty==="Intermediate"?"#f97316":"#f87171",

                  }}>{q.difficulty}</span>

                  <span className="tag" style={{ background:"#1e2433", color:"#6b7280" }}>{q.level}</span>

                </div>



                {/* Question text */}

                <div style={{ fontSize:15, color:"#f1f5f9", fontWeight:600, marginBottom:16, lineHeight:1.6 }}>{q.q}</div>



                {/* Answer options */}

                <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:14 }}>

                  {q.options.map((opt, oi) => {

                    let bg="#0f1319", border="#1e2433", color="#94a3b8";

                    if (isRevealed) {

                      if (oi===q.answer) { bg="#16a34a22"; border="#16a34a"; color="#4ade80"; }

                      else if (oi===chosen && chosen!==q.answer) { bg="#dc262622"; border="#dc2626"; color="#f87171"; }

                    } else if (oi===chosen) { bg="#f9731622"; border="#f97316"; color="#f97316"; }

                    return (

                      <button key={oi} onClick={() => !isRevealed && setAnswers(a => ({...a,[q.id]:oi}))} style={{

                        padding:"12px 16px", background:bg, border:"1px solid "+border,

                        borderRadius:10, color, fontSize:14, cursor:isRevealed?"default":"pointer",

                        textAlign:"left", fontFamily:"inherit", lineHeight:1.5, transition:"all .1s",

                      }}>

                        <span style={{ fontFamily:"monospace", marginRight:10, color:"#6b7280", fontWeight:700 }}>

                          {String.fromCharCode(65+oi)}.

                        </span>

                        {opt}

                      </button>

                    );

                  })}

                </div>



                {/* Check / Explanation */}

                {!isRevealed ? (

                  <button

                    onClick={() => {

                      if (chosen !== undefined) {

                        setRevealed(r => ({...r,[q.id]:true}));

                        onQuestionAnswered();

                      }

                    }}

                    disabled={chosen===undefined}

                    style={{

                      padding:"10px 22px",

                      background:chosen!==undefined ? "#f97316" : "#1e2433",

                      border:"none", borderRadius:10,

                      color:chosen!==undefined ? "#000" : "#6b7280",

                      fontSize:14, cursor:chosen!==undefined?"pointer":"not-allowed",

                      fontFamily:"monospace", fontWeight:800,

                    }}

                  >Check Answer</button>

                ) : (

                  <div style={{ background:"#0f1319", borderRadius:10, padding:"14px 16px", borderLeft:"3px solid #f97316" }}>

                    {/* Code reference badge */}

                    <div style={{ fontSize:11, color:"#f97316", fontFamily:"monospace", fontWeight:700, marginBottom:8 }}>

                      📖 CODE REFERENCE: {q.ref}

                    </div>

                    <div style={{ fontSize:13, color:"#94a3b8", lineHeight:1.7 }}>{q.explanation}</div>

                  </div>

                )}

              </div>

            </React.Fragment>

          );

        })}

      </div>

    </div>

  );

}
