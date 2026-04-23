import FadeIn from "./FadeIn";

const design = [
  { title: "チラシ・フライヤー", desc: "イベント告知・販促・季節のご案内など" },
  { title: "シール・ラベル", desc: "商品ラベル・ショップシール・パッケージデザイン" },
  { title: "名刺・ショップカード", desc: "ブランドイメージに合った名刺・カード制作" },
];

const web = [
  { title: "ホームページ制作", desc: "店舗・事業者向けのシンプルで伝わるWebサイト" },
  { title: "Instagram運用", desc: "投稿画像制作・フィード設計・運用サポート" },
  { title: "LINE構築", desc: "公式LINEアカウントの開設・配信設計・運用" },
];

function ServiceCard({
  title,
  desc,
  wide,
}: {
  title: string;
  desc: string;
  wide?: boolean;
}) {
  return (
    <div
      className="card-hover"
      style={{
        gridColumn: wide ? "1 / -1" : undefined,
        border: "1px solid var(--line)",
        borderRadius: "4px",
        padding: "2rem",
        backgroundColor: "var(--bg)",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-shippori), serif",
          fontSize: "1.1rem",
          fontWeight: 600,
          color: "var(--ink)",
          marginBottom: "0.5rem",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-jost), sans-serif",
          fontSize: "0.875rem",
          color: "var(--muted)",
          lineHeight: 1.7,
        }}
      >
        {desc}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="skills"
      style={{
        backgroundColor: "var(--bg)",
        padding: "6rem 4rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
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
          Services
        </p>
        <h2
          style={{
            fontFamily: "var(--font-dm-serif), serif",
            fontSize: "clamp(2rem, 4vw, 2.75rem)",
            color: "var(--ink)",
            marginBottom: "3rem",
          }}
        >
          できること
        </h2>
      </FadeIn>

      <FadeIn delay={100}>
        <p
          style={{
            fontFamily: "var(--font-shippori), serif",
            fontSize: "0.875rem",
            color: "var(--muted)",
            letterSpacing: "0.06em",
            marginBottom: "1.25rem",
          }}
        >
          デザイン制作
        </p>
        <div
          className="services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1rem",
            marginBottom: "2.5rem",
          }}
        >
          {design.map((s, i) => (
            <ServiceCard key={i} title={s.title} desc={s.desc} />
          ))}
          <ServiceCard
            title="バナー・画像制作"
            desc="Web広告・SNS用バナー・販促イメージ素材など、幅広い画像制作に対応"
            wide
          />
        </div>
      </FadeIn>

      <FadeIn delay={200}>
        <p
          style={{
            fontFamily: "var(--font-shippori), serif",
            fontSize: "0.875rem",
            color: "var(--muted)",
            letterSpacing: "0.06em",
            marginBottom: "1.25rem",
          }}
        >
          Web・発信サポート
        </p>
        <div
          className="services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1rem",
          }}
        >
          {web.map((s, i) => (
            <ServiceCard key={i} title={s.title} desc={s.desc} />
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
