import * as yup from "yup";

export const registerValidationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(50, "Name must contain no more than 50 characters")
    .required("Name is required"),

  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),

  phone: yup
    .string()
    .trim()
    .matches(/^\+?[1-9]\d{7,14}$/, {
      message: "Enter a valid phone number",
      excludeEmptyString: true,
    })
    .required("Phone number is required"),

  password: yup
    .string()
    .min(8, "Password must contain at least 8 characters")
    .matches(/[a-z]/, "Password must contain a lowercase letter")
    .matches(/[A-Z]/, "Password must contain an uppercase letter")
    .matches(/\d/, "Password must contain a number")
    .matches(
      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
      "Password must contain a special character",
    )
    .required("Password is required"),
});

export type RegisterFormValues = yup.InferType<typeof registerValidationSchema>;

export const loginValidationSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),

  password: yup.string().required("Password is required"),
});

export type LoginFormValues = yup.InferType<typeof loginValidationSchema>;
