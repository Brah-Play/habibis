"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { FaCheck, FaFacebookF, FaLink, FaShareNodes, FaWhatsapp, FaXmark, FaXTwitter } from "react-icons/fa6";
import { siteOrigin } from "../order-data";

export default function ShareButton({ title, path, className = "" }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shareUrl = useMemo(() => {
    const origin = typeof window === "undefined" ? siteOrigin() : window.location.origin;
    return new URL(path, origin).toString();
  }, [path]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!copied) return undefined;
    const timeout = window.setTimeout(() => setCopied(false), 2500);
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

  const useDeviceShare = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({ title, text: `Take a look at ${title} from Hawa's GH Kitchen.`, url: shareUrl });
      setOpen(false);
    } catch (error) {
      if (error?.name !== "AbortError") setOpen(true);
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(`Take a look at ${title} from Hawa's GH Kitchen.`);

  return (
    <>
      <button type="button" onClick={() => { setCopied(false); setOpen(true); }} aria-label={`Share ${title}`} title={`Share ${title}`} className={`inline-flex h-10 w-10 min-h-10 items-center justify-center rounded-full border border-orange-200 bg-white p-0 text-base text-[#873a32] shadow-sm transition hover:border-[#c84e46] hover:bg-[#fffaf5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 ${className}`}>
        <FaShareNodes aria-hidden="true" />
      </button>

      {open && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="share-title" className="w-full max-w-md rounded-3xl border border-orange-100 bg-[#fffaf5] p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a83d37]">Share this food</p>
                <h2 id="share-title" className="mt-1 text-xl font-bold text-slate-900">{title}</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close share options" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-orange-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaXmark aria-hidden="true" /></button>
            </div>
            <p className="mt-3 text-sm text-slate-600">Send a direct link to this food item.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {typeof navigator !== "undefined" && navigator.share && <button type="button" onClick={useDeviceShare} className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c84e46] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2"><FaShareNodes aria-hidden="true" /> More apps</button>}
              <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${shareUrl}`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-3 text-sm font-semibold text-slate-800 transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaWhatsapp aria-hidden="true" className="text-[#25a366]" /> WhatsApp</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-3 text-sm font-semibold text-slate-800 transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaFacebookF aria-hidden="true" className="text-[#1877f2]" /> Facebook</a>
              <a href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-3 text-sm font-semibold text-slate-800 transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaXTwitter aria-hidden="true" /> X</a>
              <button type="button" onClick={copyLink} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-3 text-sm font-semibold text-slate-800 transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]">{copied ? <FaCheck aria-hidden="true" className="text-green-700" /> : <FaLink aria-hidden="true" />} {copied ? "Link copied" : "Copy link"}</button>
            </div>
            <label className="mt-4 block">
              <span className="sr-only">Direct link to {title}</span>
              <input readOnly value={shareUrl} onFocus={(event) => event.target.select()} className="min-h-11 w-full rounded-xl border border-orange-200 bg-white px-3 text-xs text-slate-600 outline-none focus:ring-2 focus:ring-[#c84e46]/25" />
            </label>
          </section>
        </div>,
        document.body,
      )}
    </>
  );
}
