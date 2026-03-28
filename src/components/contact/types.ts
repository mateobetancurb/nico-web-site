export interface ContactFormData {
  fullName: string;
  email: string;
  topic: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors extends Partial<Record<keyof ContactFormData, string>> {}

export interface ContactFaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface ContactFaqSection {
  eyebrow: string;
  title: string;
  items: ContactFaqItem[];
}
