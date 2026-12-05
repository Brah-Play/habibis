export const metadata = {
    title: "Contact Hawa's GH Kitchen | Kitchener, ON",
    description: "Contact Hawa's GH Kitchen in Kitchener, Ontario by phone, email, or WhatsApp, or get directions to the kitchen.",
    alternates: { canonical: "/contact" },
    openGraph: { title: "Contact Hawa's GH Kitchen", description: "Call, email, or message Hawa's GH Kitchen in Kitchener, Ontario, Canada.", url: "/contact", type: "website" },
    twitter: { card: "summary", title: "Contact Hawa's GH Kitchen", description: "Get in touch with Hawa's GH Kitchen in Kitchener, Ontario." },
  };
  
  export default function Layout({ children }) {
    return (
       <section>
            {children}
       </section>

    );
  }
