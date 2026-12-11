"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { checkoutCart } from "@/redux/slices/cartSlice";
import { checkoutValidationSchema } from "@/validation/cartValidation";
import type { CheckoutCredentials } from "@/types/cart";
import css from "./CheckoutForm.module.css";
import Loader from "../Loader/Loader";

export default function CheckoutForm() {
  const dispatch = useAppDispatch();

  const items = useAppSelector((state) => state.cart.items);
  const isLoading = useAppSelector((state) => state.cart.isLoading);

  const total = items.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0,
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CheckoutCredentials>({
    resolver: yupResolver(checkoutValidationSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      paymentMethod: "Cash On Delivery",
    },
  });

  const onSubmit = async (values: CheckoutCredentials) => {
    try {
      await dispatch(checkoutCart(values)).unwrap();

      toast.success("Your order has been placed successfully!");
      reset();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to place your order. Please try again.",
      );
    }
  };

  return (
    <form
      className={css.checkoutForm}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <section className={css.section}>
        <h2 className={css.title}>Enter shipping info</h2>

        <p className={css.description}>
          Enter your delivery address where you get the product. You can also
          send any other location where you send the products.
        </p>

        <div className={css.fields}>
          <div className={css.field}>
            <label className={css.label} htmlFor="name">
              Name
            </label>
            <input
              className={css.input}
              id="name"
              type="text"
              placeholder="Enter text"
              {...register("name")}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className={css.error}>{errors.name.message}</p>}
          </div>

          <div className={css.field}>
            <label className={css.label} htmlFor="email">
              Email
            </label>
            <input
              className={css.input}
              id="email"
              type="email"
              placeholder="Enter text"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p className={css.error}>{errors.email.message}</p>
            )}
          </div>

          <div className={css.field}>
            <label className={css.label} htmlFor="phone">
              Phone
            </label>
            <input
              className={css.input}
              id="phone"
              type="tel"
              placeholder="Enter text"
              {...register("phone")}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && (
              <p className={css.error}>{errors.phone.message}</p>
            )}
          </div>

          <div className={css.field}>
            <label className={css.label} htmlFor="address">
              Address
            </label>
            <input
              className={css.input}
              id="address"
              type="text"
              placeholder="Enter text"
              {...register("address")}
              aria-invalid={Boolean(errors.address)}
            />
            {errors.address && (
              <p className={css.error}>{errors.address.message}</p>
            )}
          </div>
        </div>
      </section>

      <hr className={css.divider} />

      <section className={css.section}>
        <h2 className={css.title}>Payment method</h2>

        <p className={css.description}>
          You can pay us in a multiple way in our payment gateway system.
        </p>

        <div className={css.paymentOptions}>
          <label className={css.radioLabel}>
            <input
              className={css.radio}
              type="radio"
              value="Cash On Delivery"
              {...register("paymentMethod")}
            />
            <span>Cash On Delivery</span>
          </label>

          <label className={css.radioLabel}>
            <input
              className={css.radio}
              type="radio"
              value="Bank"
              {...register("paymentMethod")}
            />
            <span>Bank</span>
          </label>
        </div>

        {errors.paymentMethod && (
          <p className={css.error}>{errors.paymentMethod.message}</p>
        )}
      </section>

      <hr className={css.divider} />

      <section className={css.section}>
        <h2 className={css.title}>Order details</h2>

        <p className={css.description}>
          Shipping and additional costs are calculated based on values you have
          entered.
        </p>

        <div className={css.total}>
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <button
          className={css.submitButton}
          type="submit"
          disabled={isLoading || items.length === 0}
        >
          {isLoading ? <Loader size="small" color="white" /> : "Place order"}
        </button>
      </section>
    </form>
  );
}
