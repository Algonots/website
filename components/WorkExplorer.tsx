"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { countLine, projects, work, type Project, type Tag } from "@/content/site";

type FilterKey = "all" | Tag;

const pad = (n: number) => String(n).padStart(2, "0");
const inFilter = (p: Project, f: FilterKey) => f === "all" || p.tags.includes(f);
const idFromPath = (path: string | null) => path?.match(/^\/work\/([^/?#]+)/)?.[1];

const STATUS_NAME = { live: "live", progress: "in progress", delivered: "delivered" };
const PILL_TEXT = { live: "Live", progress: "In progress", delivered: "Delivered" };

export default function WorkExplorer() {
  const pathname = usePathname();
  const [filter, setFilter] = useState<FilterKey>("all");
  const detailRef = useRef<HTMLElement>(null);
  const indexRef = useRef<HTMLElement>(null);

  const visible = projects.filter((p) => inFilter(p, filter));
  const urlId = idFromPath(pathname);
  const selected = visible.find((p) => p.id === urlId) ?? visible[0];
  const index = visible.indexOf(selected);
  const prev = visible[(index - 1 + visible.length) % visible.length];
  const next = visible[(index + 1) % visible.length];

  function go(id: string) {
    // Next.js keeps usePathname in sync with pushState, so the URL drives the selection.
    window.history.pushState(null, "", `/work/${id}`);
    const el = detailRef.current;
    if (!el) return;
    if (window.matchMedia("(max-width: 900px)").matches) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" }));
    } else {
      el.scrollTop = 0;
    }
  }

  function pickFilter(key: FilterKey) {
    setFilter(key);
    const nextVisible = projects.filter((p) => inFilter(p, key));
    if (!nextVisible.some((p) => p.id === urlId)) {
      window.history.replaceState(null, "", `/work/${nextVisible[0].id}`);
    }
  }

  return (
    <>
      <div className="container work__head">
        <div className="work__titles">
          <p className="label">{countLine}</p>
          <h1 className="work__h1">{work.title}</h1>
          <p className="work__intro">{work.intro}</p>
        </div>
        <div className="filters">
          <span id="filters-label" className="filters__label">
            {work.filterLabel}
          </span>
          <div role="group" aria-labelledby="filters-label" className="filters__row">
            {work.filters.map((f) => (
              <button
                key={f.key}
                type="button"
                className="filter"
                aria-pressed={filter === f.key}
                onClick={() => pickFilter(f.key)}
              >
                {f.label}{" "}
                <span className="filter__count">{projects.filter((p) => inFilter(p, f.key)).length}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container wgrid">
        <nav className="windex" aria-label="Projects" ref={indexRef}>
          {visible.map((p) => {
            const st = p.status;
            const on = p.id === selected.id;
            return (
              <button
                key={p.id}
                type="button"
                className="ibtn"
                aria-pressed={on}
                aria-controls="detail"
                onClick={() => go(p.id)}
              >
                <span className="ibtn__n" aria-hidden="true">
                  {pad(projects.indexOf(p) + 1)}
                </span>{" "}
                <span className="ibtn__name">{p.name}</span>{" "}
                <span role="img" aria-label={STATUS_NAME[st]} className={`sdot sdot--${st}`} />
              </button>
            );
          })}
        </nav>

        <article id="detail" ref={detailRef} className="wdetail">
          <ProjectDetail
            key={selected.id}
            project={selected}
            position={`${pad(index + 1)} / ${pad(visible.length)}`}
            prev={prev}
            next={next}
            onGo={go}
            onList={() => {
              const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              indexRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
              indexRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
            }}
          />
        </article>
      </div>
    </>
  );
}

function ProjectDetail({
  project: p,
  position,
  prev,
  next,
  onGo,
  onList,
}: {
  project: Project;
  position: string;
  prev: Project;
  next: Project;
  onGo: (id: string) => void;
  onList: () => void;
}) {
  const st = p.status;
  const meta = (
    [
      ["Client", p.client],
      ["Place", p.place],
      ["Timeline", p.timeline],
      ["Type", p.type],
    ] as const
  ).filter(([, v]) => v);

  return (
    <div className="detail">
      <div className="cover">
        <div className="cover__top">
          <span className="cover__pos">{position}</span>
          <span className={`pill pill--${st}`}>{PILL_TEXT[st]}</span>
        </div>
        <h2 className="cover__name">{p.name}</h2>
      </div>

      <div className="lead-row">
        <p className="lead">{p.line}</p>
        {p.stat && (
          <div className="stat">
            <span className="stat__value">{p.stat.value}</span>
            <span className="stat__label">{p.stat.label}</span>
          </div>
        )}
      </div>

      {(meta.length > 0 || p.team) && (
        <dl className="meta">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          {p.team && (
            <div className="meta__wide">
              <dt>Team</dt>
              <dd>{p.team}</dd>
            </div>
          )}
        </dl>
      )}

      <div>
        <h3 className="block__title">{work.didLabel}</h3>
        <ol className="did">
          {p.did.map((item, i) => (
            <li key={item}>
              <span className="did__n">{pad(i + 1)}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>

      {p.result && <p className="result">{p.result}</p>}

      {p.link && (
        <div className="tail">
          <a href={p.link.href} className="ext-link" target="_blank" rel="noopener noreferrer">
            {p.link.text} ↗
          </a>
        </div>
      )}

      <div className="pager">
        <button type="button" onClick={() => onGo(prev.id)}>
          <span aria-hidden="true">←</span>
          {prev.name}
        </button>
        <button type="button" className="pager__next" onClick={() => onGo(next.id)}>
          {next.name}
          <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="pager__list" onClick={onList}>
          <span aria-hidden="true">↑</span>
          All projects
        </button>
      </div>
    </div>
  );
}
