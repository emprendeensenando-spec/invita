export interface Project {
  id: string;
  title: string;
  status: 'active' | 'draft' | 'expired';
  template: string;
  createdAt: string;
  expiresAt: string;
  autoDelete: boolean;
  content: ProjectContent;
  createdBy: string;
  views: number;
  rsvpCount: number;
  shareUrl: string;
}

export interface ProjectContent {
  pageBackground: string;
  introText: string;
  fontFamily?: string;
  header: {
    title: string;
    subtitle: string;
    date: string;
    mainImage: string;
  };
  music: {
    enabled: boolean;
    fileUrl: string;
    autoPlay: boolean;
  };
  countdown: {
    enabled: boolean;
    targetDate: string;
  };
  saveTheDate: {
    enabled: boolean;
  };
  timeline: TimelineEvent[];
  location: {
    title: string;
    address: string;
    mapsUrl: string;
    showMap: boolean;
  };
  gallery: {
    photos: string[];
    layout: 'grid' | 'carousel' | 'masonry' | 'stacked-circles';
  };
  rsvp: {
    enabled: boolean;
    whatsappNumber: string;
    message: string;
  };
  additionalInfo: {
    parents?: string;
    godparents?: string;
    dressCode?: string;
  };
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: string;
}