import type { FormEventHandler } from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { RegisterCredentials } from "@/types/auth";

import css from "./RegisterModal.module.css";

interface RegisterModalProps {
  register: UseFormRegister<RegisterCredentials>;
  errors: FieldErrors<RegisterCredentials>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isPasswordVisible: boolean;
  onTogglePassword: () => void;
  onSwitchToLogin: () => void;
  isLoading: boolean;
}

export default function RegisterModal({
  register,
  errors,
  onSubmit,
  isPasswordVisible,
  onTogglePassword,
  onSwitchToLogin,
  isLoading,
}: RegisterModalProps) {
  return (
    <div className={css.container}>
      <h2 className={css.title}>Sign Up</h2>

      <p className={css.description}>
        Before proceeding, please register on our site.
      </p>

      <form className={css.form} onSubmit={onSubmit} noValidate>
        <div className={css.fields}>
          <div className={css.field}>
            <input
              className={css.input}
              type="text"
              placeholder="User Name"
              autoComplete="name"
              {...register("name")}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <p className={css.errorMessage}>{errors.name.message}</p>
            )}
          </div>

          <div className={css.field}>
            <input
              className={css.input}
              type="email"
              placeholder="Email address"
              autoComplete="email"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p className={css.errorMessage}>{errors.email.message}</p>
            )}
          </div>

          <div className={css.field}>
            <input
              className={css.input}
              type="tel"
              placeholder="Phone number"
              autoComplete="tel"
              {...register("phone")}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && (
              <p className={css.errorMessage}>{errors.phone.message}</p>
            )}
          </div>

          <div className={css.field}>
            <div className={css.passwordWrapper}>
              <input
                className={css.input}
                type={isPasswordVisible ? "text" : "password"}
                placeholder="Password"
                autoComplete="new-password"
                {...register("password")}
                aria-invalid={Boolean(errors.password)}
              />

              <button
                className={css.passwordToggle}
                type="button"
                onClick={onTogglePassword}
                aria-label={
                  isPasswordVisible ? "Hide password" : "Show password"
                }
              >
                <svg width="16" height="16" aria-hidden="true">
                  <use
                    href={`/icons/sprite.svg#${
                      isPasswordVisible ? "icon-eye" : "icon-eye-off"
                    }`}
                  />
                </svg>
              </button>
            </div>

            {errors.password && (
              <p className={css.errorMessage}>{errors.password.message}</p>
            )}
          </div>
        </div>

        <button className={css.submitButton} type="submit" disabled={isLoading}>
          {isLoading ? "Signing up..." : "Sign Up"}
        </button>
      </form>

      <p className={css.loginText}>
        Already have an account?{" "}
        <button
          className={css.loginButton}
          type="button"
          onClick={onSwitchToLogin}
        >
          Log in
        </button>
      </p>
    </div>
  );
}
