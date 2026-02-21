"use client";

import { useForm } from "react-hook-form";
import { Button } from "../button";
import styles from "./styles.module.scss";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  consent: boolean;
};

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<ContactFormData>({
    mode: "onChange",
    defaultValues: {
      name: "",

      email: "",
      phone: "",
      consent: false,
    },
  });

  const consent = watch("consent");

  const phoneMask = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 11); // Максимум 11 цифр
    if (cleaned.length === 0) return "";
    if (cleaned.length === 1) return `+ ${cleaned}`;
    if (cleaned.length === 2) return `+ ${cleaned[0]} (${cleaned[1]}`;
    if (cleaned.length <= 5)
      return `+ ${cleaned[0]} (${cleaned.slice(1, 4).padEnd(3, "")}${cleaned.slice(1).length > 3 ? ")" : ""}${cleaned.length > 4 ? " " : ""}${cleaned.slice(4)}`;
    if (cleaned.length <= 8)
      return `+ ${cleaned[0]} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7).padEnd(3, "")}${cleaned.length > 7 ? " " : ""}${cleaned.slice(7)}`;
    if (cleaned.length <= 10)
      return `+ ${cleaned[0]} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)} ${cleaned.slice(7, 9).padEnd(2, "")}${cleaned.length > 9 ? " " : ""}${cleaned.slice(9)}`;
    return `+ ${cleaned[0]} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)} ${cleaned.slice(7, 9)} ${cleaned.slice(9, 11)}`;
  };

  const onSubmit = (data: ContactFormData) => {
    console.log("Форма отправлена:");
    console.log(`Имя: ${data.name}`);
    console.log(`Email: ${data.email}`);
    console.log(`Телефон: ${data.phone}`);
    console.log(`Согласие на обработку данных: ${data.consent}`);
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Связаться с нами</h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.formGroup}>
            <input
              type="text"
              placeholder="Имя"
              {...register("name", {
                required: "Имя обязательно",
              })}
              className={errors.name ? styles.inputError : ""}
            />
            {errors.name && (
              <span className={styles.error}>{errors.name.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <input
              type="email"
              placeholder="Email"
              {...register("email", {
                required: "Email обязателен",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Некорректный email",
                },
              })}
              className={errors.email ? styles.inputError : ""}
            />
            {errors.email && (
              <span className={styles.error}>{errors.email.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <input
              type="tel"
              placeholder="+ х (ххх) ххх хх хх"
              maxLength={19}
              {...register("phone", {
                required: "Телефон обязателен",
                minLength: {
                  value: 19,
                  message: "Телефон должен быть полным",
                },
              })}
              onChange={(e) => {
                const target = e.target as HTMLInputElement;
                target.value = phoneMask(target.value);
              }}
              className={errors.phone ? styles.inputError : ""}
            />
            {errors.phone && (
              <span className={styles.error}>{errors.phone.message}</span>
            )}
          </div>

          <div className={styles.checkboxGroup}>
            <input
              type="checkbox"
              id="consent"
              {...register("consent", {
                required: "Согласие обязательно",
              })}
              
            />
            <label htmlFor="consent">
              Я согласен (-а) на обработку персональных данных
            </label>
          </div>
          {errors.consent && (
            <span className={styles.error}>{errors.consent.message}</span>
          )}

          <Button 
            type="submit"
            disabled={!consent}
            variant="dark"
            className={styles.submitBtn}
          >
            Отправить
          </Button>
        </form>
      </div>
    </div>
  );
};
