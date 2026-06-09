export interface Album {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  imageUrl: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  avatarUrl: string;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface FineArtPrint {
  id: string;
  title: string;
  species: string;
  location: string;
  basePrice: number;
  imageUrl: string;
  description: string;
  story: string;
  editionLimit: number;
  year: string;
}
