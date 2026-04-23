import FadeIn from "./FadeIn";

const tags = [
  "チラシ・フライヤー",
  "シール・ラベル",
  "名刺・ショップカード",
  "バナー制作",
  "Web制作",
  "Instagram運用",
  "LINE構築",
];

export default function Hero() {
  return (
    <section
      className="hero-grid"
      style={{
        paddingTop: "64px",
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
      }}
    >
      {/* Left column */}
      <div
        className="hero-light"
        style={{
          backgroundColor: "var(--bg)",
          padding: "5rem 4rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "2rem",
        }}
      >
        <FadeIn>
          <p
            style={{
              fontFamily: "var(--font-jost), sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              color: "var(--muted)",
              textTransform: "uppercase",
              marginBottom: "0.5rem",
            }}
          >
            Freelance Designer — 店舗・小規模事業者向け
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <h1
            style={{
              fontFamily: "var(--font-shippori), serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 1.4,
              color: "var(--ink)",
              fontWeight: 600,
            }}
          >
            見せ方を、
            <em
              style={{
                color: "var(--warm)",
                fontStyle: "italic",
                fontFamily: "var(--font-dm-serif), serif",
              }}
            >
              整える
            </em>
            デザイン。
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p
            style={{
              fontFamily: "var(--font-jost), sans-serif",
              fontSize: "1rem",
              lineHeight: 1.9,
              color: "var(--muted)",
              maxWidth: "32rem",
            }}
          >
            お店や小さな会社の"伝えたい"を、デザインの力で形にします。
            チラシ・Web・SNS・ラベルまで、発信まわりをまるごとサポート。
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginTop: "0.5rem",
            }}
          >
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-jost), sans-serif",
                  fontSize: "0.75rem",
                  color: "var(--accent)",
                  border: "1px solid var(--warm)",
                  borderRadius: "999px",
                  padding: "0.25rem 0.875rem",
                  letterSpacing: "0.04em",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Right column */}
      <div
        className="hero-dark"
        style={{
          backgroundColor: "var(--ink)",
          padding: "5rem 4rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "1.5rem",
        }}
      >
        <FadeIn delay={200}>
          <div>
            <span
              style={{
                fontFamily: "var(--font-dm-serif), serif",
                fontSize: "clamp(5rem, 12vw, 9rem)",
                color: "var(--warm)",
                lineHeight: 1,
                display: "block",
              }}
            >
              4年
            </span>
            <p
              style={{
                fontFamily: "var(--font-shippori), serif",
                fontSize: "1rem",
                color: "rgba(248,245,240,0.7)",
                lineHeight: 1.8,
                marginTop: "1.5rem",
                maxWidth: "20rem",
              }}
            >
              店舗・小規模事業者の見せ方を整えるフリーランスデザイナー
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
