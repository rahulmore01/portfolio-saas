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
