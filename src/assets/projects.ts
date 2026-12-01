export interface ProjectData {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    imageUrl: string;
    technologies: string[];
    liveUrl?: string;
    githubUrl?: string;
    features?: string[];
    date: string;
    featured?: boolean;
}

export interface ProjectListItem {
    title: string;
    creator?: string;
    imageUrl: string;
    link?: string;
    date?: string;
}

export const projectsData: Record<string, ProjectData> = {};

export const projects: ProjectListItem[] = [];
