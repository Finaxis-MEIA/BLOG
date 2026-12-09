export const site = {
  name: "Finaxis",
  slogan: "Reasoning through finance.",
  description: "Weekly updates from six Master's in AI Engineering students working on four AI challenges in finance."
};

export const challenges = [
  {
    number: "01",
    slug: "expert-system",
    title: "Expert System",
    status: "Completed",
    description: "Development of an Expert System for the automatic approval of automotive credit.",
    topics: ["Knowledge engineering", "Drools", "Prolog"],
    art: { src: "art/expert-system.svg", alt: "A loan application passing through knock-out rules and a fuzzy score, ending in approve, manual review or reject" }
  },
  {
    number: "02",
    slug: "portfolio-planning",
    title: "Portfolio Planning",
    status: "Active",
    description: "Using financial data from public companies to predict peer performance and bankruptcy risk, and to plan tailored investment portfolios.",
    topics: ["Machine learning", "Decision making", "Public companies"],
    art: { src: "art/portfolio-planning.svg", alt: "Public company data feeding performance and bankruptcy models into a tailored portfolio allocation" }
  },
  {
    number: "03",
    slug: "challenge-three",
    title: "Challenge Three",
    status: "Upcoming",
    description: "Not started yet.",
    topics: []
  },
  {
    number: "04",
    slug: "challenge-four",
    title: "Challenge Four",
    status: "Upcoming",
    description: "Not started yet.",
    topics: []
  }
];

export type Challenge = (typeof challenges)[number] & { art?: { src: string; alt: string } };
export const challengeBySlug = (slug: string) => challenges.find((item) => item.slug === slug) as Challenge | undefined;
