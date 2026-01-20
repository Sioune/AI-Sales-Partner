export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'Pending' | 'Processing' | 'Completed';
  time: string;
  hasAudio?: boolean;
  hasPhotos?: boolean;
}

export interface Material {
  id: string;
  title: string;
  type: 'PPTX' | 'MP4' | 'PDF' | 'DOCX';
  size: string;
  date: string;
  isFavorite?: boolean;
}

export interface FaqItem {
  id: string;
  title: string;
  category: string;
  icon: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  icon: string;
  color: string;
  isNew?: boolean;
}
