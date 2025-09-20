export type FormData = {
  name: string;
  email: string;
  experience: string;
  githubUrl?: string;
}

export interface ModalState {
  isOpen: boolean;
  resolve?: (value: FormData | null) => void;
}