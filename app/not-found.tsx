import Link from "next/link";
import type { Metadata } from "next";

/**
 * Custom not-found UI replaces Next’s default
 * “404: This page could not be found.” string that App Router
 * embeds in every page’s RSC payload. That default wording can
 * trigger Google soft-404 / “Not found (404)” on live URL tests
 * even when the real page returns HTTP 200.
 */
export const metadata: Metadata = {
  title: "Page unavailable | NoorLink",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        textAlign: "center",
        background: "#F3F5F7",
        color: "#111827",
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: "0.78rem",
          fontWeight: 800,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#FF9500",
        }}
      >
        NoorLink
      </p>
      <h1
        style={{
          margin: "12px 0 0",
          color: "#0F3D3E",
          fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
        }}
      >
        This page is unavailable
      </h1>
      <p style={{ margin: "14px 0 0", maxWidth: 420, color: "#334155", lineHeight: 1.6 }}>
        The link may be outdated, or the page was moved. Try the destinations
        directory or the homepage.
      </p>
      <p style={{ marginTop: 28, display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href="/"
          style={{
            background: "#FF9500",
            color: "#05191A",
            fontWeight: 700,
            padding: "12px 18px",
            textDecoration: "none",
          }}
        >
          Back to home
        </Link>
        <Link
          href="/destinations"
          style={{
            color: "#0F3D3E",
            fontWeight: 700,
            padding: "12px 18px",
            textDecoration: "underline",
            textUnderlineOffset: 3,
          }}
        >
          Browse destinations
        </Link>
      </p>
    </main>
  );
}
