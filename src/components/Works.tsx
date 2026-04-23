import FadeIn from "./FadeIn";

const works = [
  {
    title: "チラシ・フライヤー",
    desc: "新規オープン・セール・イベントなど、目的に合わせたデザイン",
  },
  {
    title: "シール・ラベル・名刺",
    desc: "商品やお店のブランドを伝える小物類のデザイン",
  },
  {
    title: "ホームページ制作",
    desc: "店舗・事業者向けのシンプルで見やすいWebサイト",
  },
  {
    title: "Instagram・LINE構築",
    desc: "SNSアカウント設計から投稿テンプレートまで一括サポート",
  },
];

export default function Works() {
  return (
    <section
      id="works"
      style={{
        backgroundColor: "var(--bg)",
        padding: "6rem 4rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <p
            style={{
              fontFamily: "var(--font-jost), sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              color: "var(--warm)",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Works
          </p>
          <h2
            style={{
              fontFamily: "var(--font-dm-serif), serif",
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              color: "var(--ink)",
              marginBottom: "3rem",
            }}
          >
            実績
          </h2>
        </FadeIn>

        {/* Feature card */}
        <FadeIn delay={100}>
          <div
            style={{
              backgroundColor: "var(--ink)",
              borderRadius: "4px",
              padding: "3rem",
              marginBottom: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-jost), sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.14em",
                color: "var(--warm)",
                textTransform: "uppercase",
              }}
            >
              Featured
            </span>
            <h3
              style={{
                fontFamily: "var(--font-shippori), serif",
                fontSize: "1.5rem",
                color: "var(--bg)",
                fontWeight: 600,
              }}
            >
              店舗・事業者向け 販促デザイン全般
            </h3>
            <p
              style={{
                fontFamily: "var(--font-jost), sans-serif",
                fontSize: "0.9rem",
                color: "rgba(248,245,240,0.6)",
                lineHeight: 1.8,
                maxWidth: "48rem",
              }}
            >
              工務店での4年間の経験をもとに、チラシ・SNS・ラベル・Web・LINEまで
              発信に必要なデザインをトータルでサポートしてきました。
            </p>
          </div>
        </FadeIn>

        {/* 2-column grid */}
        <div
          className="works-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1.5rem",
          }}
        >
          {works.map((work, i) => (
            <FadeIn key={i} delay={i * 100 + 200}>
              <div
                className="card-hover"
                style={{
                  border: "1px solid var(--line)",
                  borderRadius: "4px",
                  padding: "2rem",
                  height: "100%",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-shippori), serif",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {work.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-jost), sans-serif",
                    fontSize: "0.875rem",
                    color: "var(--muted)",
                    lineHeight: 1.7,
                  }}
                >
                  {work.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
