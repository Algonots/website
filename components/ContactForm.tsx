"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { connect } from "@/content/site";
import { checkEnquiry, LIMITS, type Enquiry, type EnquiryErrors } from "@/lib/contact";
import Arrow from "./Arrow";

const f = connect.form;

const EMPTY: Enquiry = { who: null, stage: null, idea: "", when: null, name: "", email: "", phone: "", source: null };

type ChoiceKey = "who" | "stage" | "when" | "source";
type FieldKey = keyof EnquiryErrors;

function message(key: FieldKey, kind: "missing" | "format") {
  if (key === "email" && kind === "format") return f.errors.emailFormat;
  return f.errors[key];
}

export default function ContactForm() {
  const [data, setData] = useState<Enquiry>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [tried, setTried] = useState(false);
  const [sendError, setSendError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [trap, setTrap] = useState("");
  const thanksRef = useRef<HTMLDivElement>(null);

  // The thank-you is much shorter than the form; on a phone it would land off screen.
  useEffect(() => {
    if (!sent) return;
    const el = thanksRef.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start", behavior: "smooth" });
    el.focus({ preventScroll: true });
  }, [sent]);

  const set = (patch: Partial<Enquiry>) => {
    const next = { ...data, ...patch };
    setData(next);
    setSendError("");
    // After a first try at sending, re-check as they type so fixed fields clear at once.
    if (tried) setErrors(checkEnquiry(next));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = checkEnquiry(data);
    setErrors(found);
    setTried(true);
    if (Object.keys(found).length) {
      // Take them to the first problem; on a phone it is often off screen.
      requestAnimationFrame(() => {
        const el = document.querySelector<HTMLElement>('[data-invalid="true"]');
        if (!el) return;
        el.scrollIntoView({ block: "center", behavior: "smooth" });
        const target = el.tagName === "FIELDSET" ? el.querySelector<HTMLElement>("button") : el;
        target?.focus({ preventScroll: true });
      });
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
      setSendError(f.errors.send);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    const first = data.name.trim().split(/\s+/)[0] || "friend";
    return (
      <div role="status" className="thanks" ref={thanksRef} tabIndex={-1}>
        <p className="label">{connect.thanks.label}</p>
        <h2>{connect.thanks.title(first)}</h2>
        <p>{connect.thanks.body(data.email.trim())}</p>
        <div className="thanks__actions">
          <Link href="/work" className="thanks__work">
            {connect.thanks.work}
          </Link>
          <button
            type="button"
            className="thanks__again"
            onClick={() => {
              setData(EMPTY);
              setErrors({});
              setTried(false);
              setSent(false);
            }}
          >
            {connect.thanks.again}
          </button>
        </div>
      </div>
    );
  }

  const err = (key: FieldKey) => {
    const kind = errors[key];
    return kind ? (
      <p id={`err-${key}`} className="field__error">
        {message(key, kind)}
      </p>
    ) : null;
  };
  const invalid = (key: FieldKey) => (errors[key] ? "true" : undefined);
  const optional = <span>{f.optional}</span>;

  const choices = (key: ChoiceKey, label: ReactNode, options: string[]) => {
    const checked = key === "who" || key === "stage";
    return (
      <fieldset
        className={checked && errors[key] ? "fieldset is-invalid" : "fieldset"}
        data-invalid={checked ? invalid(key) : undefined}
        aria-describedby={checked && errors[key] ? `err-${key}` : undefined}
      >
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
        {checked && err(key)}
      </fieldset>
    );
  };

  const input = (
    key: "name" | "email" | "phone",
    label: ReactNode,
    props: React.InputHTMLAttributes<HTMLInputElement>,
    wide = false,
  ) => (
    <div className={wide ? "field field--wide" : "field"}>
      <label className="field">
        <span className="field__label">{label}</span>
        <input
          name={key}
          value={data[key]}
          onChange={(e) => set({ [key]: e.target.value })}
          aria-invalid={invalid(key)}
          data-invalid={invalid(key)}
          aria-describedby={errors[key] ? `err-${key}` : undefined}
          {...props}
        />
      </label>
      {err(key)}
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {choices("who", f.who.label, f.who.options)}
      {choices("stage", f.stage.label, f.stage.options)}

      <div className="field">
        <label className="field">
          <span className="field__label">{f.idea.label}</span>
          <textarea
            name="idea"
            rows={4}
            maxLength={LIMITS.idea}
            placeholder={f.idea.placeholder}
            value={data.idea}
            onChange={(e) => set({ idea: e.target.value })}
            aria-invalid={invalid("idea")}
            data-invalid={invalid("idea")}
            aria-describedby={errors.idea ? "err-idea" : undefined}
          />
        </label>
        {err("idea")}
      </div>

      {choices("when", <>{f.when.label} {optional}</>, f.when.options)}

      <div className="form__pair">
        {input("name", f.name, { type: "text", autoComplete: "name", autoCapitalize: "words", maxLength: LIMITS.name })}
        {input("email", f.email, {
          type: "email",
          autoComplete: "email",
          inputMode: "email",
          autoCapitalize: "off",
          spellCheck: false,
          maxLength: LIMITS.email,
        })}
        {input(
          "phone",
          <>
            {f.phone.label} {optional}
          </>,
          { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: f.phone.placeholder, maxLength: LIMITS.phone },
          true,
        )}
      </div>

      {choices("source", <>{f.source.label} {optional}</>, f.source.options)}

      <div className="form__trap" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      {(Object.keys(errors).length > 0 || sendError) && (
        <p role="alert" className="form__error">
          {sendError || f.summary}
        </p>
      )}

      <div className="form__foot">
        <button type="submit" className="form__send" disabled={sending}>
          {sending ? f.sending : f.submit}
          <Arrow />
        </button>
        <p className="form__privacy">{f.privacy}</p>
      </div>
    </form>
  );
}
