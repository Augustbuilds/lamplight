/*
 * config.js: the only file you need to edit.
 * Every word, link and project on the site comes from here.
 * Text is plain text. In `bio`, `about` and experience `text`,
 * wrap words in **double stars** for bold and ==double equals== for the highlighter.
 * Delete a whole section's list (or set it to []) to hide that section.
 */
window.SITE = {
  // ---------- You ----------
  name: "August",
  greeting: "hey, August here",            // the big line at the top
  avatar: "",                               // path to a square photo, e.g. "avatar.jpg". Empty = monogram
  initial: "A",                             // monogram letter and browser tab icon
  bio: "==Founder of innoCrafted==, a small independent studio. I make learning apps, knowledge APIs and market data tools, and ship them when they're ready.",
  location: "India",
  timezone: "Asia/Kolkata",                 // shows your live local time under your name. "" to hide
  title: "August · innoCrafted",
  description: "August, founder of innoCrafted in India. Learning apps, knowledge APIs and market data tools.",
  accent: "#ff7a45",                        // highlight colour (any CSS colour)
  palette: "blue",                          // "blue" (navy night) or "warm" (lamplight brown)
  available: true,                          // green dot on the Email button

  // ---------- Contact and socials ----------
  email: "hello@innocrafted.com",
  socials: [
    // icon: github | linkedin | x | youtube | instagram | dribbble | medium | discord | globe | mail
    { label: "GitHub", url: "https://github.com/Augustbuilds", icon: "github" },
    { label: "innoCrafted", url: "https://innocrafted.com", icon: "globe" }
  ],

  // ---------- Numbers under your bio (up to 4) ----------
  stats: [
    { value: "4", label: "products in the works", note: "innoCrafted", url: "https://innocrafted.com" },
    { value: "3", label: "lab experiments", note: "Draftmorrow, innSwitcher, Reposect" },
    { value: "iOS + Android", label: "iBeWonder, in final testing", note: "Flutter" }
  ],

  // ---------- Selected work ----------
  // cover: { image: "covers/app.jpg" }  or a drawn cover: { art: "phone" | "graph" | "chart" | "grid" | "waves", hue: 0-360 }
  projects: [
    { name: "iBeWonder", when: "Final testing", status: "soon",
      text: "A learning app for iOS and Android that turns curiosity into short, connected lessons.",
      tags: ["Flutter", "Dart", "Supabase"], cover: { art: "phone", hue: 22 },
      links: [{ label: "Live page", url: "https://innocrafted.com/products/ibewonder", icon: "globe" }] },
    { name: "KnowledgeRepository", when: "In development", status: "dev",
      text: "An API for structured knowledge about objects and learning concepts.",
      tags: ["Knowledge graph", "REST API"], cover: { art: "graph", hue: 200 },
      links: [{ label: "Live page", url: "https://innocrafted.com/products/knowledgerepository", icon: "globe" }] },
    { name: "WideLensStocks", when: "Private preview", status: "dev",
      text: "Asian stock media, icon packs and datasets, served from the edge.",
      tags: ["Cloudflare Workers", "D1", "JavaScript"], cover: { art: "chart", hue: 150 },
      links: [{ label: "Live page", url: "https://innocrafted.com/products/widelensstocks", icon: "globe" }] },
    { name: "InnoDesign", when: "Labs", status: "lab",
      text: "A design and frontend studio for banking products, with interactive concept demos.",
      tags: ["HTML", "CSS", "Cloudflare Pages"], cover: { art: "grid", hue: 265 },
      links: [{ label: "Live page", url: "https://innocrafted.com/products/innodesign", icon: "globe" }] }
  ],
  moreWork: { label: "All projects", url: "https://innocrafted.com" },

  // ---------- Experience ----------
  experience: [
    { when: "Now", org: "innoCrafted", role: "Founder",
      text: "An independent studio for learning apps, knowledge APIs and market data.",
      details: ["Building iBeWonder, KnowledgeRepository and WideLensStocks", "Running innoCrafted Labs: InnoDesign, Draftmorrow, innSwitcher and Reposect"],
      url: "https://innocrafted.com" }
  ],

  // ---------- Behind the scenes ----------
  about: [
    { label: "Stack", text: "Flutter, Dart, Supabase, Cloudflare Workers, D1, Cloudflare Pages, JavaScript, REST APIs, HTML and CSS" },
    { label: "Now", text: "Taking **iBeWonder** through final testing for iOS and Android." },
    { label: "Labs", text: "Draftmorrow, innSwitcher and Reposect: small tools that sometimes grow into products." }
  ],
  github: "Augustbuilds",                    // shows your live contribution graph. "" to hide

  // ---------- Writing (optional) ----------
  // posts: [{ title: "How I ship a Flutter app alone", date: "2026-11-02", url: "https://..." }]
  posts: [],

  // ---------- Closing ----------
  contactTitle: "Let's build something",
  contactText: "Working on something in learning, data or fintech? I'd love to hear about it.",
  footer: "Made by hand in India"
};
