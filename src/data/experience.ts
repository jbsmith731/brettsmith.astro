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
  accomplishments?: {
    year: number;
    description: string;
  }[];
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
      "Building full-stack products with React, TypeScript, and Node.js.",
    logos: {
      full: "/experience/clearone-full.svg",
      cropped: "/experience/clearone-thumb.svg",
    },
    positions: [{ title: "Senior Fullstack Engineer", startDate: 2026 }],
  },
  {
    company: "BreakLine",
    description:
      "Building recruiting products and internal tools for candidate outreach, partner workflows, and staff operations.",
    logos: {
      full: "/experience/breakline-full.svg",
      cropped: "/experience/breakline-thumb.svg",
    },
    positions: [
      { title: "Senior Frontend Engineer", startDate: 2025, endDate: 2026 },
    ],
    accomplishments: [
      {
        year: 2026,
        description: "Launched an improved candidate invitation flow.",
      },
      {
        year: 2026,
        description: "Launched the BreakLine Partners microsite.",
      },
      {
        year: 2026,
        description:
          "Launched improved partner and staff management dashboards.",
      },
      {
        year: 2025,
        description:
          "Launched an internal browser extension for candidate sourcing and outreach.",
      },
    ],
  },
  {
    company: "BDG Partners",
    description:
      "Developing web app features, including real-time queue status updates.",
    positions: [{ title: "Software Engineer", startDate: 2024, endDate: 2025 }],
    accomplishments: [
      {
        year: 2025,
        description:
          "Launched real-time queue status updates in the BDG web app.",
      },
    ],
  },
  {
    company: "Elegant Seagulls",
    description:
      "Led frontend development and technical direction across agency and client web projects.",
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
    accomplishments: [
      {
        year: 2023,
        description: "Launched the Elegant Seagulls Sauce website.",
      },
      {
        year: 2022,
        description: "The agency site received Site of the Day recognition.",
      },
      {
        year: 2017,
        description: "The agency site received an Honorable Mention.",
      },
    ],
    awards: [
      {
        year: 2023,
        name: "Sauce Honorable Mention",
        organization: "Awwwards",
      },
      {
        year: 2022,
        name: "Site of the Day",
        organization: "Awwwards",
      },
      {
        year: 2017,
        name: "Agency site Honorable Mention",
        organization: "Awwwards",
      },
    ],
  },
];
