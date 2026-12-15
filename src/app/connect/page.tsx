import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Github, GraduationCap, MessageCircle, MessagesSquare, UserRound } from "lucide-react";
import { ELIXPO_LINKS } from "@/lib/elixpo-links";
import { createPageMetadata, serializeJsonLd } from "@/lib/seo";
import { Sparks } from "@/components/Sparks";
import organization from "../../../content/organization.json";

export const metadata = createPageMetadata({
  title: "Connect with the Elixpo community",
  description: "Join the Elixpo Discord, follow GitHub Discussions, find a first issue, and meet the people who build Elixpo's open-source projects in public.",
  path: "/connect",
});

const DISCORD_URL = organization.urls.discord.url;

const routes = [
  {
    icon: MessageCircle,
    label: "Chat",
    title: "Join the Elixpo Discord",
    text: "Ask a quick question, get help with a first pull request, and talk to maintainers and mentors. Every project has its own channel.",
    href: DISCORD_URL,
    action: "Join the Discord",
  },
  {
    icon: MessagesSquare,
    label: "Discuss in public",
    title: "GitHub Discussions",
    text: "Propose ideas, ask organization-wide questions, and record decisions where anyone can find them later.",
    href: ELIXPO_LINKS.discussions,
    action: "Open Discussions",
  },
  {
    icon: Github,
    label: "Contribute",
    title: "Find a first issue",
    text: "Pick an open, unassigned issue in Crumb, LixBlogs, LixSketch or Falera. Post your pull request in Discord's review-requests channel when it is ready.",
    href: ELIXPO_LINKS.github,
    action: "Browse repositories",
  },
  {
    icon: GraduationCap,
    label: "Google Summer of Code",
    title: "GSoC 2027 at Elixpo",
    text: "Elixpo is applying to be a mentoring organisation for Google Summer of Code 2027. Read the project ideas and the warm-up tasks.",
    href: organization.urls.gsoc.url,
    action: "Read the ideas",
  },
  {
    icon: UserRound,
    label: "Show your work",
    title: "A portfolio on me.elixpo.com",
    text: "Bring your work across projects together on one public portfolio page.",
    href: ELIXPO_LINKS.portfolio,
    action: "Open me.elixpo.com",
  },
  {
    icon: BookOpen,
    label: "Read",
    title: "LixBlogs",
    text: "Release notes, write-ups and stories from the people building Elixpo.",
    href: ELIXPO_LINKS.blog,
    action: "Read the blog",
  },
] as const;

export default function ConnectPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Connect with the Elixpo community",
    url: "https://elixpo.com/connect",
    description: metadata.description,
    about: {
      "@type": "Organization",
      "@id": "https://elixpo.com/#organization",
      name: "Elixpo",
      url: "https://elixpo.com",
      sameAs: [organization.urls.github.url, DISCORD_URL, organization.urls.discussions.url],
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: routes.map((route, index) => ({ "@type": "ListItem", position: index + 1, name: route.title, url: route.href })),
    },
  };

  return <main className="contact-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
    <header className="contact-hero"><Sparks chips={["say hi 👋", "first PR? ↗", "build together"]} />
      <div className="contact-hero-geometry" aria-hidden="true"><span/><span/><span/><span/></div>
      <div><p className="eyebrow">Connect / the Elixpo community</p><h1>Build in public, <em>together.</em></h1><p className="lede">Elixpo is made by people who ship open-source software, research and services in the open. Come and say hello, ask for help with your first pull request, or find people to build with.</p></div>
      <aside><span>START HERE</span><a href={DISCORD_URL} target="_blank" rel="noreferrer">Join the Elixpo Discord</a><p>Say hello in the welcome channel, pick your projects, and post a pull request in review-requests when it is ready.</p></aside>
    </header>

    <section className="contact-channels section-wrap">
      <div className="section-heading split"><Sparks stars={4} /><div><p className="eyebrow">Ways to connect</p><h2>Pick the place that fits.</h2></div><p>Quick questions go to Discord, decisions go to Discussions, and code review happens on GitHub. Private or security matters have their own routes on the <Link className="text-link" href="/contact">contact page</Link>.</p></div>
      <div className="contact-channel-grid">{routes.map((route, index) => { const Icon = route.icon; return <a key={route.title} href={route.href} target="_blank" rel="noreferrer"><span>{String(index + 1).padStart(2,"0")} / {route.label}</span><Icon size={28}/><h3>{route.title}</h3><p>{route.text}</p><b>{route.action} <ArrowUpRight size={14}/></b></a>; })}</div>
    </section>

    <section className="contact-partnership section-wrap"><div><p className="eyebrow">Be kind</p><h2>One code of conduct, everywhere.</h2></div><div><p>The same code of conduct covers Discord, Discussions and every repository. Be patient with people who are new, and give credit for the work.</p><Link className="text-link" href="/code-of-conduct">Read the code of conduct <ArrowRight size={15}/></Link></div></section>
  </main>;
}
