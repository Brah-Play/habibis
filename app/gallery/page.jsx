import GalleryGrid from "../components/GalleryGrid";

export const metadata = {
  title: "Gallery | Hawa's GH Kitchen",
  description: "Browse food photos, menu designs, event flyers, and videos from Hawa's GH Kitchen in Kitchener, Ontario.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Hawa's GH Kitchen",
    description: "Food photos, menu designs, event flyers, and videos from Hawa's GH Kitchen.",
    url: "/gallery",
    type: "website",
  },
};

export default function GalleryPage() {
  return <GalleryGrid />;
}
