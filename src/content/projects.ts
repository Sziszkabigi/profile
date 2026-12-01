export type Project = {
  slug: string;
  title: string;
  summary: string;
  status?: string;
  caseStudyUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "cinema-discovery",
    title: "Cinema discovery application",
    summary: "Independent project.",
    status: "In development",
  },
];
