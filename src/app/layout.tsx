import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Planetary Operations Engine · The Nature of Planetary Management, Civilizational Coordination, Resource Systems & Global Infrastructure";
const TITLE_ZH = "行星运营引擎 · 行星管理、文明协调、资源系统与全球基础设施的本质";
const DESC =
  "A civilization-scale, bilingual exploration of planetary operations — how humanity is transitioning from living on a planet to operating one. Energy, food, logistics, information, governance, climate, AI coordination, and interplanetary expansion, read as one integrated planetary operating system.";

export const metadata: Metadata = {
  metadataBase: new URL("https://planetary-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "planetary operations", "planetary management", "civilizational coordination", "global infrastructure",
    "energy grid", "food systems", "water systems", "global logistics", "supply chain", "shipping lanes",
    "internet infrastructure", "data centers", "fiber optic cables", "satellites", "planetary computation",
    "governance", "global coordination", "climate engineering", "biosphere management", "planetary boundaries",
    "AI governance", "digital twin of Earth", "smart cities", "autonomous infrastructure", "predictive logistics",
    "Mars colony", "lunar infrastructure", "asteroid mining", "interplanetary logistics", "Kardashev scale",
    "systems engineering", "infrastructure theory", "civilization theory", "planetary resilience", "Earth operating system",
    "行星运营", "行星管理", "文明协调", "全球基础设施", "能源电网", "粮食系统", "全球物流", "供应链",
    "互联网基础设施", "数据中心", "海底光缆", "卫星", "行星计算", "全球治理", "气候工程", "生物圈管理",
    "行星边界", "AI 治理", "地球数字孪生", "智慧城市", "自主基础设施", "火星殖民", "月球基础设施",
    "小行星采矿", "星际物流", "卡尔达肖夫等级", "系统工程", "文明理论", "行星韧性", "地球操作系统",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Planetary Operations Engine · 行星运营引擎" }],
    title: TITLE_EN,
    description:
      "From river civilizations to interplanetary coordination. A bilingual atlas of planetary operations — energy, food, logistics, information, governance, climate, AI, and the futures of operating Earth as one integrated system.",
    url: "https://planetary-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Civilization is becoming a planetary-scale operating system. A bilingual exploration of how humanity coordinates energy, infrastructure, information, ecology and intelligence across an entire world.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#03060f" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Sora:wght@300;400;500;600&family=IBM+Plex+Mono:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://planetary-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-space-950 text-steel-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
