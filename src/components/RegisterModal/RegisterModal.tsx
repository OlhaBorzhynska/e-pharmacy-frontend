"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import type { RegisterFormValues } from "@/validation/authValidation";
import { registerValidationSchema } from "@/validation/authValidation";
import { useAppDispatch } from "@/redux/hooks";
import { registerUser } from "@/redux/slices/authSlice";

import css from "./RegisterModal.module.css";
import Loader from "../Loader/Loader";

interface RegisterModalProps {
  onSwitchToLogin: () => void;
}

export default function RegisterModal({ onSwitchToLogin }: RegisterModalProps) {
  const dispatch = useAppDispatch();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerValidationSchema),
    mode: "onChange",
  });

  const onRegisterSubmit: SubmitHandler<RegisterFormValues> = async (
    values,
  ) => {
    try {
      setIsRegistering(true);

      await dispatch(registerUser(values)).unwrap();

      toast.success("Registration successful! Please log in.");
      onSwitchToLogin();
    } catch {
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className={css.container}>
      <h2 className={css.title}>Sign Up</h2>

      <p className={css.description}>
        Before proceeding, please register on our site.
      </p>

      <form
        className={css.form}
        onSubmit={handleSubmit(onRegisterSubmit)}
        noValidate
      >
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
                onClick={() => setIsPasswordVisible((prev) => !prev)}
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

        <button
          className={css.submitButton}
          type="submit"
          disabled={isRegistering}
        >
          {isRegistering ? <Loader size="small" color="white" /> : "Sign Up"}
        </button>
      </form>

      <button className={css.loginText} type="button" onClick={onSwitchToLogin}>
        Already have an account?
      </button>
    </div>
  );
}
