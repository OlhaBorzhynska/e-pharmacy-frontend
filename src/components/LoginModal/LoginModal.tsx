"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import {
  loginValidationSchema,
  type LoginFormValues,
} from "@/validation/authValidation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loginUser } from "@/redux/slices/authSlice";
import { fetchCart } from "@/redux/slices/cartSlice";

import css from "./LoginModal.module.css";
import Loader from "../Loader/Loader";

interface LoginModalProps {
  onSwitchToRegister: () => void;
  onClose: () => void;
}

export default function LoginModal({
  onSwitchToRegister,
  onClose,
}: LoginModalProps) {
  const dispatch = useAppDispatch();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isLoading = useAppSelector((state) => state.auth.isLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginValidationSchema),
    mode: "onBlur",
  });

  const onLoginSubmit: SubmitHandler<LoginFormValues> = async (values) => {
    try {
      await dispatch(loginUser(values)).unwrap();
      await dispatch(fetchCart()).unwrap();

      toast.success("Welcome back!");
      onClose();
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Login failed. Please try again.",
      );
    }
  };

  const onInvalid = () => {
    toast.error("Please check the entered information.");
  };

  return (
    <div className={css.container}>
      <h2 className={css.title}>Log in to your account</h2>

      <p className={css.description}>
        Please login to your account before continuing.
      </p>

      <form
        className={css.form}
        onSubmit={handleSubmit(onLoginSubmit, onInvalid)}
        noValidate
      >
        <div className={css.fields}>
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
            <div className={css.passwordWrapper}>
              <input
                className={css.input}
                type={isPasswordVisible ? "text" : "password"}
                placeholder="Password"
                autoComplete="current-password"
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

        <button className={css.submitButton} type="submit" disabled={isLoading}>
          {isLoading ? <Loader size="small" color="white" /> : "Log in"}
        </button>
      </form>

      <button
        className={css.registerText}
        type="button"
        onClick={onSwitchToRegister}
      >
        Don&apos;t have an account?
      </button>
    </div>
  );
}
