export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  logo: string;
  tags: string[];
  salary: string;
  type: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
  color: string;
}
