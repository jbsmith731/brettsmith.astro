export interface WorkHistoryEntry {
  company: string;
  description: string;
  logos?: {
    full: string;
    cropped: string;
  };
  website?: string;
  positions: {
    title: string;
    startDate: number;
    endDate?: number;
  }[];
  // accomplishments?: {
  //   year: number;
  //   description: string;
  // }[];
  workSamples?: {
    image: string;
    caption: string;
  }[];
  awards?: {
    year: number;
    name: string;
    organization: string;
  }[];
}

export const WORK_HISTORY: WorkHistoryEntry[] = [
  {
    company: "ClearOne Advantage",
    description:
      "As a member of the Lead Experience Pod, my team is responsible for maintaining multiple properties that support the company's lead generation. I also serve as the engineering lead for Beacon UI, the company's web component library.",
    logos: {
      full: "/experience/clearone-full.svg",
      cropped: "/experience/clearone-thumb.svg",
    },
    positions: [{ title: "Senior Fullstack Engineer", startDate: 2026 }],
  },
  {
    company: "BreakLine",
    description:
      "Worked across the platform monorepo, building shared UI components, developing core product flows, and contributing to the BreakLine Partners microsite.",
    logos: {
      full: "/experience/breakline-full.svg",
      cropped: "/experience/breakline-thumb.svg",
    },
    positions: [
      { title: "Senior Frontend Engineer", startDate: 2025, endDate: 2026 },
    ],
  },
  {
    company: "BDG Partners",
    description:
      "Owned and maintained a suite of internal tools, web applications, and point-of-sale integrations responsible for ticket sales and competitive pricing analysis.",
    positions: [{ title: "Software Engineer", startDate: 2024, endDate: 2025 }],
  },
  {
    company: "Elegant Seagulls",
    description:
      "Worked across frontend development and technical leadership on projects for clients including Audible and Forbes, contributing to major redesigns, experimentation, and internal tooling.",
    logos: {
      full: "/experience/es-full.svg",
      cropped: "/experience/es-thumb.svg",
    },
    positions: [
      { title: "Tech Director", startDate: 2020, endDate: 2024 },
      {
        title: "Lead Frontend Developer",
        startDate: 2018,
        endDate: 2020,
      },
      {
        title: "Frontend Developer",
        startDate: 2016,
        endDate: 2018,
      },
    ],
  },
];
