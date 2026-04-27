import { useState } from "react";
import { PRACTICE_MODULES } from "./data.js";
import { useMediaQuery, MOBILE_QUERY } from "./useMediaQuery.js";

export function PracticePage() {
  const [filter, setFilter] = useState("all");
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const filtered = PRACTICE_MODULES.filter((m) => {
    if (filter === "all") return true;
    return m.tier.toLowerCase() === filter;
  });

  return (
    <main className="page">
      <section style={{ padding: "80px 0 40px" }}>
        <div className="container">
          <div className="gold-rule" style={{ marginBottom: 32 }}>
            <span
              className="mono"
              style={{ letterSpacing: "0.2em", textTransform: "uppercase" }}
            >
              The Practice Suite
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr",
              gap: isMobile ? 24 : 80,
              alignItems: "end",
              marginBottom: isMobile ? 32 : 60,
            }}
          >
            <h1 className="display-lg" style={{ margin: 0 }}>
              五套訓練。
              <br />
              一條
              <span className="display-italic" style={{ color: "var(--gold)" }}>
                登頂
              </span>
              之路。
            </h1>
            <p className="body-lg">
              從 Apprentice 到 High
              Roller，每一套訓練都對應職業玩家進階路線中的某一段。
              依序解鎖，或挑你最弱的那一塊先補。
            </p>
          </div>

          <div
            className="row"
            style={{
              borderTop: "1px solid var(--line-muted)",
              borderBottom: "1px solid var(--line-muted)",
              padding: "20px 0",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div className="row" style={{ gap: isMobile ? 14 : 28, flexWrap: "wrap" }}>
              <span className="mono" style={{ color: "var(--muted)" }}>
                方案：
              </span>
              {[
                { id: "all", l: "全部" },
                { id: "free", l: "Free" },
                { id: "pro", l: "Pro" },
                { id: "master", l: "Master" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className="nav-link"
                  style={{
                    color:
                      filter === f.id ? "var(--gold)" : "var(--ivory-soft)",
                    fontFamily: "var(--mono)",
                    fontSize: 12,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  {f.l}
                </button>
              ))}
            </div>
            <span className="mono" style={{ color: "var(--muted)" }}>
              {filtered.length} / {PRACTICE_MODULES.length} 個模組
            </span>
          </div>
        </div>
      </section>

      <section style={{ padding: "40px 0 120px" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
              gap: isMobile ? 16 : 24,
            }}
          >
            {filtered.map((m, i) => (
              <ModuleCard key={m.id} m={m} idx={i} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function ModuleCard({ m }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={() => {
        location.hash = "#/practice/" + m.id;
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        padding: "40px",
        background: hover ? "var(--bg-elev)" : "var(--bg-card)",
        border:
          "1px solid " + (hover ? "var(--line-strong)" : "var(--line-muted)"),
        borderRadius: "var(--r-lg)",
        cursor: "pointer",
        transition: "all 0.3s ease",
        overflow: "hidden",
        minHeight: 380,
      }}
    >
      <div
        className="row"
        style={{ justifyContent: "space-between", marginBottom: 24 }}
      >
        <span
          className="mono"
          style={{
            color: "var(--gold)",
            fontSize: 13,
            fontStyle: "italic",
            fontFamily: "var(--display)",
            letterSpacing: 0,
          }}
        >
          № {m.number}
        </span>
        <span
          className="chip"
          style={{
            color: m.tier === "Free" ? "var(--muted)" : "var(--gold)",
            borderColor:
              m.tier === "Free" ? "var(--line-muted)" : "var(--line)",
          }}
        >
          {m.tier === "Free"
            ? "免費"
            : m.tier === "Pro"
              ? "Pro 訂閱"
              : "Master 訂閱"}
        </span>
      </div>

      <div className="display-md" style={{ fontSize: 36, marginBottom: 6 }}>
        {m.title}
      </div>
      <div className="mono" style={{ color: "var(--muted)", marginBottom: 24 }}>
        {m.titleEn}
      </div>

      <p className="body" style={{ minHeight: 72 }}>
        {m.description}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
          marginTop: 32,
          paddingTop: 24,
          borderTop: "1px solid var(--line-muted)",
        }}
      ></div>

      <div
        className="row"
        style={{
          justifyContent: "space-between",
          marginTop: 32,
          paddingTop: 20,
          borderTop: "1px solid var(--line-muted)",
        }}
      >
        <span className="mono" style={{ color: "var(--muted)" }}>
          {m.sessions}
        </span>
        <span
          style={{
            color: hover ? "var(--gold)" : "var(--ivory-soft)",
            fontFamily: "var(--display)",
            fontSize: 18,
            fontStyle: "italic",
            transition: "all 0.3s",
            transform: hover ? "translateX(4px)" : "none",
            display: "inline-block",
          }}
        >
          進入訓練 →
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: -40,
          right: -40,
          width: 120,
          height: 120,
          border: "1px solid " + m.color,
          borderRadius: "50%",
          opacity: hover ? 0.4 : 0.15,
          transition: "opacity 0.3s",
        }}
      />
    </div>
  );
}
