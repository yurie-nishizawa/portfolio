import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--line)",
        padding: "8rem 4rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        <FadeIn>
          <h2
            style={{
              fontFamily: "var(--font-dm-serif), serif",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "var(--ink)",
              marginBottom: "1.5rem",
              lineHeight: 1.2,
            }}
          >
            Let&apos;s work together.
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <p
            style={{
              fontFamily: "var(--font-shippori), serif",
              fontSize: "1rem",
              color: "var(--muted)",
              lineHeight: 1.8,
              marginBottom: "3rem",
            }}
          >
            お仕事のご依頼・ご相談はお気軽にどうぞ。
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <a
            href="mailto:your@email.com"
            className="btn-contact"
            style={{
              display: "inline-block",
              fontFamily: "var(--font-jost), sans-serif",
              fontSize: "0.9rem",
              letterSpacing: "0.1em",
              color: "var(--bg)",
              backgroundColor: "var(--ink)",
              borderRadius: "2px",
              padding: "1rem 3rem",
              textDecoration: "none",
            }}
          >
            お問い合わせ
          </a>
        </FadeIn>
      </div>

      <FadeIn delay={300}>
        <p
          style={{
            fontFamily: "var(--font-jost), sans-serif",
            fontSize: "0.75rem",
            color: "var(--muted)",
            marginTop: "6rem",
            letterSpacing: "0.08em",
          }}
        >
          © {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
      </FadeIn>
    </section>
  );
}
