export const metadata = {
    title: "Ghanaian Catering in Kitchener-Waterloo | Hawa's GH Kitchen",
    description: "Explore Ghanaian catering dishes and tray options from Hawa's GH Kitchen in Kitchener-Waterloo, Ontario.",
    alternates: { canonical: "/catering" },
    openGraph: { title: "Ghanaian Catering | Hawa's GH Kitchen", description: "Explore Ghanaian catering and tray options in Kitchener-Waterloo, Ontario.", url: "/catering", type: "website" },
    twitter: { card: "summary", title: "Ghanaian Catering | Hawa's GH Kitchen", description: "Plan Ghanaian catering in Kitchener-Waterloo, Ontario." },
  };
  
  export default function Layout({ children }) {
    return (
       <section>
            {children}
       </section>

    );
  }
