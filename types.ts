
export interface Project {
  id: string;
  theme: string;
  title: string;
  preview: string;
  images: string[];
  videos: string[];
  desc: string;
}

export type CategoryID = 'Commercial' | 'Wedding' | 'Installation' | 'AI';

export interface Category {
  id: CategoryID;
  label: string;
}

export interface ProjectsState {
  [key: string]: Project[];
}
