"use client";

export default function Nav() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "var(--bg)",
        borderBottom: "1px solid var(--line)",
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-dm-serif), serif",
          fontSize: "1.25rem",
          color: "var(--ink)",
          letterSpacing: "0.05em",
        }}
      >
        Portfolio
      </span>

      <ul
        style={{
          display: "flex",
          gap: "2rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {[
          { label: "サービス", id: "skills" },
          { label: "経歴", id: "career" },
          { label: "実績", id: "works" },
          { label: "お問い合わせ", id: "contact" },
        ].map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleScroll(item.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--font-jost), sans-serif",
                fontSize: "0.875rem",
                color: "var(--muted)",
                letterSpacing: "0.04em",
                padding: 0,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--ink)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--muted)")
              }
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
