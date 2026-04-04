export default function Schema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://portfoliofinal-lyart-tau.vercel.app/#person",
        name: "Ibrahim Salman",
        alternateName: "devhms",
        url: "https://portfoliofinal-lyart-tau.vercel.app",
        image: "https://portfoliofinal-lyart-tau.vercel.app/og-image.png",
        jobTitle: "Software Engineer",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "University of Engineering and Technology, Taxila",
          sameAs: "https://uettaxila.edu.pk/"
        },
        sameAs: [
          "https://github.com/devhms"
        ],
        description: "Software Engineering student building automation engines, offline AI tools, and cross-platform desktop apps."
      },
      {
        "@type": "WebSite",
        "@id": "https://portfoliofinal-lyart-tau.vercel.app/#website",
        url: "https://portfoliofinal-lyart-tau.vercel.app",
        name: "Ibrahim Salman - Portfolio",
        description: "Portfolio of Ibrahim Salman (@devhms), a software engineer specializing in Python, Next.js, and local AI tools.",
        publisher: {
          "@id": "https://portfoliofinal-lyart-tau.vercel.app/#person"
        },
        inLanguage: "en-US"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
