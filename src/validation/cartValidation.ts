import * as yup from "yup";

export const checkoutValidationSchema = yup.object({
  name: yup.string().trim().required("Name is required"),

  email: yup
    .string()
    .trim()
    .email("Enter a valid email")
    .required("Email is required"),

  phone: yup
    .string()
    .trim()
    .matches(/^\+?[1-9]\d{7,14}$/, "Enter a valid phone number")
    .required("Phone is required"),

  address: yup.string().trim().required("Address is required"),

  paymentMethod: yup
    .mixed<"Cash On Delivery" | "Bank">()
    .oneOf(["Cash On Delivery", "Bank"])
    .required("Choose a payment method"),
});
