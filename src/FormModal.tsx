import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { type FormData } from "./types/form";

interface FormModalProps {
  isOpen: boolean;
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
  onOverlayClick: (event: React.MouseEvent<HTMLDivElement>) => void;
  modalRef: React.RefObject<HTMLDivElement>;
}

export const FormModal = ({
  isOpen,
  onSubmit,
  onCancel,
  onOverlayClick,
  modalRef,
}: FormModalProps) => {
  const [submitMessage, setSubmitMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    setFocus,
  } = useForm<FormData>({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      experience: "",
      githubUrl: "",
    },
  });

  // 포커스 관리
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        setFocus("name");
      }, 100);
    }
  }, [isOpen, setFocus]);

  const handleFormSubmit = (data: FormData) => {
    setSubmitMessage("폼이 성공적으로 제출되었습니다!");
    setTimeout(() => {
      onSubmit(data);
      setSubmitMessage("");
      reset();
    }, 500);
  };

  const handleCancel = () => {
    setSubmitMessage("");
    reset();
    onCancel();
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onOverlayClick}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        zIndex: 1000,
        padding: "20px",
        overflowY: "auto",
        animation: "fadeIn 0.2s ease-out",
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "8px",
          minWidth: "400px",
          maxWidth: "500px",
          width: "100%",
          position: "relative",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          marginTop: "auto",
          marginBottom: "auto",
          maxHeight: "90vh",
          overflowY: "auto",
          animation: "slideIn 0.3s ease-out",
        }}
      >
        <h2
          id="modal-title"
          style={{
            margin: "0 0 8px 0",
            fontSize: "24px",
            fontWeight: "600",
          }}
        >
          연락처 정보
        </h2>

        <p
          id="modal-description"
          style={{
            margin: "0 0 20px 0",
            color: "#6b7280",
            fontSize: "14px",
          }}
        >
          아래 양식을 작성하여 연락처 정보를 제출해주세요.
        </p>

        <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
          <div style={{ marginBottom: "16px" }}>
            <label
              htmlFor="name"
              style={{
                display: "block",
                marginBottom: "4px",
                fontWeight: "500",
              }}
            >
              이름/닉네임 <span aria-label="필수 입력">*</span>
            </label>
            <input
              id="name"
              type="text"
              {...register("name", {
                required: "이름/닉네임은 필수 입력 항목입니다.",
                minLength: {
                  value: 2,
                  message: "이름/닉네임은 최소 2글자 이상이어야 합니다.",
                },
              })}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "name-error" : "name-help"}
              aria-required="true"
              style={{
                width: "100%",
                padding: "8px 12px",
                border: `2px solid ${errors.name ? "#e53e3e" : "#d1d5db"}`,
                borderRadius: "4px",
                fontSize: "16px",
                outline: "none",
              }}
            />
            <div
              id="name-help"
              style={{
                fontSize: "12px",
                color: "#6b7280",
                marginTop: "2px",
              }}
            >
              실명 또는 닉네임을 입력해주세요.
            </div>
            {errors.name && (
              <div
                id="name-error"
                role="alert"
                style={{
                  color: "#e53e3e",
                  fontSize: "14px",
                  marginTop: "4px",
                }}
              >
                {errors.name.message}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                marginBottom: "4px",
                fontWeight: "500",
              }}
            >
              이메일 <span aria-label="필수 입력">*</span>
            </label>
            <input
              id="email"
              type="email"
              {...register("email", {
                required: "이메일은 필수 입력 항목입니다.",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "올바른 이메일 형식을 입력해주세요.",
                },
              })}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : "email-help"}
              aria-required="true"
              style={{
                width: "100%",
                padding: "8px 12px",
                border: `2px solid ${errors.email ? "#e53e3e" : "#d1d5db"}`,
                borderRadius: "4px",
                fontSize: "16px",
                outline: "none",
              }}
            />
            <div
              id="email-help"
              style={{
                fontSize: "12px",
                color: "#6b7280",
                marginTop: "2px",
              }}
            >
              예: example@domain.com
            </div>
            {errors.email && (
              <div
                id="email-error"
                role="alert"
                style={{
                  color: "#e53e3e",
                  fontSize: "14px",
                  marginTop: "4px",
                }}
              >
                {errors.email.message}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label
              htmlFor="experience"
              style={{
                display: "block",
                marginBottom: "4px",
                fontWeight: "500",
              }}
            >
              FE 경력연차 <span aria-label="필수 입력">*</span>
            </label>
            <select
              id="experience"
              {...register("experience", {
                required: "경력연차를 선택해주세요.",
              })}
              aria-invalid={errors.experience ? "true" : "false"}
              aria-describedby={
                errors.experience ? "experience-error" : "experience-help"
              }
              aria-required="true"
              style={{
                width: "100%",
                padding: "8px 12px",
                border: `2px solid ${
                  errors.experience ? "#e53e3e" : "#d1d5db"
                }`,
                borderRadius: "4px",
                fontSize: "16px",
                outline: "none",
                backgroundColor: "white",
              }}
            >
              <option value="">선택해주세요</option>
              <option value="0-3">0~3년</option>
              <option value="4-7">4~7년</option>
              <option value="10+">10년 이상</option>
            </select>
            <div
              id="experience-help"
              style={{
                fontSize: "12px",
                color: "#6b7280",
                marginTop: "2px",
              }}
            >
              Frontend 개발 경력연차를 선택해주세요.
            </div>
            {errors.experience && (
              <div
                id="experience-error"
                role="alert"
                style={{
                  color: "#e53e3e",
                  fontSize: "14px",
                  marginTop: "4px",
                }}
              >
                {errors.experience.message}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label
              htmlFor="githubUrl"
              style={{
                display: "block",
                marginBottom: "4px",
                fontWeight: "500",
              }}
            >
              GitHub 링크{" "}
              <span style={{ color: "#6b7280", fontWeight: "normal" }}>
                (선택)
              </span>
            </label>
            <input
              id="githubUrl"
              type="url"
              {...register("githubUrl", {
                pattern: {
                  value: /^https?:\/\/(www\.)?github\.com\/[a-zA-Z0-9._-]+\/?$/,
                  message: "올바른 GitHub 프로필 URL을 입력해주세요.",
                },
              })}
              aria-invalid={errors.githubUrl ? "true" : "false"}
              aria-describedby={
                errors.githubUrl ? "github-error" : "github-help"
              }
              style={{
                width: "100%",
                padding: "8px 12px",
                border: `2px solid ${errors.githubUrl ? "#e53e3e" : "#d1d5db"}`,
                borderRadius: "4px",
                fontSize: "16px",
                outline: "none",
              }}
            />
            <div
              id="github-help"
              style={{
                fontSize: "12px",
                color: "#6b7280",
                marginTop: "2px",
              }}
            >
              예: https://github.com/username
            </div>
            {errors.githubUrl && (
              <div
                id="github-error"
                role="alert"
                style={{
                  color: "#e53e3e",
                  fontSize: "14px",
                  marginTop: "4px",
                }}
              >
                {errors.githubUrl.message}
              </div>
            )}
          </div>

          {submitMessage && (
            <div
              role="status"
              aria-live="polite"
              style={{
                color: "#059669",
                fontSize: "14px",
                marginBottom: "16px",
                padding: "8px",
                backgroundColor: "#d1fae5",
                borderRadius: "4px",
              }}
            >
              {submitMessage}
            </div>
          )}

          {/* 스크린리더를 위한 라이브 영역 */}
          <div aria-live="polite" aria-atomic="true" className="sr-only">
            {Object.keys(errors).length > 0 &&
              `폼에 ${Object.keys(errors).length}개의 오류가 있습니다.`}
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "flex-end",
            }}
          >
            <button
              type="button"
              onClick={handleCancel}
              aria-label="모달 닫기"
              style={{
                padding: "10px 20px",
                border: "2px solid #d1d5db",
                backgroundColor: "white",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!isValid}
              aria-describedby="submit-help"
              style={{
                padding: "10px 20px",
                border: "none",
                backgroundColor: isValid ? "#3b82f6" : "#9ca3af",
                color: "white",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: isValid ? "pointer" : "not-allowed",
              }}
            >
              제출
            </button>
          </div>
          <div
            id="submit-help"
            style={{
              fontSize: "12px",
              color: "#6b7280",
              marginTop: "8px",
              textAlign: "right",
            }}
          >
            {!isValid && "모든 필수 항목을 올바르게 입력해주세요."}
          </div>
        </form>
      </div>
    </div>
  );
};
