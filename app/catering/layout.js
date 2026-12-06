export const metadata = {
    title: "Hawa's Catering | Ghanaian Food Catering in Canada",
    description: "Hawa's GH Kitchen caters weddings, parties, BBQs, corporate lunches and breakfasts, funerals, and other gatherings across Kitchener-Waterloo, Ontario, Canada.",
    alternates: { canonical: "/catering" },
    openGraph: { title: "Hawa's Catering | Hawa's GH Kitchen", description: "Catering for weddings, parties, BBQs, corporate lunches and breakfasts, funerals, and other gatherings in Kitchener-Waterloo, Ontario, Canada.", url: "/catering", type: "website" },
    twitter: { card: "summary", title: "Hawa's Catering | Hawa's GH Kitchen", description: "Catering for weddings, parties, BBQs, corporate meals, funerals, and other gatherings in Kitchener-Waterloo." },
  };
  
  export default function Layout({ children }) {
    return (
       <section>
            {children}
       </section>

    );
  }
