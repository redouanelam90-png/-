export interface Activity {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  category: string;
}

export interface SmartApp {
  id: string;
  name: string;
  description: string;
  icon: string;
  link: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

export interface StoryPage {
  text: string;
  imageUrl: string;
}

export interface Story {
  title: string;
  pages: StoryPage[];
}

export interface Message {
  role: 'user' | 'bot';
  text: string;
}
