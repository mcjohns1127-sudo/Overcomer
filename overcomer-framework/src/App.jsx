import { useState } from "react";

const phases = [
  {
    id: 1,
    phase: "Phase 1",
    title: "Foundation & Identity",
    icon: "◎",
    color: "#C8A96E",
    intro: "Begin here to establish who your client is before the story begins. This grounds the entire narrative in their authentic self.",
    purpose: "Establish the subject's identity, world, and the \"before\" picture.",
    questions: [
      {
        id: "1.1",
        label: "Origin Story",
        question: "Tell me a little about where you come from — your background, upbringing, and the world you grew up in.",
        probe: "What values or beliefs did that environment shape in you early on?",
        tags: ["Legacy", "Ikigai"],
      },
      {
        id: "1.2",
        label: "Identity Before",
        question: "Who were you before your defining challenge or turning point? How would you have described yourself?",
        probe: "What were you building toward? What mattered most to you then?",
        tags: ["Personal Brand", "Entrepreneur"],
      },
      {
        id: "1.3",
        label: "Gifts & Calling",
        question: "What have you always been naturally good at — things that felt effortless to you but exceptional to others?",
        probe: "When do you feel most alive and in your element?",
        tags: ["Ikigai", "Purpose"],
      },
      {
        id: "1.4",
        label: "The Dream",
        question: "What was the dream, vision, or mission you were pursuing when your story took an unexpected turn?",
        probe: "What did success look like to you at that point?",
        tags: ["Entrepreneur", "Faith"],
      },
    ],
  },
  {
    id: 2,
    phase: "Phase 2",
    title: "The Breaking Point",
    icon: "⚡",
    color: "#C0392B",
    intro: "This is the heart of the overcomer arc. Help your client go deep here — the tension and honesty in this phase is what makes the story resonate.",
    purpose: "Uncover the challenge, crisis, or wound that defines the turning point.",
    questions: [
      {
        id: "2.1",
        label: "The Inciting Moment",
        question: "Walk me through the moment — or season — when everything changed. What happened?",
        probe: "What was the very first sign that something was wrong, or that a shift was coming?",
        tags: ["All Audiences"],
      },
      {
        id: "2.2",
        label: "The Weight of It",
        question: "What did that season feel like at its worst? What were you carrying that others couldn't see?",
        probe: "What did you almost lose — or actually lose?",
        tags: ["Emotional Depth", "Speaking"],
      },
      {
        id: "2.3",
        label: "The Internal Battle",
        question: "What were the voices in your head saying during that time? What did you tell yourself?",
        probe: "Was there a moment you considered giving up — and what kept you from it?",
        tags: ["Resilience", "Faith"],
      },
      {
        id: "2.4",
        label: "The Ripple Effect",
        question: "How did this challenge affect the people around you — your family, team, community, or clients?",
        probe: "What relationships were tested or transformed by what you went through?",
        tags: ["Fundraising", "Community Impact"],
      },
    ],
  },
  {
    id: 3,
    phase: "Phase 3",
    title: "The Turning Point",
    icon: "↑",
    color: "#2980B9",
    intro: "This is where the story pivots. Look for the moment of decision, revelation, or intervention — it's often subtle but always powerful.",
    purpose: "Identify the catalyst that shifted the trajectory from surviving to overcoming.",
    questions: [
      {
        id: "3.1",
        label: "The Shift",
        question: "What was the moment — or the realization — that things began to turn around?",
        probe: "Was it a decision, a conversation, a spiritual moment, or something you discovered?",
        tags: ["Faith", "Resilience"],
      },
      {
        id: "3.2",
        label: "The Help",
        question: "Who or what showed up in your life at just the right time?",
        probe: "Was there a mentor, community, resource, or belief that became a lifeline?",
        tags: ["Fundraising", "Community"],
      },
      {
        id: "3.3",
        label: "The New Conviction",
        question: "What did you come to believe about yourself — or your purpose — that you didn't believe before?",
        probe: "What truth did the struggle reveal that you couldn't have learned any other way?",
        tags: ["Ikigai", "Faith", "Speaking"],
      },
      {
        id: "3.4",
        label: "The First Step Forward",
        question: "What was the first concrete action you took once you decided to fight back or push through?",
        probe: "How did that first step feel, and what gave you the courage to take it?",
        tags: ["Entrepreneur", "Personal Brand"],
      },
    ],
  },
  {
    id: 4,
    phase: "Phase 4",
    title: "The Transformation",
    icon: "✦",
    color: "#27AE60",
    intro: "Now capture the evidence of change. Audiences need to see and feel the contrast between who your client was and who they've become.",
    purpose: "Document the measurable and emotional evidence of growth and change.",
    questions: [
      {
        id: "4.1",
        label: "The New Reality",
        question: "What does your life, business, or mission look like now compared to before?",
        probe: "What can you do, build, or give today that wasn't possible before the struggle?",
        tags: ["Personal Brand", "Entrepreneur"],
      },
      {
        id: "4.2",
        label: "The New You",
        question: "How are you different as a person — in how you think, lead, love, or serve?",
        probe: "What's the most surprising way the experience changed you?",
        tags: ["Legacy", "Speaking"],
      },
      {
        id: "4.3",
        label: "The Proof Points",
        question: "What milestones, moments, or results can you point to as evidence that the transformation is real?",
        probe: "Is there a number, a story, or a relationship that represents how far you've come?",
        tags: ["Fundraising", "Entrepreneur"],
      },
      {
        id: "4.4",
        label: "The Unexpected Gift",
        question: "What unexpected gift or blessing came out of the hardest season of your life?",
        probe: "Would you go through it again knowing what you know now?",
        tags: ["Faith", "Resilience", "Ikigai"],
      },
    ],
  },
  {
    id: 5,
    phase: "Phase 5",
    title: "The Mission Forward",
    icon: "→",
    color: "#8E44AD",
    intro: "Close by anchoring the story to impact and legacy. This phase connects the client's story to their audience's future — and defines the film's call to action.",
    purpose: "Connect the transformation to purpose, audience impact, and a clear call to action.",
    questions: [
      {
        id: "5.1",
        label: "The Message",
        question: "If someone going through exactly what you went through could hear one thing from you right now — what would you say?",
        probe: "What do you wish someone had told you at your lowest point?",
        tags: ["Speaking", "Social Media"],
      },
      {
        id: "5.2",
        label: "The Who",
        question: "Who is this story for? Who do you most want to reach with your testimony or mission?",
        probe: "What is that person feeling right now, and what do you want them to feel after seeing your story?",
        tags: ["All Audiences"],
      },
      {
        id: "5.3",
        label: "The Call",
        question: "What do you want people to do, believe, or become after experiencing your story?",
        probe: "Is there a product, cause, movement, or moment you want to invite them into?",
        tags: ["Fundraising", "Entrepreneur", "Social Media"],
      },
      {
        id: "5.4",
        label: "The Legacy",
        question: "When your work is done, what do you want people to say you stood for?",
        probe: "What's the sentence you hope defines your contribution to the people you served?",
        tags: ["Legacy", "Ikigai", "Faith"],
      },
    ],
  },
];

const tagColors = {
  "Faith": "#C8A96E",
  "Ikigai": "#8E44AD",
  "Resilience": "#C0392B",
  "Entrepreneur": "#2980B9",
  "Personal Brand": "#2980B9",
  "Legacy": "#27AE60",
  "Speaking": "#E67E22",
  "Fundraising": "#E67E22",
  "Social Media": "#16A085",
  "Community": "#27AE60",
  "Community Impact": "#27AE60",
  "All Audiences": "#555",
  "Emotional Depth": "#C0392B",
  "Purpose": "#8E44AD",
};

export default function App() {
  const [activePhase, setActivePhase] = useState(1);
  const [expandedQ, setExpandedQ] = useState(null);
  const [notes, setNotes] = useState({});

  const current = phases.find((p) => p.id === activePhase);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0E0E0E",
      color: "#F0EDE8",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #2A2A2A",
        padding: "32px 40px 24px",
        background: "linear-gradient(180deg, #141414 0%, #0E0E0E 100%)",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.25em", color: "#C8A96E", textTransform: "uppercase", marginBottom: 8, fontFamily: "Georgia, serif" }}>
            Cinematography Client Framework
          </p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: "normal", letterSpacing: "-0.02em", margin: "0 0 8px", lineHeight: 1.1 }}>
            The Overcomer Story
          </h1>
          <p style={{ color: "#888", fontSize: 14, margin: 0, fontStyle: "italic" }}>
            A guided pre-production intake framework — 5 phases, 20 questions
          </p>
        </div>
      </div>

      {/* Phase Nav */}
      <div style={{
        display: "flex",
        gap: 0,
        borderBottom: "1px solid #2A2A2A",
        overflowX: "auto",
        background: "#111",
      }}>
        {phases.map((p) => (
          <button
            key={p.id}
            onClick={() => { setActivePhase(p.id); setExpandedQ(null); }}
            style={{
              flex: "1 0 auto",
              padding: "16px 20px",
              background: activePhase === p.id ? "#1A1A1A" : "transparent",
              border: "none",
              borderBottom: activePhase === p.id ? `2px solid ${p.color}` : "2px solid transparent",
              color: activePhase === p.id ? "#F0EDE8" : "#666",
              cursor: "pointer",
              fontSize: 12,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textAlign: "center",
              transition: "all 0.2s",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span style={{ fontSize: 18, color: activePhase === p.id ? p.color : "#444" }}>{p.icon}</span>
            <span style={{ fontSize: 10 }}>{p.phase}</span>
            <span style={{ fontSize: 11, fontFamily: "Georgia", fontStyle: "italic", color: activePhase === p.id ? "#DDD" : "#555" }}>{p.title}</span>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, maxWidth: 900, margin: "0 auto", padding: "40px 24px", width: "100%" }}>

        {/* Phase Header */}
        <div style={{
          borderLeft: `3px solid ${current.color}`,
          paddingLeft: 20,
          marginBottom: 36,
        }}>
          <p style={{ fontSize: 11, letterSpacing: "0.2em", color: current.color, textTransform: "uppercase", margin: "0 0 6px" }}>
            {current.phase} — {current.title}
          </p>
          <p style={{ fontSize: 13, color: "#AAA", margin: "0 0 8px", fontStyle: "italic" }}>{current.intro}</p>
          <p style={{ fontSize: 12, color: "#666", margin: 0 }}>
            <span style={{ color: "#555" }}>Director's intent: </span>{current.purpose}
          </p>
        </div>

        {/* Questions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {current.questions.map((q) => {
            const isOpen = expandedQ === q.id;
            return (
              <div
                key={q.id}
                style={{
                  background: isOpen ? "#161616" : "#121212",
                  border: `1px solid ${isOpen ? current.color + "55" : "#222"}`,
                  borderRadius: 4,
                  overflow: "hidden",
                  transition: "all 0.2s",
                }}
              >
                <button
                  onClick={() => setExpandedQ(isOpen ? null : q.id)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    padding: "20px 24px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    textAlign: "left",
                  }}
                >
                  <span style={{
                    fontSize: 11,
                    color: current.color,
                    fontFamily: "monospace",
                    letterSpacing: "0.1em",
                    paddingTop: 2,
                    minWidth: 28,
                  }}>{q.id}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 11, color: "#777", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 6px", fontFamily: "Georgia" }}>
                      {q.label}
                    </p>
                    <p style={{ fontSize: 15, color: "#F0EDE8", margin: 0, lineHeight: 1.55, fontFamily: "Georgia" }}>
                      {q.question}
                    </p>
                  </div>
                  <span style={{ color: current.color, fontSize: 18, paddingTop: 2 }}>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div style={{ padding: "0 24px 24px 68px" }}>
                    <div style={{
                      background: "#1C1C1C",
                      border: "1px solid #2A2A2A",
                      borderRadius: 3,
                      padding: "12px 16px",
                      marginBottom: 16,
                    }}>
                      <p style={{ fontSize: 11, color: "#777", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 4px" }}>Follow-up probe</p>
                      <p style={{ fontSize: 13, color: "#C4B89A", margin: 0, fontStyle: "italic", lineHeight: 1.5 }}>{q.probe}</p>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                      {q.tags.map((tag) => (
                        <span key={tag} style={{
                          fontSize: 10,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          padding: "3px 8px",
                          border: `1px solid ${tagColors[tag] || "#444"}44`,
                          color: tagColors[tag] || "#888",
                          borderRadius: 2,
                        }}>{tag}</span>
                      ))}
                    </div>

                    <div>
                      <p style={{ fontSize: 11, color: "#555", letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 6px" }}>Interview notes</p>
                      <textarea
                        placeholder="Capture client's response here..."
                        value={notes[q.id] || ""}
                        onChange={(e) => setNotes({ ...notes, [q.id]: e.target.value })}
                        style={{
                          width: "100%",
                          background: "#0E0E0E",
                          border: "1px solid #2A2A2A",
                          borderRadius: 3,
                          color: "#DDD",
                          padding: "12px",
                          fontSize: 13,
                          fontFamily: "Georgia, serif",
                          lineHeight: 1.6,
                          resize: "vertical",
                          minHeight: 80,
                          boxSizing: "border-box",
                          outline: "none",
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Phase Navigation */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 40,
          paddingTop: 24,
          borderTop: "1px solid #1E1E1E",
        }}>
          <button
            onClick={() => setActivePhase((p) => Math.max(1, p - 1))}
            disabled={activePhase === 1}
            style={{
              background: "none",
              border: "1px solid #2A2A2A",
              color: activePhase === 1 ? "#333" : "#888",
              padding: "10px 20px",
              fontSize: 12,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: activePhase === 1 ? "default" : "pointer",
              borderRadius: 2,
            }}
          >← Previous Phase</button>

          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 11, color: "#444", letterSpacing: "0.1em", margin: 0, textTransform: "uppercase" }}>
              {activePhase} of {phases.length}
            </p>
          </div>

          <button
            onClick={() => setActivePhase((p) => Math.min(phases.length, p + 1))}
            disabled={activePhase === phases.length}
            style={{
              background: activePhase === phases.length ? "none" : current.color,
              border: `1px solid ${activePhase === phases.length ? "#2A2A2A" : current.color}`,
              color: activePhase === phases.length ? "#333" : "#0E0E0E",
              padding: "10px 20px",
              fontSize: 12,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: activePhase === phases.length ? "default" : "pointer",
              borderRadius: 2,
              fontWeight: "bold",
            }}
          >Next Phase →</button>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #1A1A1A",
        padding: "16px 40px",
        textAlign: "center",
      }}>
        <p style={{ fontSize: 11, color: "#333", letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>
          The Overcomer Story Framework · Cinematography Client Intake
        </p>
      </div>
    </div>
  );
}
