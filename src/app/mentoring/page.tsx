import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata, serializeJsonLd } from "@/lib/seo";
import { Sparks } from "@/components/Sparks";
import organization from "../../../content/organization.json";

const GSOC_URL = organization.urls.gsoc.url;

export const metadata = createPageMetadata({
  title: "Open-source mentoring: Hacktoberfest to GSoC 2027",
  description: "How Elixpo maintainers mentor open-source contributors: Hacktoberfest 2024 and 2025, OSCI, GSSoC and GDG experience, and our GSoC 2027 application.",
  path: "/mentoring",
});

// Keep Elixpo's own record separate from what individual maintainers did in other programmes.
const record = [
  {
    period: "2024",
    kind: "Elixpo as a participating project",
    title: "Hacktoberfest 2024",
    text: "Maintainers opened the Elixpo Chapter repository to Hacktoberfest, reviewed submissions, and merged three labelled pull requests.",
    links: [{ label: "Merged pull requests", url: "https://github.com/elixpo/elixpo_chapter/pulls?q=is%3Apr+is%3Amerged+label%3Ahacktoberfest+merged%3A2024-10-01..2024-10-31" }],
  },
  {
    period: "2025",
    kind: "Elixpo as a participating project",
    title: "Hacktoberfest 2025",
    text: "The Chapter repository merged 47 labelled pull requests from 24 GitHub accounts. Maintainers prepared the issues, reviewed each submission, and merged the accepted work.",
    links: [{ label: "Merged pull requests", url: "https://github.com/elixpo/elixpo_chapter/pulls?q=is%3Apr+is%3Amerged+label%3Ahacktoberfest+merged%3A2025-10-01..2025-10-31" }],
  },
  {
    period: "2026",
    kind: "Contributions to an Elixpo project",
    title: "OSCI ’26 contributions to LixBlogs",
    text: "A contributor taking part in the Open Source Contribution Initiative (OSCI) had four pull requests reviewed and merged in LixBlogs.",
    links: [362, 364, 366, 367].map((number) => ({ label: `Pull request ${number}`, url: `https://github.com/elixpo/blogs.elixpo/pull/${number}` })),
  },
  {
    period: "2025–26",
    kind: "Maintainer experience",
    title: "GirlScript Summer of Code, OSCI and ESSOC",
    text: "Elixpo’s founder, Ayushman Bhattacharya, mentored in GirlScript Summer of Code (GSSoC) 2025, OSCI 2025, and ESSOC 2026. This is individual experience that now informs how Elixpo mentors.",
    links: [{ label: "Mentor experience", url: `${GSOC_URL}/about/` }],
  },
  {
    period: "2025–26",
    kind: "Maintainer experience and collaboration",
    title: "GDG on Campus JIS University",
    text: "Ayushman was an organiser of this Google Developer Groups chapter for student developers, and the chapter lists Elixpo among its partners.",
    links: [{ label: "Chapter page", url: "https://gdg.community.dev/gdg-on-campus-jis-university-kolkata-india/" }, { label: "Elixpo partnerships", url: "https://elixpo.com/partnerships" }],
  },
  {
    period: "2027",
    kind: "Application",
    title: "Google Summer of Code 2027",
    text: "Elixpo is applying to be a mentoring organisation. If selected, we plan to support two contributors, each with a primary and a backup mentor.",
    links: [{ label: "Project ideas", url: `${GSOC_URL}/ideas/` }, { label: "How mentoring will work", url: `${GSOC_URL}/operations/` }],
  },
];

const questions = [
  { question: "Is Elixpo a Google Summer of Code mentoring organisation?", answer: "Not yet. Elixpo is applying for Google Summer of Code 2027, which would be its first year in the programme. Google decides which organisations are accepted." },
  { question: "Can I contribute without joining a programme?", answer: "Yes. Elixpo projects accept contributions all year. Pick an open, unassigned issue, open a pull request, and a maintainer will review it in public." },
  { question: "Which Elixpo projects can I contribute to?", answer: "Good starting points are Falera (open hardware and embedded software), Crumb (a Rust agent harness and terminal), LixBlogs (publishing), and LixSketch (a whiteboard and canvas engine). All four are open source under the MIT licence." },
];

export default function MentoringPage() {
  const url = "https://elixpo.com/mentoring";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#page`, name: metadata.title, description: metadata.description, url, about: { "@id": "https://elixpo.com/#organization" }, inLanguage: "en" },
      { "@type": "FAQPage", "@id": `${url}#questions`, mainEntity: questions.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Elixpo", item: "https://elixpo.com" }, { "@type": "ListItem", position: 2, name: "Mentoring", item: url }] },
    ],
  };

  return <main className="page-shell history-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
    <header className="page-intro"><Sparks chips={["first PR ♥", "reviewed ✓", "merged ↗"]} /><p className="eyebrow">Open-source mentoring</p><h1>Learn by shipping real work.</h1><p className="lede">Elixpo maintainers prepare issues, review pull requests in public, and help contributors get their work merged. We have done this through Hacktoberfest since 2024, and we are applying to be a mentoring organisation for Google Summer of Code 2027.</p></header>
    <section className="history-ledger" aria-label="Mentoring record">{record.map((item, index) => <article key={item.title}><span>{item.period}</span><i>{String(index + 1).padStart(2, "0")}</i><div><p className="eyebrow">{item.kind}</p><h2>{item.title}</h2><p>{item.text}</p><div className="history-evidence">{item.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={12} /></a>)}</div></div></article>)}</section>
    <section className="method-panel" aria-labelledby="mentoring-questions"><p className="eyebrow">Questions</p><h2 id="mentoring-questions">Before you start.</h2>{questions.map((item) => <div key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}<div className="inline-links"><Link className="text-link" href="/contributing">How to contribute <ArrowRight size={14} /></Link><a className="text-link" href={GSOC_URL}>GSoC 2027 at Elixpo <ArrowUpRight size={14} /></a><Link className="text-link" href="/community">Meet the community <ArrowRight size={14} /></Link></div><p><small>The programmes named here are run by their own organisers and do not endorse Elixpo. Google Summer of Code is a trademark of Google LLC.</small></p></section>
  </main>;
}
