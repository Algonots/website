import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { engagement, type Rich } from "@/content/site";

export const metadata: Metadata = {
  title: "Engagement",
  description: `${engagement.title} ${engagement.sub}`,
};

function RichText({ value }: { value: Rich }) {
  const inner = value.href ? (
    <Link href={value.href} className="hit">
      {value.text}
    </Link>
  ) : (
    value.text
  );
  return value.confirm ? <span className="tbc">{inner}</span> : <>{inner}</>;
}

export default function EngagementPage() {
  return (
    <div className="escreen">
      <SiteHeader current="engagement" />
      <main className="container eng">
        <div className="eng__top">
          <div className="eng__intro">
            <p className="label">{engagement.label}</p>
            <h1 className="eng__h1">{engagement.title}</h1>
            <p className="eng__sub">{engagement.sub}</p>
          </div>
          <div className="eng__grid">
            {engagement.models.map((m) => (
              <section key={m.n} className="ecard" aria-labelledby={`model-${m.n}`}>
                <p className="ecard__n">{m.n}</p>
                <h2 id={`model-${m.n}`} className="ecard__title">
                  {m.title}
                </h2>
                <p className="ecard__what">{m.what}</p>
                <dl>
                  <div>
                    <dt>Good for</dt>
                    <dd>
                      <RichText value={m.goodFor} />
                    </dd>
                  </div>
                  <div>
                    <dt>How it works</dt>
                    <dd>
                      <RichText value={m.how} />
                    </dd>
                  </div>
                  <div>
                    <dt>Example</dt>
                    <dd>
                      <RichText value={m.example} />
                    </dd>
                  </div>
                </dl>
              </section>
            ))}
          </div>
        </div>
        <div className="eng__cta">
          <p>{engagement.cta.text}</p>
          <Link href={engagement.cta.href} className="btn-primary">
            {engagement.cta.label}
            <Arrow />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
