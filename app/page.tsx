import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import Arrow from "@/components/Arrow";
import SiteHeader from "@/components/SiteHeader";
import { countLine, home, nowBuilding, projects } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: home.title },
  // Page-level openGraph replaces the layout's, so repeat the shared fields.
  openGraph: {
    type: "website",
    siteName: "Algonots",
    locale: "en_IN",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "Algonots" }],
    title: home.headline.join(" "),
    description: home.share,
  },
};

// Six rows scroll at slightly different speeds; one name per row lights up in turn.
const ROW_SECONDS = [96, 120, 104, 128, 100, 116];
const LIT_INDEX = [2, 6, 0, 9, 4, 12];

function Wall() {
  return (
    <div className="wall" aria-hidden="true">
      {ROW_SECONDS.map((seconds, r) => {
        const start = (r * 5) % projects.length;
        const order = [...projects.slice(start), ...projects.slice(0, start)];
        return (
          <div
            key={r}
            className={r % 2 ? "wrow wrow--rev" : "wrow"}
            style={{ "--d": `${seconds}s` } as React.CSSProperties}
          >
            {[0, 1].map((copy) =>
              order.map((p, k) => {
                const lit = copy === 0 && k === LIT_INDEX[r];
                return (
                  <Link
                    key={`${copy}-${p.id}`}
                    href={`/work/${p.id}`}
                    tabIndex={-1}
                    prefetch={false}
                    className={lit ? "wname wname--lit" : "wname"}
                    style={lit ? { animationDelay: `${r * 1.5}s` } : undefined}
                  >
                    {p.name}
                  </Link>
                );
              }),
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  return (
    <div className="home">
      <SiteHeader current="home" />
      <main className="home__main">
        <Wall />
        <div className="container home__pad">
          <div className="card">
            <p className="label">{home.label}</p>
            <h1 className="home__h1">
              {home.headline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="home__lead">{home.lead}</p>
            <ul className="caps services" aria-label="What we do">
              {home.services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="home__actions">
              <Link href={home.primary.href} className="btn-primary">
                {home.primary.label}
                <Arrow />
              </Link>
              <Link href={home.secondary.href} className="home__more">
                {home.secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <div className="strip">
        <div className="container strip__inner">
          <p className="strip__now">
            <span className="pulse" aria-hidden="true" />
            Now building:
            {nowBuilding.map((p, i) => (
              <Fragment key={p.id}>
                {i > 0 && " · "}
                <Link href={`/work/${p.id}`} className="hit">
                  {p.name}
                </Link>
              </Fragment>
            ))}
          </p>
          <p>{countLine}</p>
        </div>
      </div>
    </div>
  );
}
