
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",

    "@id": "https://krishnastack.com/#person",

    name: "Krishna Sahu",
    url: "https://krishnastack.com",

    image: {
      "@type": "ImageObject",
      url: "https://krishnastack.com/og-image.jpg",
      width: 1200,
      height: 630,
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://krishnastack.com/",
    },

    jobTitle: "Full-Stack Software Engineer",

    description:
      "Full-Stack Software Engineer building and scaling web applications, backend systems, cloud infrastructure, and AI-powered products.",

    sameAs: [
      "https://github.com/krishnasahu22032003",
      "https://www.linkedin.com/in/krishnasahu22/",
      "https://x.com/krishnasahu2203",
      "https://medium.com/@krishnasahu2203",
    ],

    knowsAbout: [
      "Full-Stack Development",
      "Frontend Engineering",
      "Backend Engineering",
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "REST APIs",
      "System Design",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "AWS",
      "Docker",
      "Kubernetes",
      "DevOps",
      "CI/CD",
      "Artificial Intelligence",
      "Large Language Models",
      "Generative AI",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
