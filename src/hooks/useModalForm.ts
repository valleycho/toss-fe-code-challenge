import { useState, useCallback, useEffect } from 'react';
import type { ModalState, FormData } from '../types/form';

export const useFormModal = () => {
  const [modalState, setModalState] = useState<ModalState>({ isOpen: false });

  const openFormModal = useCallback((): Promise<FormData | null> => {
    return new Promise((resolve) => {
      setModalState({ isOpen: true, resolve });
      document.body.style.overflow = "hidden";
    });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({ isOpen: false });
    document.body.style.overflow = "unset";
  }, []);

  const resolveModal = useCallback((data: FormData | null) => {
    modalState.resolve?.(data);
    closeModal();
  }, [modalState.resolve, closeModal]);

  const cancelModal = useCallback(() => {
    resolveModal(null);
  }, [resolveModal]);

  // 컴포넌트 언마운트 시 스크롤 복원
  useEffect(() => {
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return {
    isOpen: modalState.isOpen,
    openFormModal,
    closeModal,
    resolveModal,
    cancelModal,
  };
};