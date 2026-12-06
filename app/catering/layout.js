export const metadata = {
    title: "Hawa's Catering | Ghanaian Food Catering in Canada",
    description: "Explore Ghanaian food catering and tray options from Hawa's GH Kitchen in Kitchener-Waterloo, Ontario, Canada.",
    alternates: { canonical: "/catering" },
    openGraph: { title: "Hawa's Catering | Hawa's GH Kitchen", description: "Explore Ghanaian food catering and tray options in Kitchener-Waterloo, Ontario, Canada.", url: "/catering", type: "website" },
    twitter: { card: "summary", title: "Hawa's Catering | Hawa's GH Kitchen", description: "Plan Ghanaian food catering in Kitchener-Waterloo, Ontario, Canada." },
  };
  
  export default function Layout({ children }) {
    return (
       <section>
            {children}
       </section>

    );
  }
