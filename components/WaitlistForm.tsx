"use client";

import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";

import { getSupabaseBrowserClient } from "@/lib/supabase";

type WaitlistPlatform = "ios" | "web";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function WaitlistForm() {
  const headingId = useId();
  const emailInputRef = useRef<HTMLInputElement>(null);

  const [platform, setPlatform] = useState<WaitlistPlatform>("ios");
  const [email, setEmail] = useState("");
  const [discordHandle, setDiscordHandle] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    kind: "success" | "info" | "error";
    text: string;
  } | null>(null);

  const validateEmail = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Enter your email address to join the waitlist.";
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Enter an email address in the format you@example.com.";
    }
    return null;
  };

  const handleEmailBlur = () => {
    if (!emailTouched && email.trim().length === 0) return;
    setEmailTouched(true);
    setEmailError(validateEmail(email));
  };

  const handleEmailChange = (next: string) => {
    setEmail(next);
    if (statusMessage?.kind === "error") {
      setStatusMessage(null);
    }
    if (emailError) {
      setEmailError(validateEmail(next));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setEmailTouched(true);
    const validationError = validateEmail(email);
    setEmailError(validationError);

    if (validationError) {
      emailInputRef.current?.focus();
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setStatusMessage({
        kind: "error",
        text: "Waitlist signups are temporarily offline while environment variables are configured.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const cleanedDiscord = discordHandle.trim().replace(/^@/, "") || null;

      const { error } = await supabase.from("waitlist").insert({
        email: normalizedEmail,
        platform,
        discord_handle: cleanedDiscord,
      });

      if (error) {
        if (error.code === "23505") {
          setStatusMessage({
            kind: "info",
            text: "You're already on the list. We will reach out when your platform opens.",
          });
          return;
        }

        setStatusMessage({
          kind: "error",
          text: "Could not save your signup right now. Please try again in a moment.",
        });
        return;
      }

      setStatusMessage({
        kind: "success",
        text: `Reserved for ${platform === "ios" ? "iOS TestFlight" : "PC / Web"}. Watch your inbox for your invite.`,
      });
      setEmail("");
      setDiscordHandle("");
      setEmailTouched(false);
      setEmailError(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const showEmailError = Boolean(emailError && emailTouched);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={headingId}
      className="w-full max-w-xl"
    >
      <h2 id={headingId} className="sr-only">
        Join the iOS and Web waitlist
      </h2>

      <fieldset className="mb-6">
        <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6472]">
          Preferred Platform
        </legend>
        <div className="grid grid-cols-2 border border-[#E5DDD7]">
          {(
            [
              { id: "ios", label: "iOS (TestFlight)" },
              { id: "web", label: "PC / Web" },
            ] as const
          ).map((option, idx) => {
            const checked = platform === option.id;
            return (
              <label
                key={option.id}
                className={`flex min-h-12 cursor-pointer items-center justify-center gap-2.5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  idx === 0 ? "border-r border-[#E5DDD7]" : ""
                } ${
                  checked
                    ? "bg-[#18151C] text-[#FAF7F4]"
                    : "bg-white text-[#6B6472] hover:text-[#18151C]"
                }`}
              >
                <input
                  type="radio"
                  name="platform"
                  value={option.id}
                  checked={checked}
                  onChange={() => setPlatform(option.id)}
                  className="sr-only"
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-5">
        <div>
          <div className="flex items-baseline justify-between">
            <label
              htmlFor="waitlist-email"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#18151C]"
            >
              Email Address{" "}
              <span className="text-[#D44D7A]" aria-hidden="true">
                *
              </span>
            </label>
            <span id="waitlist-email-hint" className="text-xs text-[#8F8796]">
              you@example.com
            </span>
          </div>
          <input
            ref={emailInputRef}
            id="waitlist-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={handleEmailBlur}
            aria-invalid={showEmailError ? "true" : "false"}
            aria-describedby={
              showEmailError
                ? "waitlist-email-hint waitlist-email-error"
                : "waitlist-email-hint"
            }
            placeholder="player2@example.com"
            className={`qtie-input mt-2 min-h-12 w-full border bg-white px-4 py-3 text-base text-[#18151C] placeholder:text-[#9D95A5] ${
              showEmailError
                ? "user-invalid-fallback border-[#B91C1C]"
                : "border-[#E5DDD7]"
            }`}
          />
          {showEmailError ? (
            <p
              id="waitlist-email-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{emailError}</span>
            </p>
          ) : null}
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <label
              htmlFor="waitlist-discord"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#18151C]"
            >
              Discord Handle
            </label>
            <span id="waitlist-discord-hint" className="text-xs text-[#8F8796]">
              Optional
            </span>
          </div>
          <input
            id="waitlist-discord"
            name="discord_handle"
            type="text"
            autoComplete="username"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="done"
            maxLength={64}
            value={discordHandle}
            onChange={(e) => setDiscordHandle(e.target.value)}
            aria-describedby="waitlist-discord-hint"
            placeholder="yourhandle"
            className="mt-2 min-h-12 w-full border border-[#E5DDD7] bg-white px-4 py-3 text-base text-[#18151C] placeholder:text-[#9D95A5]"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="qtie-btn mt-2 inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 bg-[#18151C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF7F4] hover:bg-[#2F2A36] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Joining...</span>
            </>
          ) : (
            <span>Join Waitlist</span>
          )}
        </button>

        <div aria-live="polite" className="min-h-6">
          {statusMessage ? (
            <div
              role="status"
              className={`mt-2 flex items-start gap-2 border px-4 py-3 text-sm ${
                statusMessage.kind === "success"
                  ? "border-[#18151C]/20 bg-[#FAF7F4] text-[#18151C]"
                  : statusMessage.kind === "info"
                    ? "border-[#E5DDD7] bg-[#F3ECE8] text-[#18151C]"
                    : "border-[#B91C1C]/30 bg-[#FFF6F6] text-[#B91C1C]"
              }`}
            >
              {statusMessage.kind === "error" ? (
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{statusMessage.text}</span>
            </div>
          ) : null}
        </div>
      </div>
    </form>
  );
}
