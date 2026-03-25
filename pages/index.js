import { useState, useRef } from "react";

const EXISTING_TITLES = [
  "The Lifelong Effect of Not Being Loved as a Child Growing Up",
  "If you're ambitious but lazy, please watch this video…",
  "The Psychology of People Who Cry Easily (It's Not Weakness)",
  "The Psychology of People Who Love Staying at Home",
  "The Psychology Of People Who Are Tired Of Existing Right Now",
  "If You Have Too Many Interests, You Have The 'Synoptic Mind'",
  "If You Have Few or No Friends, You Probably Have These 5 Rare Traits",
  "The Psychology of People Who Have Endured Too Much Trauma",
  "When Someone Stops Valuing You, Just Do This…",
  "10 WEIRD HABITS That Prove You Have an EXTREMELY HIGH IQ",
  "Highly Intelligent Women Have These 10 Strange Habits",
  "The Psychology of People Who Go Quiet When They're Hurt",
  "The Psychology of People Who Are Deep Thinkers",
  "The Highest Levels of Thinking Explained",
  "6 Signs You're Too Smart For Most People To Deal With",
  "The Psychology of the Self-Sufficient Introvert",
  "Psychology of People Who Always Stay Up Late",
  "5 BOUNDARIES That Make You Impossible to Manipulate",
];

const CATEGORIES = [
  "Relationship with Self - Burnout",
  "Relationship with Self - Productivity",
  "Relationship with Self - You are smart",
  "Relationship with Self - Want to be alone",
  "Relationship with Self - Comfort needed",
  "Relationship with Others - Hurt",
  "Relationship with Others - Empathy",
  "Relationship with Others - No friends",
  "Relationship with Others - Staying Home",
  "Relationship with Others - Self Value",
  "Relationship with Parents - Childhood Experience",
];

const CTA = `You don't need more coping skills. You need a System Restore. Submit your case for forensic analysis: https://forms.gle/PeAMqvK3AE6k9fAp8`;

const TABS = ["🔍 Find X100 Videos", "🎯 Next Topics", "📝 Write Script"];

async function callAgent(system, user) {
  const res = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system, user }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.text;
}

export default function App() {
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [foundVideos, setFoundVideos] = useState([]);
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [script, setScript] = useState(null);
  const scriptRef = useRef(null);

  const parseJSON = (raw) => {
    try {
      return JSON.parse(raw.replace(/```json|```/g, "").trim());
    } catch {
      return [];
    }
  };

  const findVideos = async () => {
    setLoading(true);
    setFoundVideos([]);
    setLoadingMsg("Searching viral psychology videos...");
    try {
      const text = await callAgent(
        `You are a YouTube research agent. Search for high-performing psychology videos.
Return ONLY a JSON array (no markdown) of 6 objects with:
title, thumbnailText, channel, subscribers, url, topComment, category, whyItWorks
Categories must be one of: ${CATEGORIES.join(", ")}`,
        `Find viral psychology YouTube videos NOT in this list: ${EXISTING_TITLES.join("; ")}
Pattern: "The Psychology of People Who [emotional state]" — high engagement, comments like "this is me"
Topics: feeling unseen, overthinking, emotional exhaustion, people-pleasing, avoidant attachment, inner child, high sensitivity
Return JSON array of 6 videos.`
      );
      setFoundVideos(parseJSON(text));
    } catch (e) {
      setFoundVideos([{ title: "Error — try again", topComment: e.message }]);
    }
    setLoading(false);
  };

  const pickTopics = async () => {
    setLoading(true);
    setTopics([]);
    setLoadingMsg("Finding untapped topics...");
    try {
      const text = await callAgent(
        `You are a YouTube content strategist for a psychology channel.
Return ONLY a JSON array (no markdown) of 5 objects with:
title, thumbnailText, category, hook, whyNow`,
        `Channel: "Why I Feel This Way Lab" — psychology for people who feel emotionally stuck.
CTA: "${CTA}"
Already covered: ${EXISTING_TITLES.join("; ")}
Find 5 high-potential NEW topics:
1. Follow "Psychology of People Who [state]" pattern
2. Target people in/considering therapy aged 25-40
3. Not covered above
4. Strong "this is me" identity hook
5. Trending in mental health right now
Return JSON array.`
      );
      setTopics(parseJSON(text));
    } catch (e) {
      setTopics([{ title: "Error — try again", hook: e.message }]);
    }
    setLoading(false);
  };

  const writeScript = async (topic) => {
    setSelectedTopic(topic);
    setScript(null);
    setLoading(true);
    setLoadingMsg("Writing your hook...");
    try {
      const text = await callAgent(
        `You are a scriptwriter for "Why I Feel This Way Lab."
Write a full script in this structure — no preamble:
[HOOK - 0:00-0:30]
[REFRAME - 0:30-3:00]
[WHY IT PERSISTS - 3:00-5:30]
[THE FORENSIC ANGLE - 5:30-6:30]
[CTA - 6:30-7:00]`,
        `Write a 7-minute script for:
Title: ${topic.title}
Thumbnail: "${topic.thumbnailText || topic.hook}"
Category: ${topic.category}

Rules:
- HOOK: open with a sentence the viewer has heard their whole life. Gut punch.
- Tone: Direct, validating, slightly provocative. Brilliant friend who knows psychology.
- NO therapy-speak. NO "in today's video."
- End with exactly: "${CTA}"
- ~900 words`
      );
      setScript(text);
      setTimeout(() => scriptRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e) {
      setScript("Error: " + e.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e8e4dd", fontFamily: "Georgia, serif" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #1e1e2e", padding: "24px 32px 20px", background: "linear-gradient(180deg,#0d0d1a,#0a0a0f)" }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#5a5a7a", textTransform: "uppercase", marginBottom: 6 }}>
          Why I Feel This Way Lab
        </div>
        <div style={{ fontSize: 22, color: "#e8e4dd" }}>YouTube Content Agent</div>
        <div style={{ fontSize: 13, color: "#4a4a6a", marginTop: 4 }}>Find → Analyze → Script → Ship</div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #1e1e2e", padding: "0 32px" }}>
        {TABS.map((t, i) => (
          <button key={i} onClick={() => setTab(i)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "16px 20px 14px", color: tab === i ? "#c8b8f8" : "#4a4a6a", fontSize: 13, fontFamily: "Georgia,serif", borderBottom: tab === i ? "2px solid #c8b8f8" : "2px solid transparent" }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding: 32, maxWidth: 820 }}>

        {/* TAB 1 */}
        {tab === 0 && (
          <div>
            <p style={{ color: "#6a6a8a", fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>
              Searches the web for viral psychology videos matching your X100 pattern — ones that make people say <em style={{ color: "#c8b8f8" }}>"this is me."</em>
            </p>
            <Btn onClick={findVideos} loading={loading} label="🔍 Find New X100 Videos" loadingMsg={loadingMsg} />
            {foundVideos.length > 0 && (
              <div style={{ marginTop: 32 }}>
                <Label text={`Found ${foundVideos.length} Videos`} />
                {foundVideos.map((v, i) => (
                  <Card key={i}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15, color: "#e8e4dd", marginBottom: 6, lineHeight: 1.4 }}>{v.title}</div>
                        {v.thumbnailText && <div style={{ fontSize: 12, color: "#c8b8f8", fontStyle: "italic", marginBottom: 8 }}>Thumbnail: "{v.thumbnailText}"</div>}
                        <div style={{ fontSize: 12, color: "#4a4a6a" }}>{v.channel} · {v.subscribers}</div>
                      </div>
                      {v.category && <Tag text={v.category?.split(" - ")[1] || v.category} />}
                    </div>
                    {v.topComment && <Comment text={v.topComment} />}
                    {v.whyItWorks && <div style={{ marginTop: 8, fontSize: 12, color: "#5a7a5a" }}>✦ {v.whyItWorks}</div>}
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2 */}
        {tab === 1 && (
          <div>
            <p style={{ color: "#6a6a8a", fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>
              Finds the 5 highest-potential topics you haven't covered yet, based on your existing 18 videos and current trends.
            </p>
            <Btn onClick={pickTopics} loading={loading} label="🎯 Find My Next 5 Topics" loadingMsg={loadingMsg} />
            {topics.length > 0 && (
              <div style={{ marginTop: 32 }}>
                <Label text="Recommended Topics — Click to Write Script" />
                {topics.map((t, i) => (
                  <Card key={i} onClick={() => { setTab(2); setTimeout(() => writeScript(t), 100); }} clickable>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15, color: "#e8e4dd", marginBottom: 6, lineHeight: 1.4 }}>{t.title}</div>
                        {t.thumbnailText && <div style={{ fontSize: 12, color: "#c8b8f8", fontStyle: "italic", marginBottom: 6 }}>Thumbnail: "{t.thumbnailText}"</div>}
                        {t.hook && <div style={{ fontSize: 12, color: "#8a8a6a", fontStyle: "italic" }}>Hook: "{t.hook}"</div>}
                        {t.whyNow && <div style={{ fontSize: 12, color: "#5a7a5a", marginTop: 8 }}>✦ {t.whyNow}</div>}
                      </div>
                      {t.category && <Tag text={t.category?.split(" - ")[1] || t.category} />}
                    </div>
                    <div style={{ marginTop: 10, fontSize: 12, color: "#3a3a5a" }}>Click to write script →</div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3 */}
        {tab === 2 && (
          <div>
            <p style={{ color: "#6a6a8a", fontSize: 14, marginBottom: 16, lineHeight: 1.6 }}>
              Enter a topic or click from Tab 2 to auto-fill.
            </p>
            <TopicForm onSubmit={writeScript} loading={loading} loadingMsg={loadingMsg} prefilled={selectedTopic} />
            {script && (
              <div ref={scriptRef} style={{ marginTop: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <Label text={`Script — ${selectedTopic?.title || ""}`} />
                  <button onClick={() => navigator.clipboard.writeText(script)}
                    style={{ background: "#1a1a2e", border: "1px solid #2a2a4a", color: "#c8b8f8", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "Georgia,serif" }}>
                    Copy Script
                  </button>
                </div>
                <div style={{ background: "#0d0d1a", border: "1px solid #1e1e2e", borderRadius: 8, padding: 24, fontSize: 14, lineHeight: 1.9, color: "#c8c4bc", whiteSpace: "pre-wrap" }}>
                  {script}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function TopicForm({ onSubmit, loading, loadingMsg, prefilled }) {
  const [title, setTitle] = useState(prefilled?.title || "");
  const [thumb, setThumb] = useState(prefilled?.thumbnailText || prefilled?.hook || "");
  const [cat, setCat] = useState(prefilled?.category || "");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Input value={title} onChange={setTitle} placeholder="Video title (e.g. The Psychology of People Who Shut Down When Overwhelmed)" />
      <Input value={thumb} onChange={setThumb} placeholder='Thumbnail text (short phrase viewer has heard their whole life)' />
      <Input value={cat} onChange={setCat} placeholder="Category (e.g. Relationship with Self - Burnout)" />
      <Btn onClick={() => onSubmit({ title, thumbnailText: thumb, category: cat })} loading={loading} disabled={!title} label="📝 Write Full Script" loadingMsg={loadingMsg} />
    </div>
  );
}

function Btn({ onClick, loading, disabled, label, loadingMsg }) {
  const off = loading || disabled;
  return (
    <button onClick={onClick} disabled={off} style={{ background: off ? "#1a1a2e" : "linear-gradient(135deg,#2a1a4e,#3a2a6e)", border: `1px solid ${off ? "#2a2a3e" : "#5a4a8e"}`, color: off ? "#3a3a5a" : "#d8c8ff", padding: "14px 28px", borderRadius: 8, cursor: off ? "not-allowed" : "pointer", fontSize: 14, fontFamily: "Georgia,serif" }}>
      {loading ? loadingMsg : label}
    </button>
  );
}

function Card({ children, onClick, clickable }) {
  return (
    <div onClick={onClick} style={{ background: "#0d0d1a", border: "1px solid #1e1e2e", borderRadius: 8, padding: "18px 20px", marginBottom: 12, cursor: clickable ? "pointer" : "default" }}>
      {children}
    </div>
  );
}

function Tag({ text }) {
  return <div style={{ fontSize: 11, color: "#8a6aaa", background: "#1a1a2e", padding: "4px 10px", borderRadius: 4, whiteSpace: "nowrap" }}>{text}</div>;
}

function Comment({ text }) {
  return <div style={{ marginTop: 12, padding: "10px 14px", background: "#080810", borderRadius: 6, fontSize: 12, color: "#6a6a8a", lineHeight: 1.5, borderLeft: "2px solid #2a2a4a" }}>💬 {text}</div>;
}

function Label({ text }) {
  return <div style={{ fontSize: 11, letterSpacing: 3, color: "#5a5a7a", textTransform: "uppercase", marginBottom: 16 }}>{text}</div>;
}

function Input({ value, onChange, placeholder }) {
  return (
    <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      style={{ background: "#0d0d1a", border: "1px solid #2a2a4a", borderRadius: 8, padding: "12px 16px", color: "#e8e4dd", fontSize: 14, fontFamily: "Georgia,serif", outline: "none", width: "100%", boxSizing: "border-box" }} />
  );
}
