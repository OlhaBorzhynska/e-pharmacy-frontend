"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import { loginUser } from "@/redux/slices/authSlice";
import { fetchCart } from "@/redux/slices/cartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  loginValidationSchema,
  type LoginFormValues,
} from "@/validation/authValidation";

import css from "./LoginPage.module.css";
import Loader from "@/components/Loader/Loader";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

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

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await dispatch(loginUser(values)).unwrap();
      await dispatch(fetchCart()).unwrap();

      toast.success("Welcome back!");
      router.push("/");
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
    <section className={css.loginSection}>
      <span className={css.decoration} aria-hidden="true">
        <span />
        <span />
        <span />
      </span>

      <div className="container">
        <div className={css.desktopWrapper}>
          <div className={css.intro}>
            <h1 className={css.title}>
              Your medication, delivered Say goodbye to all{" "}
              <span className={css.accent}>your healthcare</span> worries with
              us
            </h1>
            <Image
              src="/images/login-register-img.png"
              alt=""
              width={150}
              height={150}
              priority
              className={css.image}
            />
          </div>

          <form
            className={css.form}
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            noValidate
          >
            <div className={css.fields}>
              <div className={css.field}>
                <input
                  id="email"
                  type="email"
                  placeholder="Email address"
                  autoComplete="email"
                  {...register("email")}
                  aria-invalid={Boolean(errors.email)}
                />

                {errors.email && (
                  <span className={css.error}>{errors.email.message}</span>
                )}
              </div>

              <div className={css.field}>
                <div className={css.passwordWrapper}>
                  <input
                    id="password"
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
                  <span className={css.error}>{errors.password.message}</span>
                )}
              </div>
            </div>

            <div className={css.btnLinkWrapper}>
              <button
                className={css.submitButton}
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? <Loader size="small" color="white" /> : "Log in"}
              </button>

              <Link href="/register" className={css.registerText}>
                Don&apos;t have an account?
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
