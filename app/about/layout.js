export const metadata = {
    title: "Meet Dr. Hawa | Hawa's GH Kitchen, Kitchener",
    description: "Meet Dr. Hawa, founder of Hawa's GH Kitchen, sharing traditional halal Ghanaian flavours with the Kitchener-Waterloo community.",
    alternates: { canonical: "/about" },
    openGraph: { title: "Meet Dr. Hawa | Hawa's GH Kitchen", description: "Learn about Dr. Hawa and the story behind Hawa's GH Kitchen in Kitchener-Waterloo.", url: "/about", type: "website" },
    twitter: { card: "summary", title: "Meet Dr. Hawa | Hawa's GH Kitchen", description: "Learn about the chef and the story behind Hawa's GH Kitchen." },
  };
  
  export default function Layout({ children }) {
    return (
       <section>
            {children}
       </section>

    );
  }
