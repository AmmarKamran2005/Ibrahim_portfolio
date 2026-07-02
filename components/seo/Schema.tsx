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
        description: "Software Engineering student building AI assistants (RAG), OCR systems, and automation pipelines."
      },
      {
        "@type": "WebSite",
        "@id": "https://portfoliofinal-lyart-tau.vercel.app/#website",
        url: "https://portfoliofinal-lyart-tau.vercel.app",
        name: "Ibrahim Salman - Portfolio",
        description: "Portfolio of Ibrahim Salman (@devhms), a developer specializing in AI apps (RAG/LLM), Python automation, and Next.js.",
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
