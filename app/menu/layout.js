export const metadata = {
    title: "Ghanaian Food Menu in Kitchener, ON | Hawa's GH Kitchen",
    description: "Explore Ghanaian dishes from Hawa's GH Kitchen in Kitchener, Ontario. View descriptions, serving details, and current menu prices.",
    alternates: { canonical: "/menu" },
    openGraph: { title: "Ghanaian Food Menu | Hawa's GH Kitchen", description: "Explore Ghanaian favourites from Hawa's GH Kitchen in Kitchener, Ontario, Canada.", url: "/menu", type: "website" },
    twitter: { card: "summary", title: "Ghanaian Food Menu | Hawa's GH Kitchen", description: "Explore Ghanaian favourites in Kitchener, Ontario." },
  };
  
  export default function Layout({ children }) {
    return (
       <section>
            {children}
       </section>

    );
  }
