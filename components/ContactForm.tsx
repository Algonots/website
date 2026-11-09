"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { connect } from "@/content/site";
import { checkEnquiry, LIMITS, type Enquiry } from "@/lib/contact";
import Arrow from "./Arrow";

const f = connect.form;

const EMPTY: Enquiry = { idea: "", who: null, stage: null, when: null, source: null, name: "", email: "" };

type ChoiceKey = "who" | "stage" | "when" | "source";

export default function ContactForm() {
  const [data, setData] = useState<Enquiry>(EMPTY);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [trap, setTrap] = useState("");

  const set = (patch: Partial<Enquiry>) => {
    setData((d) => ({ ...d, ...patch }));
    setError("");
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const problem = checkEnquiry(data);
    if (problem) {
      setError(f.errors[problem]);
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: trap }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSent(true);
    } catch {
      setError(f.errors.send);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    const first = data.name.trim().split(/\s+/)[0] || "friend";
    return (
      <div role="status" className="thanks">
        <p className="label">{connect.thanks.label}</p>
        <h2>{connect.thanks.title(first)}</h2>
        <p>{connect.thanks.body(data.email.trim())}</p>
        <div className="thanks__actions">
          <Link href="/work" className="thanks__work">
            See the work
          </Link>
          <button
            type="button"
            className="thanks__again"
            onClick={() => {
              setData(EMPTY);
              setSent(false);
            }}
          >
            {connect.thanks.again}
          </button>
        </div>
      </div>
    );
  }

  const choices = (key: ChoiceKey, label: React.ReactNode, options: string[]) => (
    <fieldset className="fieldset">
      <legend>{label}</legend>
      <div className="chips">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className="chip"
            aria-pressed={data[key] === o}
            onClick={() => set({ [key]: data[key] === o ? null : o })}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label className="field">
        <span className="field__label">{f.idea.label}</span>
        <textarea
          name="idea"
          rows={4}
          maxLength={LIMITS.idea}
          placeholder={f.idea.placeholder}
          value={data.idea}
          onChange={(e) => set({ idea: e.target.value })}
        />
      </label>

      {choices("who", f.who.label, f.who.options)}
      {choices("stage", f.stage.label, f.stage.options)}
      {choices("when", f.when.label, f.when.options)}
      {choices(
        "source",
        <>
          {f.source.label} <span>{f.source.optional}</span>
        </>,
        f.source.options,
      )}

      <div className="form__pair">
        <label className="field">
          <span className="field__label">{f.name}</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            maxLength={LIMITS.name}
            value={data.name}
            onChange={(e) => set({ name: e.target.value })}
          />
        </label>
        <label className="field">
          <span className="field__label">{f.email}</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            maxLength={LIMITS.email}
            value={data.email}
            onChange={(e) => set({ email: e.target.value })}
          />
        </label>
      </div>

      <div className="form__trap" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      {error && (
        <p role="alert" className="form__error">
          {error}
        </p>
      )}

      <button type="submit" className="form__send" disabled={sending}>
        {sending ? f.sending : f.submit}
        <Arrow />
      </button>
    </form>
  );
}
