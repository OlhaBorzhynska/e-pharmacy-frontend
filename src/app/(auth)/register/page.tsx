"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import { registerUser } from "@/redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  registerValidationSchema,
  type RegisterFormValues,
} from "@/validation/authValidation";

import css from "./RegisterPage.module.css";

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const isLoading = useAppSelector((state) => state.auth.isLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerValidationSchema),
    mode: "onBlur",
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await dispatch(registerUser(values)).unwrap();

      toast.success("Registration successful! Please log in.");
      router.push("/login");
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Registration failed. Please try again.",
      );
    }
  };

  return (
    <section className={css.registerSection}>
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

        <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className={css.fields}>
            <div className={css.field}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                autoComplete="name"
                {...register("name")}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && (
                <span className={css.error}>{errors.name.message}</span>
              )}
            </div>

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
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                placeholder="+380..."
                autoComplete="tel"
                {...register("phone")}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && (
                <span className={css.error}>{errors.phone.message}</span>
              )}
            </div>

            <div className={css.field}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="new-password"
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
            {isLoading ? "Registering..." : "Register"}
          </button>

          <p className={css.loginText}>
            Already have an account?{" "}
            <Link href="/login" className={css.loginLink}>
              Log in
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
