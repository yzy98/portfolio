import type { Metadata, ProjectCategory, Site, Social } from "@/types";

export const SITE: Site = {
  NAME: "ZYANG",
  EMAIL: "yz186337@gmail.com",
  NUM_WORKS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 2,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "A portfolio website of Zi Yang.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION:
    "A collection of my projects, with links to repositories and demos.",
};

export const SOCIALS: Social[] = [
  {
    NAME: "github",
    HREF: "https://github.com/yzy98",
  },
  {
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/zi-yang-813239274",
  },
  {
    NAME: "x",
    HREF: "https://x.com/zi_yang72005",
  },
];

export const PROJECT_CATEGORIES = [
  "ai",
  "blockchain",
  "browser-extension",
  "starter-kit",
] as const;

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ai: "AI",
  blockchain: "Blockchain",
  "browser-extension": "Browser Extensions",
  "starter-kit": "Starter Kits",
};
