"use client";

import { useEffect, useMemo, useState } from "react";
import { FaCheck, FaShareNodes } from "react-icons/fa6";
import { siteOrigin } from "../order-data";

export default function ShareButton({ title, path, className = "" }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = useMemo(() => {
    const origin = typeof window === "undefined" ? siteOrigin() : window.location.origin;
    const url = new URL(path, origin);
    url.searchParams.set("share", "food-preview-v2");
    return url.toString();
  }, [path]);

  useEffect(() => {
    if (!copied) return undefined;
    const timeout = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const share = async () => {
    const text = `Take a look at ${title} from Hawa's GH Kitchen.`;
    if (!navigator.share) {
      await copyLink();
      return;
    }

    try {
      await navigator.share({ title, text, url: shareUrl });
    } catch (error) {
      if (error?.name !== "AbortError") await copyLink();
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      aria-label={copied ? `Link to ${title} copied` : `Share ${title}`}
      title={copied ? "Link copied" : `Share ${title}`}
      className={`inline-flex h-10 w-10 min-h-10 items-center justify-center rounded-full border border-orange-200 bg-white p-0 text-base text-[#873a32] shadow-sm transition hover:border-[#c84e46] hover:bg-[#fffaf5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 ${className}`}
    >
      {copied ? <FaCheck aria-hidden="true" /> : <FaShareNodes aria-hidden="true" />}
    </button>
  );
}
