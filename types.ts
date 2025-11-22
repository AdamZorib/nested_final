export interface BusinessIdea {
  title: string;
  description: string;
  monetization: string;
}

export enum SubmissionStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface ContactFormData {
  name: string;
  email: string;
  offer: string;
  message: string;
}