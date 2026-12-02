"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import { Container } from "@/components/Container";
import { cn } from "@/lib/utils";

interface FormErrors {
  displayName?: string;
  email?: string;
  newPassword?: string;
  confirmPassword?: string;
}

const CARD_CLASS =
  "rounded-xl border border-zinc-200 p-6 dark:border-zinc-800";

const PRIMARY_BUTTON =
  "rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500";

const SECONDARY_BUTTON =
  "rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800";

const LABEL_CLASS =
  "text-sm font-medium text-zinc-900 dark:text-zinc-100";

const INPUT_CLASS =
  "w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 outline-none transition-shadow placeholder:text-zinc-400 focus:ring-2 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

const READONLY_CLASS = cn(
  INPUT_CLASS,
  "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400",
);

const ERROR_CLASS = "text-sm text-red-600 dark:text-red-400";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  helpText?: string;
  error?: string;
  autoComplete?: string;
  // Field whose error this inputs should clear on change (optional).
  field?: keyof FormErrors;
  onClearError?: (field: keyof FormErrors) => void;
}

/** Password input with its own show/hide toggle. */
function PasswordField({
  id,
  label,
  value,
  onChange,
  placeholder,
  helpText,
  error,
  autoComplete,
  field,
  onClearError,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            if (field) {
              onClearError?.(field);
            }
          }}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          className={cn(INPUT_CLASS, "pr-24")}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
          aria-pressed={visible}
          className="absolute inset-y-0 right-2 flex items-center rounded-md px-2 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          {visible ? "🙈 Скрыть" : "👁️ Показать"}
        </button>
      </div>
      {error ? (
        <p className={ERROR_CLASS}>{error}</p>
      ) : helpText ? (
        <p className="text-xs text-zinc-500 dark:text-zinc-400">{helpText}</p>
      ) : null}
    </div>
  );
}

export default function ProfileSettingsPage() {
  const [displayName, setDisplayName] = useState("Константин");
  const [email, setEmail] = useState("user@example.com");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const hasAccountErrors = Boolean(errors.displayName || errors.email);
  const hasPasswordErrors = Boolean(errors.newPassword || errors.confirmPassword);

  /** Clear a single field error so the form gives prompt feedback. */
  function clearError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  // Auto-hide the success notice after three seconds.
  useEffect(() => {
    if (!successMessage) {
      return;
    }

    const timer = setTimeout(() => setSuccessMessage(""), 3000);

    return () => clearTimeout(timer);
  }, [successMessage]);

  function handleSaveAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FormErrors = {};

    if (displayName.trim() === "") {
      nextErrors.displayName = "Отображаемое имя обязательно";
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Некорректный email";
    }

    setErrors((prev) => ({
      ...prev,
      ...nextErrors,
      newPassword: "",
      confirmPassword: "",
    }));

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    console.log("Account saved", { displayName, email });
    setSuccessMessage("✅ Изменения сохранены");
  }

  function handleChangePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FormErrors = {};

    if (newPassword.length < 8) {
      nextErrors.newPassword = "Пароль должен содержать минимум 8 символов";
    }

    if (confirmPassword !== newPassword) {
      nextErrors.confirmPassword = "Пароли не совпадают";
    }

    setErrors((prev) => ({
      ...prev,
      ...nextErrors,
      displayName: "",
      email: "",
    }));

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    console.log("Password changed");
    setSuccessMessage("✅ Пароль изменён");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  function handleAvatarUpload() {
    console.log("Avatar uploaded");
  }

  function handleAvatarRemove() {
    console.log("Avatar removed");
  }

  function handleDeactivate() {
    console.log("Account deactivated");
  }

  function handleDelete() {
    console.log("Account deleted");
  }

  return (
    <Container className="pt-8">
      <div className="flex flex-col gap-6">
        <Link
          href="/profile"
          className="self-start text-sm font-medium text-indigo-600 transition-colors hover:underline dark:text-indigo-400"
        >
          ← Вернуться к профилю
        </Link>

        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            ⚙️ Настройки аккаунта
          </h1>
          <p
            role="status"
            className={cn(
              "min-h-6 text-sm text-emerald-600 transition-opacity duration-300 dark:text-emerald-400",
              successMessage ? "opacity-100" : "opacity-0",
            )}
          >
            {successMessage || " "}
          </p>
        </header>

        <section className={CARD_CLASS} aria-labelledby="account-title">
          <h2
            id="account-title"
            className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
          >
            👤 Информация об аккаунте
          </h2>

          <form
            onSubmit={handleSaveAccount}
            className="mt-5 flex flex-col gap-4"
            noValidate
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="username" className={LABEL_CLASS}>
                Имя пользователя
              </label>
              <input
                id="username"
                type="text"
                readOnly
                value="konsthorosh"
                className={READONLY_CLASS}
              />
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Имя пользователя нельзя изменить
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="displayName" className={LABEL_CLASS}>
                Отображаемое имя
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(event) => {
                  setDisplayName(event.target.value);
                  clearError("displayName");
                }}
                placeholder="Ваше имя"
                aria-invalid={errors.displayName ? true : undefined}
                className={INPUT_CLASS}
              />
              {errors.displayName ? (
                <p className={ERROR_CLASS}>{errors.displayName}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className={LABEL_CLASS}>
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError("email");
                }}
                placeholder="your@email.com"
                aria-invalid={errors.email ? true : undefined}
                className={INPUT_CLASS}
              />
              {errors.email ? (
                <p className={ERROR_CLASS}>{errors.email}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1">
              <span className={LABEL_CLASS}>Дата регистрации</span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                20 ноября 2026
              </span>
            </div>

            <button
              type="submit"
              className={cn(PRIMARY_BUTTON, "w-full sm:w-auto")}
              disabled={hasAccountErrors}
            >
              Сохранить изменения
            </button>
          </form>
        </section>

        <section className={CARD_CLASS} aria-labelledby="security-title">
          <h2
            id="security-title"
            className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
          >
            🔒 Безопасность
          </h2>

          <form
            onSubmit={handleChangePassword}
            className="mt-5 flex flex-col gap-4"
            noValidate
          >
            <PasswordField
              id="currentPassword"
              label="Текущий пароль"
              value={currentPassword}
              onChange={setCurrentPassword}
              placeholder="Введите текущий пароль"
              autoComplete="current-password"
            />

            <PasswordField
              id="newPassword"
              label="Новый пароль"
              value={newPassword}
              onChange={setNewPassword}
              placeholder="Введите новый пароль"
              helpText="Минимум 8 символов"
              error={errors.newPassword}
              autoComplete="new-password"
              field="newPassword"
              onClearError={clearError}
            />

            <PasswordField
              id="confirmPassword"
              label="Подтвердите новый пароль"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Повторите новый пароль"
              error={errors.confirmPassword}
              autoComplete="new-password"
              field="confirmPassword"
              onClearError={clearError}
            />

            <button type="submit" className={cn(PRIMARY_BUTTON, "sm:w-auto")} disabled={hasPasswordErrors}>
              Сменить пароль
            </button>

          </form>
        </section>

        <section className={CARD_CLASS} aria-labelledby="avatar-title">
          <h2
            id="avatar-title"
            className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
          >
            🖼️ Аватар
          </h2>

          <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div
              aria-hidden="true"
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-3xl font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              К
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleAvatarUpload}
                  className={SECONDARY_BUTTON}
                >
                  📷 Загрузить новое фото
                </button>
                <button
                  type="button"
                  onClick={handleAvatarRemove}
                  className={SECONDARY_BUTTON}
                >
                  Удалить аватар
                </button>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Рекомендуемый размер: 200x200px. Форматы: JPG, PNG.
              </p>
            </div>
          </div>
        </section>

        <section
          className="rounded-xl border-2 border-red-500 p-6 dark:border-red-700"
          aria-labelledby="danger-title"
        >
          <h2
            id="danger-title"
            className="text-xl font-semibold text-red-600 dark:text-red-400"
          >
            ⚠️ Опасная зона
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Действия в этом разделе нельзя отменить. Будьте осторожны.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDeactivate}
              className={SECONDARY_BUTTON}
            >
              Деактивировать аккаунт
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-lg border border-red-500 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-950/40"
            >
              Удалить аккаунт
            </button>
          </div>

          <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
            Удаление аккаунта приведет к потере всех данных, включая игры и
            историю обменов.
          </p>
        </section>
      </div>
    </Container>
  );
}
