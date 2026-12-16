"use client";

import { useMemo, useState } from "react";
import { FaArrowDown, FaArrowUpRightFromSquare, FaCheck, FaFacebookF, FaFilePdf, FaLink, FaPlay, FaShareNodes, FaWhatsapp, FaXmark, FaXTwitter } from "react-icons/fa6";

const media = [
  ["13-09.png", "Saturday Special", "Flyers"],
  ["Beige Aesthetic Photo Collage Diary Instagram Reel Video.mp4", "A look inside the kitchen", "Videos"],
  ["Beige White and Black Modern Food Photo Collage.mp4", "Food collage", "Videos"],
  ["Black and Red Minimalist Buffet Meal Restaurant Promotion Instagram Post .png", "Christmas buffet", "Flyers"],
  ["Black Gold Modern Restaurant Business Flyer.png", "Restaurant business flyer", "Flyers"],
  ["Black Orange and White Modern Restaurant Facebook Cover.png", "Restaurant Facebook cover", "Flyers"],
  ["Black Yellow Grey Photo Collage Catering Service Flyer.png", "Catering menu flyer", "Flyers"],
  ["Brown and White Coffee Photo Collage.mp4", "Food and drink collage", "Videos"],
  ["Drinks m.png", "Drinks menu", "Menus"],
  ["food menu n.png", "Food menu design", "Menus"],
  ["Green and White Modern Food Photo Collage Landscape.png", "Food photo collage", "Flyers"],
  ["Green and White Salad Menu.png", "Catering menu", "Menus"],
  ["Mehndi Green and Red Maximalist Designed Catering Menu .png", "Catering menu design", "Menus"],
  ["mm.mp4", "Kitchen video", "Videos"],
  ["new Menu.png", "Weekend special menu", "Menus"],
  ["next week Flyer.png", "Weekly special flyer", "Flyers"],
  ["Orange And Blue Modern Catering Service Facebook Post.png", "Catering service post", "Flyers"],
  ["Orange and White Buffet Meal Restaurant Promotion Instagram Post.png", "Weekend special", "Flyers"],
  ["Orange and White Collage Style Food Menu Photo Collage.mp4", "Food menu collage", "Videos"],
  ["Orange and White Simple Buffet Meal Restaurant Promotion Instagram Post.png", "Buffet meal promotion", "Flyers"],
  ["Orange Modern Food Catering Poster.png", "Catering poster", "Flyers"],
  ["Red and Beige Modern Catering Service Food Promotion Instagram Post.png", "Soups and stews menu", "Menus"],
  ["Red and Orange Bold Food Menu Retractable Banner.png", "Food menu banner", "Menus"],
  ["Red and Yellow Modern Chicken Offer Food Promotion Mobile Video.mp4", "Chicken offer video", "Videos"],
  ["Restaurant Food Menu.png", "Restaurant food menu", "Menus"],
  ["Suya night.png", "Suya night special", "Flyers"],
  ["White and Green Modern Tiffin Service Instagram Post.png", "Food menu post", "Menus"],
  ["White and Grey Minimalist Summer Sale Facebook Video.mp4", "Summer food promotion", "Videos"],
  ["White and Orange Modern Indian Restaurant Food Instagram Story.png", "Food promotion story", "Flyers"],
  ["White Black and Yellow Simple Special Menu Instagram Post.png", "Special menu offer", "Menus"],
  ["White Grey Green Minimalist Food Photo Collage Instagram Story.mp4", "Food collage story", "Videos"],
  ["Yellow And Orange Bold Food Catering Flyer.png", "Catering flyer", "Flyers"],
].map(([file, title, category], index) => ({
  id: `gallery-${index + 1}`,
  file,
  title,
  category,
  type: file.toLowerCase().endsWith(".mp4") ? "video" : file.toLowerCase().endsWith(".pdf") ? "pdf" : "image",
  url: `/gallery-assets/${encodeURIComponent(file).replaceAll("%2F", "/")}`,
}));

const filters = ["All", "Menus", "Flyers", "Videos"];

function MediaPreview({ item, className = "" }) {
  if (item.type === "video") {
    return <div className={`relative ${className}`}><video src={item.url} preload="metadata" muted playsInline className="h-full w-full object-cover" aria-label={item.title} /><span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-semibold text-white"><FaPlay aria-hidden="true" /> Video</span></div>;
  }
  if (item.type === "pdf") {
    return <div className={`flex items-center justify-center bg-[#fff0df] text-[#873a32] ${className}`}><div className="text-center"><FaFilePdf aria-hidden="true" className="mx-auto text-5xl" /><span className="mt-3 block text-sm font-bold">PDF preview</span></div></div>;
  }
  return <img src={item.url} alt={item.title} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
}

export default function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [shareItem, setShareItem] = useState(null);
  const [copied, setCopied] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const visibleMedia = useMemo(() => filter === "All" ? media : media.filter((item) => item.category === filter), [filter]);

  const closeShare = () => {
    setShareItem(null);
    setCopied(false);
    setShareMessage("");
  };

  const shareUrl = (item) => `${window.location.origin}/gallery#${item.id}`;

  const shareNativeFile = async (item) => {
    setShareMessage("");
    try {
      const response = await fetch(item.url);
      const blob = await response.blob();
      const file = new File([blob], item.file, { type: blob.type || (item.type === "video" ? "video/mp4" : item.type === "pdf" ? "application/pdf" : "image/png") });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: item.title,
          text: `${item.title} - Hawa's GH Kitchen\n${window.location.origin}`,
        });
        closeShare();
        return;
      }
      throw new Error("This browser cannot share files directly. Use the download or social link options instead.");
    } catch (error) {
      if (error?.name !== "AbortError") setShareMessage(error?.message || "Could not prepare this file for sharing.");
    }
  };

  const copyGalleryLink = async (item) => {
    try {
      await navigator.clipboard.writeText(shareUrl(item));
      setCopied(true);
    } catch {
      setShareMessage("Copy is unavailable here. Open the item and copy its address from your browser.");
    }
  };

  const encodedTitle = shareItem ? encodeURIComponent(`${shareItem.title} · Hawa's GH Kitchen`) : "";
  const encodedUrl = shareItem ? encodeURIComponent(shareUrl(shareItem)) : "";

  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 pb-20 pt-28 text-slate-800 sm:px-8 md:px-10 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <header className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#78352f] via-[#9b4037] to-[#c84e46] px-6 py-10 text-white shadow-xl shadow-[#78352f]/10 sm:px-10 sm:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[36px] border-white/10" />
          <p className="relative text-xs font-bold uppercase tracking-[0.24em] text-orange-100">From our kitchen and community</p>
          <h1 className="relative mt-3 font-serif text-4xl font-semibold sm:text-6xl">Gallery</h1>
          <p className="relative mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">Food, menus, celebrations, and moments from Hawa&apos;s GH Kitchen. Open an item to view it, or share the original media with your favourite app.</p>
        </header>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter gallery" className="flex max-w-full gap-2 overflow-x-auto pb-1">
            {filters.map((option) => <button key={option} type="button" onClick={() => setFilter(option)} aria-pressed={filter === option} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] ${filter === option ? "bg-[#c84e46] text-white shadow-sm" : "border border-orange-200 bg-white text-slate-700 hover:border-[#c84e46] hover:text-[#a83d37]"}`}>{option}</button>)}
          </div>
          <p className="text-sm text-slate-500">Showing {visibleMedia.length} {visibleMedia.length === 1 ? "item" : "items"}</p>
        </div>

        <section aria-label={`${filter} gallery items`} className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleMedia.map((item) => (
            <article id={item.id} key={item.id} className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <button type="button" onClick={() => setSelected(item)} aria-label={`Open ${item.title}`} className="relative block aspect-[4/3] w-full overflow-hidden bg-orange-50 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c84e46]">
                <MediaPreview item={item} className="h-full w-full transition duration-300 group-hover:scale-[1.02]" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#873a32] shadow-sm">{item.category === "Documents" ? "PDF" : item.category}</span>
              </button>
              <div className="flex flex-1 flex-col p-4">
                <h2 className="min-h-12 font-semibold leading-6 text-slate-900">{item.title}</h2>
                <div className="mt-4 flex items-center gap-2">
                  <button type="button" onClick={() => setSelected(item)} className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full border border-orange-200 px-3 py-2 text-sm font-semibold text-[#78352f] transition hover:border-[#c84e46] hover:bg-[#fffaf5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaArrowUpRightFromSquare aria-hidden="true" /> View</button>
                  <button type="button" onClick={() => { setShareItem(item); setShareMessage(""); }} aria-label={`Share ${item.title}`} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c84e46] text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2"><FaShareNodes aria-hidden="true" /></button>
                  <a href={item.url} download={item.file} aria-label={`Download ${item.title}`} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-orange-200 text-[#78352f] transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaArrowDown aria-hidden="true" /></a>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section role="dialog" aria-modal="true" aria-label={selected.title} className="flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-[#171412] shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
              <div className="min-w-0"><p className="truncate font-semibold">{selected.title}</p><p className="text-xs text-white/60">{selected.category}</p></div>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => { setShareItem(selected); setShareMessage(""); }} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/20"><FaShareNodes aria-hidden="true" /> Share</button>
                <a href={selected.url} download={selected.file} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={`Download ${selected.title}`}><FaArrowDown aria-hidden="true" /></a>
                <button type="button" onClick={() => setSelected(null)} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close preview"><FaXmark aria-hidden="true" /></button>
              </div>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
              {selected.type === "image" && <img src={selected.url} alt={selected.title} className="max-h-[calc(94dvh-5rem)] max-w-full object-contain" />}
              {selected.type === "video" && <video src={selected.url} controls autoPlay playsInline className="max-h-[calc(94dvh-5rem)] max-w-full" aria-label={selected.title} />}
              {selected.type === "pdf" && <iframe src={selected.url} title={selected.title} className="h-[calc(94dvh-5rem)] w-full bg-white" />}
            </div>
          </section>
        </div>
      )}

      {shareItem && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center bg-slate-950/60 px-4 py-8 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) closeShare(); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="gallery-share-title" className="w-full max-w-md rounded-3xl border border-orange-100 bg-[#fffaf5] p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[0.17em] text-[#a83d37]">Share from the gallery</p><h2 id="gallery-share-title" className="mt-1 text-xl font-bold text-slate-900">{shareItem.title}</h2></div>
              <button type="button" onClick={closeShare} aria-label="Close share options" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-600"><FaXmark aria-hidden="true" /></button>
            </div>
            <button type="button" onClick={() => shareNativeFile(shareItem)} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c84e46] px-5 py-3 font-bold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2"><FaShareNodes aria-hidden="true" /> Share original media</button>
            <p className="mt-2 text-center text-xs leading-5 text-slate-500">On a phone, choose WhatsApp Status or another app from the share sheet when available.</p>
            {shareMessage && <p role="status" className="mt-3 rounded-xl bg-orange-50 p-3 text-sm leading-5 text-[#78352f]">{shareMessage}</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-orange-50"><FaWhatsapp aria-hidden="true" className="text-[#25d366]" /> WhatsApp link</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-orange-50"><FaFacebookF aria-hidden="true" className="text-[#1877f2]" /> Facebook</a>
              <a href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-orange-50"><FaXTwitter aria-hidden="true" /> X</a>
              <button type="button" onClick={() => copyGalleryLink(shareItem)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-orange-50">{copied ? <FaCheck aria-hidden="true" className="text-green-700" /> : <FaLink aria-hidden="true" />} {copied ? "Link copied" : "Copy link"}</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
