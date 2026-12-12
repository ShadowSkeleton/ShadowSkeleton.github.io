import { renderToString } from "react-dom/server";
import Portfolio from "./Portfolio";
import { person, education, skills } from "./data/profile.json";

export const html = renderToString(<Portfolio />);
export const profile = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    alternateName: person.alsoKnownAs,
    jobTitle: person.headline,
    url: person.links.website,
    image: person.links.website + "/profile-portrait.jpg",
    email: person.email,
    address: {
        "@type": "PostalAddress",
        addressLocality: person.location.split(", ")[0],
        addressRegion: person.location.split(", ")[1],
        addressCountry: "US",
    },
    alumniOf: education.map(({ school }) => ({ "@type": "CollegeOrUniversity", name: school })),
    sameAs: [person.links.linkedin, person.links.github],
    knowsAbout: [...new Set(Object.values(skills).flat())],
};
