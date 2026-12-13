"use client";

import { useState, type FormEvent } from "react";
import type { Copy, Script } from "@/content/copy";
import { getAttribution, getConsent, trackLead } from "@/lib/analytics";
import { CheckIcon } from "./icons";

type Status = "idle" | "sending" | "ok" | "error" | "invalid";

const field =
  "mt-1.5 block w-full rounded-xl border-2 border-ink/15 bg-cream px-3.5 py-[13px] text-[17px] font-semibold text-ink placeholder:font-medium placeholder:text-ink-soft/70 focus:border-lilac-deep focus:bg-white focus:outline-none";

export function ContactForm({ f, script, privacyHref }: { f: Copy["form"]; script: Script; privacyHref: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    if (name.length < 2 || phone.replace(/\D/g, "").length < 8) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    const eventId = crypto.randomUUID();
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          age: data.get("age") ?? "",
          message: data.get("message") ?? "",
          website: data.get("website") ?? "",
          eventId,
          script,
          page: location.href,
          consent: getConsent(),
          attribution: getAttribution(),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      trackLead(eventId);
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="py-8 text-center" role="status">
        <span className="mx-auto grid size-16 place-items-center rounded-full border-[3px] border-ink bg-mint text-ink shadow-pop">
          <CheckIcon className="size-8" />
        </span>
        <h3 className="mt-5 text-2xl font-black">{f.successTitle}</h3>
        <p className="mt-2 text-[17px] leading-[1.55] text-ink-soft">{f.successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h3 className="text-[22px] leading-[1.2] font-black lg:text-[26px] lg:leading-[1.15]">{f.title}</h3>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-3.5">
        <label className="block text-sm font-extrabold">
          {f.name}
          <input name="name" autoComplete="given-name" required maxLength={80} placeholder={f.namePh} className={field} />
        </label>
        <label className="block text-sm font-extrabold">
          {f.phone}
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={30}
            placeholder={f.phonePh}
            className={field}
          />
        </label>
      </div>

      <fieldset className="mt-4">
        <legend className="text-sm font-extrabold">
          {f.age}
          <span className="sm:hidden">{f.ageUnit}</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2 sm:mt-1.5">
          {f.ages.map((age) => (
            <label
              key={age.value}
              className="cursor-pointer rounded-full border-2 border-ink/15 bg-cream px-3.5 py-2 text-sm font-extrabold transition-colors has-checked:border-ink has-checked:bg-sun has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-lilac-deep sm:text-[15px] sm:font-bold"
            >
              <input type="radio" name="age" value={age.value} className="sr-only" />
              {age.value}
              <span className="hidden sm:inline">{age.suffix}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-4 hidden text-sm font-extrabold sm:block">
        {f.message} <span className="font-semibold text-ink-soft">{f.messageOptional}</span>
        <textarea name="message" rows={3} maxLength={1500} placeholder={f.messagePh} className={`${field} resize-none`} />
      </label>

      {/* Honeypot: hidden from people, filled in by spam bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {(status === "error" || status === "invalid") && (
        <p role="alert" className="mt-4 rounded-xl bg-coral-soft px-4 py-3 text-[15px] font-bold text-coral-deep">
          {status === "invalid" ? f.invalidText : f.errorText}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full cursor-pointer rounded-2xl border-[3px] border-ink bg-lilac-deep py-[15px] text-lg font-black text-white shadow-pop transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-wait disabled:opacity-70 sm:mt-[18px] lg:py-4 lg:text-[19px]"
      >
        {status === "sending" ? f.sending : f.submit}
      </button>

      <p className="mt-3.5 text-center text-[13px] leading-[1.5] font-semibold text-ink-soft lg:text-sm">
        <span className="block font-extrabold text-ink">{f.promise}</span>
        {f.privacyBefore}
        <a href={privacyHref} className="underline hover:text-coral-deep">
          {f.privacyLink}
        </a>
        {f.privacyAfter}
      </p>
    </form>
  );
}
