export type ProjectMetric = {
  label: string;
  value: string;
  description?: string;
};

// Plain metadata from an image import ending in `&as=img`.
// Strings and dimensions can safely cross the routeLoader$ boundary.
export type OptimizedImage = {
  src: string;
  srcset?: string;
  w: number;
  h: number;
};

export type ProjectImage = OptimizedImage & {
  alt: string;
  caption: string;
  fullSrc?: string;
  tone?: "dark" | "diagram";
};

export type ProjectSlug = ProjectSummary[][number]["slug"];

export type ProjectMedia = {
  id: string;
  title: string;
  label: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  seconds: number;
  caption: string;
  loop?: boolean;
  autoPlay?: boolean;
};

export type ProjectImagePair = {
  desktop: ProjectImage;
  mobile: ProjectImage;
};

export type ProjectMobileMedia =
  | { type: "image"; image: ProjectImage }
  | { type: "video"; video: ProjectMedia };

export type ProjectImageSource = OptimizedImage & { fullSrc?: string };

export type ProjectResponsiveDiagram = {
  mobile: ProjectImageSource;
  desktop: ProjectImageSource;
  alt: string;
  caption: string;
  tone?: ProjectImage["tone"];
};

export type ProjectSubsection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  images?: ProjectImage[];
  videos?: ProjectMedia[];
  imageLayout?: "steps";
};

export type ProjectSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: ProjectSubsection[];
  images?: ProjectImage[];
  videos?: ProjectMedia[];
  additionalVideos?: ProjectMedia[];
  mobileMedia?: ProjectMobileMedia;
  responsiveDiagram?: ProjectResponsiveDiagram;
};

export type Project = {
  slug: string;
  path: string;
  category: string;
  title: string;
  description: string;
  introduction: string;
  featured: boolean;
  metrics: ProjectMetric[];
  images?: ProjectImage[];
  imagePair?: ProjectImagePair;
  videos?: ProjectMedia | ProjectMedia[];
  sections: ProjectSection[];
  technologies: ProjectMetric[];
  lesson?: string;
  repoUrl?: string;
  related: Array<{ label: string; href: string }>;
};

export type ProjectSummary = Pick<
  Project,
  "slug" | "path" | "category" | "title" | "description" | "featured"
> & {
  priority?: number;
  changeFreq?: string;
  evidence: [string, string, string?];
};

export type DataConnection = EventTarget & {
  readonly saveData?: boolean;
};

export const isProject = (value: unknown): value is Project => {
  return value !== null && typeof value === "object" && "title" in value;
};
