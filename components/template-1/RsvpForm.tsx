"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "done" | "error";
type FieldErrors = { name?: string; attendance?: string };

export default function RsvpForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [guest, setGuest] = useState({ name: "", attending: false });
  const nameInput = useRef<HTMLInputElement>(null);
  const firstChoice = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const sending = status === "sending";

  useEffect(() => {
    if (status === "done") confirmation.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const attendance = data.get("attendance");
    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = "Enter your full name.";
    if (!attendance) nextErrors.attendance = "Choose whether you’ll be attending.";
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.attendance) {
      setStatus("idle");
      (nextErrors.name ? nameInput : firstChoice).current?.focus();
      return;
    }

    const attending = attendance === "yes";
    const message = String(data.get("message") ?? "").trim();
    setStatus("sending");
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, attending, message }),
      });
      if (!response.ok) throw new Error("Unable to save RSVP");
      setGuest({ name, attending });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="reply-panel reply-success">
        <span className="reply-check" aria-hidden="true">✓</span>
        <h3 ref={confirmation} tabIndex={-1}>RSVP received</h3>
        <p>Thank you, {guest.name}! {guest.attending
          ? "We’ve counted you in. We can’t wait to celebrate with you."
          : "We’ll miss you on the day. Thank you for letting us know."}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="reply-panel reply-form" noValidate aria-label="Wedding RSVP">
      <div className="reply-field">
        <label htmlFor="guest-name">Full name</label>
        <input id="guest-name" name="name" ref={nameInput} autoComplete="name"
          required maxLength={120} disabled={sending} aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          onChange={(event) => {
            if (errors.name && event.target.value.trim()) setErrors({ ...errors, name: undefined });
          }} />
        {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
      </div>
      <fieldset disabled={sending}>
        <legend>Will you be attending?</legend>
        <div className="choices">
          {(["yes", "no"] as const).map((value) => (
            <label key={value}>
              <input type="radio" name="attendance" value={value} required
                ref={value === "yes" ? firstChoice : undefined}
                aria-invalid={!!errors.attendance}
                aria-describedby={errors.attendance ? "attendance-error" : undefined}
                onChange={() => {
                  if (errors.attendance) setErrors({ ...errors, attendance: undefined });
                }} />
              {value === "yes" ? "Joyfully accepts" : "Regretfully declines"}
            </label>
          ))}
        </div>
        {errors.attendance && <p id="attendance-error" className="field-error">{errors.attendance}</p>}
      </fieldset>
      <div className="reply-field">
        <label htmlFor="guest-note">A note for the couple <small>Optional</small></label>
        <textarea id="guest-note" name="message" maxLength={1000} rows={3} disabled={sending} />
      </div>
      {status === "error" && <p className="field-error" role="alert">We couldn’t save your reply. Your details are still here. Please try again.</p>}
      <button className="action" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send RSVP"} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
