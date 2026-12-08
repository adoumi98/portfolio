export type DiagramNode = {
  label: string;
  detail?: string;
};

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  context: string;
  problem: string;
  contribution: string[];
  outcome: { value?: string; label: string };
  stack: string[];
  diagram: DiagramNode[];
  link?: { label: string; href: string };
};

export type Role = {
  title: string;
  company: string;
  logo?: string;
  type: string;
  period: string;
  place: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type Dictionary = {
  meta: { title: string; description: string; ogLocale: string };
  skip: string;
  nav: { about: string; work: string; experience: string; skills: string; credentials: string; news: string; contact: string; menu: string; close: string; switchTo: string; switchLabel: string };
  hero: {
    eyebrow: string;
    statement: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    spec: { icon: "role" | "cert" | "study" | "location"; label: string; value: string }[];
    status: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: { title: string; body: string }[];
    languagesLabel: string;
    languages: string;
  };
  work: {
    kicker: string;
    title: string;
    intro: string;
    labels: { problem: string; contribution: string; outcome: string; stack: string; architecture: string };
    note: string;
    items: CaseStudy[];
  };
  ai: {
    kicker: string;
    title: string;
    intro: string;
    useTitle: string;
    uses: string[];
    guardTitle: string;
    guards: string[];
  };
  experience: { kicker: string; title: string; roles: Role[] };
  skills: { kicker: string; title: string; bandLabel: string; groups: { name: string; items: string[] }[] };
  credentials: {
    kicker: string;
    title: string;
    certTitle: string;
    certs: { name: string; issuer: string; date: string; href?: string; verify: string; badge?: string; logo?: string }[];
    inProgressLabel: string;
    inProgress: string[];
    eduTitle: string;
    education: { degree: string; school: string; period: string; detail: string; logo?: string }[];
  };
  news: {
    kicker: string;
    title: string;
    intro: string;
    tabsLabel: string;
    tabs: { all: string; cloud: string; tech: string; security: string };
    updated: string;
    empty: string;
    opens: string;
  };
  contact: {
    kicker: string;
    title: string;
    body: string;
    emailCta: string;
    copy: string;
    copied: string;
    elsewhere: string;
  };
  footer: { top: string };
  sound: { on: string; off: string };
};
