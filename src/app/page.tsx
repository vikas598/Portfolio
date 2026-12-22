import { Suspense } from "react";
import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import Experience from "@/components/Experience/Experience";
import Hero from "@/components/Hero/Hero";
import Nav from "@/components/Nav/Nav";
import Projects from "@/components/Projects/Projects";
import Skills from "@/components/Skills/Skills";
import { site } from "@/data/content";
import { siteUrl } from "@/data/siteUrl";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  image: `${siteUrl}${site.photo.src}`,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        {/* One boundary per section so React hydrates in small tasks, not one long one. */}
        {[Hero, Projects, About, Skills, Experience, Contact].map((Section) => (
          <Suspense key={Section.name}>
            <Section />
          </Suspense>
        ))}
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </>
  );
}
