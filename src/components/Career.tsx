import FadeIn from "./FadeIn";

const timeline = [
  {
    period: "〜4年前",
    role: "工務店 広報担当",
    type: "正社員・4年間",
    items: [
      "チラシ・印刷物のデザイン・制作",
      "Instagramアカウントの運用・投稿制作",
      "公式LINEアカウントの構築・運用",
      "イベント・展示会のプロモーション企画",
      "ブランドイメージの統一・管理",
    ],
  },
  {
    period: "現在",
    role: "フリーランス デザイナー",
    type: "在宅・独立後",
    items: [
      "店舗・小規模事業者向けのチラシ・販促物制作",
      "シール・ラベル・名刺・ショップカードのデザイン",
      "バナー・SNS投稿画像の制作",
      "ホームページ制作（対応範囲を拡大中）",
      "Instagram運用・公式LINE構築サポート",
    ],
  },
];

export default function Career() {
  return (
    <section
      id="career"
      style={{
        backgroundColor: "var(--ink)",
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
            Career
          </p>
          <h2
            style={{
              fontFamily: "var(--font-dm-serif), serif",
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              color: "var(--bg)",
              marginBottom: "4rem",
            }}
          >
            経歴
          </h2>
        </FadeIn>

        <div
          className="career-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
          }}
        >
          {timeline.map((item, i) => (
            <FadeIn key={i} delay={i * 150}>
              <div
                style={{
                  borderLeft: "2px solid var(--warm)",
                  paddingLeft: "2rem",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-jost), sans-serif",
                    fontSize: "0.75rem",
                    color: "var(--warm)",
                    letterSpacing: "0.1em",
                    marginBottom: "0.5rem",
                    textTransform: "uppercase",
                  }}
                >
                  {item.period}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-shippori), serif",
                    fontSize: "1.25rem",
                    color: "var(--bg)",
                    fontWeight: 600,
                    marginBottom: "0.25rem",
                  }}
                >
                  {item.role}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-jost), sans-serif",
                    fontSize: "0.8rem",
                    color: "rgba(248,245,240,0.4)",
                    marginBottom: "1.5rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  {item.type}
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                  }}
                >
                  {item.items.map((task, j) => (
                    <li
                      key={j}
                      style={{
                        fontFamily: "var(--font-jost), sans-serif",
                        fontSize: "0.9rem",
                        color: "rgba(248,245,240,0.7)",
                        lineHeight: 1.6,
                        paddingLeft: "1rem",
                        position: "relative",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          color: "var(--warm)",
                        }}
                      >
                        —
                      </span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
