import type { ReactNode } from "react";
import { Nav, Footer } from "./site";

type InfoPageProps = {
  title: string;
  subtitle: ReactNode;
  sections: { id?: string; title: string; body?: ReactNode; items?: string[] }[];
};

export function InfoPage({ title, subtitle, sections }: InfoPageProps) {
  return (
    <div style={{ minHeight: "100vh", background: "#EFF2F8" }}>
      <Nav />
      <main style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(48px, 7vw, 80px) 20px 80px", color: "#0A1F45" }}>
        <h1
          style={{
            fontFamily: "var(--font-display), system-ui, sans-serif",
            fontWeight: 600,
            fontSize: "clamp(32px, 5vw, 44px)",
            margin: 0,
          }}
        >
          {title}
        </h1>
        <p style={{ color: "#5C6979", marginTop: 8 }}>{subtitle}</p>
        <div aria-hidden style={{ width: 34, height: 4, borderRadius: 999, background: "#FF6B5E", margin: "16px 0 34px" }} />
        {sections.map((s) => (
          <section key={s.title} id={s.id} style={{ marginBottom: 28, scrollMarginTop: 112 }}>
            <h2
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
                fontWeight: 600,
                fontSize: 21,
                margin: "0 0 8px",
              }}
            >
              {s.title}
            </h2>
            <div style={{ color: "#3D4A5C", fontSize: 16, lineHeight: 1.65 }}>
              {s.body && <p>{s.body}</p>}
              {s.items && (
                <ul style={{ listStyle: "disc", paddingLeft: 24, marginTop: 8 }}>
                  {s.items.map((item) => <li key={item} style={{ marginTop: 8 }}>{item}</li>)}
                </ul>
              )}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
