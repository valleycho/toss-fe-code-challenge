export type FormData = {
  name: string;
  email: string;
  message: string;
}

export interface ModalState {
  isOpen: boolean;
  resolve?: (value: FormData | null) => void;
}