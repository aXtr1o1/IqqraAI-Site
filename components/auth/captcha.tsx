"use client";

import { useCallback, useEffect, useState } from "react";

const CAPTCHA_CHALLENGE_URL = "https://pocservice.smartfm.cloud/FPX2S3/";

type CaptchaProps = {
  refreshToken: number;
  onChange: (answer: string, text: string, ready: boolean) => void;
};

function findStringField(value: unknown, fieldName: string): string | null {
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findStringField(item, fieldName);
      if (found) return found;
    }
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (key.toLowerCase() === fieldName && typeof item === "string" && item.trim()) {
        return item.trim();
      }
      const found = findStringField(item, fieldName);
      if (found) return found;
    }
  }
  return null;
}

function findSvg(value: unknown): string | null {
  if (typeof value === "string") {
    const start = value.indexOf("<svg");
    const end = value.indexOf("</svg>", start);
    return start >= 0 && end >= 0 ? value.slice(start, end + 6) : null;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findSvg(item);
      if (found) return found;
    }
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value)) {
      const found = findSvg(item);
      if (found) return found;
    }
  }
  return null;
}

export function Captcha({ refreshToken, onChange }: CaptchaProps) {
  const [captchaSvg, setCaptchaSvg] = useState<string | null>(null);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaText, setCaptchaText] = useState("");
  const [captchaLoading, setCaptchaLoading] = useState(false);
  const [error, setError] = useState("");
  const [manualRefresh, setManualRefresh] = useState(0);

  const loadCaptcha = useCallback(async () => {
    setCaptchaLoading(true);
    setCaptchaAnswer("");
    setCaptchaSvg(null);
    setCaptchaText("");
    setError("");
    onChange("", "", false);

    try {
      const response = await fetch(CAPTCHA_CHALLENGE_URL, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Could not load CAPTCHA (HTTP ${response.status}).`);
      }

      const raw = await response.text();
      let payload: unknown = raw;
      try {
        payload = JSON.parse(raw);
      } catch {
        // The challenge endpoint may return SVG directly rather than JSON.
      }

      const svg = findSvg(payload);
      if (!svg) {
        throw new Error("The CAPTCHA service did not return an SVG challenge.");
      }
      const text =
        response.headers.get("txt")?.trim() || findStringField(payload, "text") || "";

      setCaptchaSvg(svg);
      setCaptchaText(text);
      onChange("", text, Boolean(text));
      if (!text) {
        setError("The challenge response did not include the required txt value.");
      }
    } catch (cause: unknown) {
      setCaptchaSvg(null);
      setError(cause instanceof Error ? cause.message : "Could not load CAPTCHA.");
    } finally {
      setCaptchaLoading(false);
    }
  }, [onChange]);

  useEffect(() => {
    void loadCaptcha();
  }, [loadCaptcha, manualRefresh, refreshToken]);

  const handleAnswerChange = (value: string) => {
    setCaptchaAnswer(value);
    onChange(value, captchaText, Boolean(captchaSvg && captchaText));
  };

  return (
    <section
      aria-labelledby="captcha-label"
      className="rounded-lg border border-border bg-carbon/70 p-3"
    >
      <div className="mb-2 flex items-center justify-between">
        <label
          id="captcha-label"
          htmlFor="captchaAnswer"
          className="font-mono text-[11px] uppercase tracking-wider text-text-secondary"
        >
          Security check
        </label>
        <button
          type="button"
          onClick={() => setManualRefresh((value) => value + 1)}
          disabled={captchaLoading}
          className="text-[11px] text-gold/80 transition-colors hover:text-gold disabled:opacity-50"
        >
          {captchaLoading ? "Loading…" : "Refresh"}
        </button>
      </div>
      <div className="mb-3 flex min-h-14 items-center justify-center overflow-hidden rounded-md border border-border bg-obsidian p-2">
        {captchaSvg ? (
          <img
            src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(captchaSvg)}`}
            alt="CAPTCHA challenge"
            className="h-12 max-w-full [filter:brightness(0)_invert(1)]"
          />
        ) : (
          <span className="text-xs text-text-muted">
            {captchaLoading ? "Loading challenge…" : "Challenge unavailable"}
          </span>
        )}
      </div>
      <input
        id="captchaAnswer"
        name="captchaAnswer"
        type="text"
        autoComplete="off"
        required
        value={captchaAnswer}
        onChange={(event) => handleAnswerChange(event.target.value)}
        placeholder="Enter the characters shown"
        aria-label="CAPTCHA answer"
        aria-describedby={error ? "captcha-error" : undefined}
        className="w-full rounded-lg border border-border bg-carbon py-2.5 px-3 text-sm text-text-primary placeholder:text-text-faint focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40"
      />
      {error && (
        <p id="captcha-error" role="status" className="mt-2 text-xs text-amber">
          {error}
        </p>
      )}
    </section>
  );
}
