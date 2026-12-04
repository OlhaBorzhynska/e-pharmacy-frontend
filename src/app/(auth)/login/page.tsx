"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import { loginUser } from "@/redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  loginValidationSchema,
  type LoginFormValues,
} from "@/validation/authValidation";

import css from "./LoginPage.module.css";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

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
      <div className={css.container}>
        <div className={css.intro}>
          <div className={css.headingWrapper}>
            <h1 className={css.title}>Your medication, delivered</h1>

            <Image
              src="/images/login-register-img.png"
              alt=""
              width={150}
              height={150}
              priority
              className={css.image}
            />
          </div>

          <p className={css.description}>
            Say goodbye to all your healthcare worries with us
          </p>
        </div>

        <form
          className={css.form}
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          noValidate
        >
          <div className={css.fields}>
            <div className={css.field}>
              <label htmlFor="email">Email</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                {...register("email")}
                aria-invalid={Boolean(errors.email)}
              />

              {errors.email && (
                <span className={css.error}>{errors.email.message}</span>
              )}
            </div>

            <div className={css.field}>
              <label htmlFor="password">Password</label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                {...register("password")}
                aria-invalid={Boolean(errors.password)}
              />

              {errors.password && (
                <span className={css.error}>{errors.password.message}</span>
              )}
            </div>
          </div>

          <button
            className={css.submitButton}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Log in"}
          </button>

          <p className={css.registerText}>
            Don`t have an account?{" "}
            <Link href="/register" className={css.registerLink}>
              Register
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
