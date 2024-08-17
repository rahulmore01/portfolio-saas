export {};

// Create a type for the roles
export type Roles = "admin" | "moderator";

declare global {
  interface CustomJwtSessionClaims {
    metadata: {
      role?: Roles;
    };
  }
}

export interface BlogData {
  title: string;
  description: string;
  tags: string[];
  views: string;
  articleLink: string;
  publishingDate: string;
  isPublished: boolean;
}

export interface TeckStack {
  techStackName: string;
  techStackImg: string;
  techStackTags: string[];
  isPublished: boolean;
}
// Define a type for the valid tags including the new 'auth' tag
export type Tag = "frontend" | "backend" | "favourite" | "other" | "auth";

// Define the structure of the tech stack item

export interface TechStackItem {
  id: string;
  isPublished: boolean;
  techStackImg: string;
  techStackName: string;
  techStackTags: string[];
}

export interface ProjectData {
  projectName: string;
  projectDesc: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
  demoVideoLink: string;
  likes: number;
  thumbnailLink: string;
  isPaid: boolean;
  oldPrice: string;
  newPrice: string;
  isCompleted: boolean;
  isPublished: boolean;
  publishingDate: string;
}
