import { useModalAccessibility } from "./hooks/useModalAccessibility";
import { FormModal } from "./FormModal";
import type { FormData } from "./types/form";
import "./modal.css";
import { useFormModal } from "./hooks/useModalForm";

const ModalFormPage = () => {
  const { isOpen, openFormModal, resolveModal, cancelModal } = useFormModal();

  const { modalRef, triggerRef } = useModalAccessibility({
    isOpen,
    onEscape: cancelModal,
    onClose: cancelModal,
  });

  const handleExampleUsage = async () => {
    try {
      const result = await openFormModal();
      console.log({
        result,
      });
      if (result) {
        console.log("사용자가 제출한 데이터:", result);
      } else {
        console.log("사용자가 취소했습니다.");
      }
    } catch (error) {
      console.error("모달 처리 중 오류:", error);
    }
  };

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      cancelModal();
    }
  };

  const handleSubmit = (data: FormData) => {
    resolveModal(data);
  };

  return (
    <div>
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1 style={{ marginBottom: "20px" }}>모달 폼</h1>

        <button
          ref={triggerRef}
          onClick={handleExampleUsage}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          연락처 폼 열기
        </button>
      </div>

      <FormModal
        isOpen={isOpen}
        onSubmit={handleSubmit}
        onCancel={cancelModal}
        onOverlayClick={handleOverlayClick}
        modalRef={modalRef as React.RefObject<HTMLDivElement>}
      />
    </div>
  );
};

export default ModalFormPage;
