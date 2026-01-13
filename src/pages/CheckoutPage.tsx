import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema, type CheckoutFormValues } from "../types/forms";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../store";
import { selectCartItems, selectCartTotal } from "../store/cart/selectors";
import { clearCart } from "../store/cart/cartSlice";
import { createOrder } from "../services/orders.service";
import { toast } from "react-toastify";

export default function CheckoutPage() {
  const savedCustomer = localStorage.getItem("customer");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: savedCustomer
      ? JSON.parse(savedCustomer)
      : undefined,
  });

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const items = useSelector(selectCartItems);
  const orderTotal = useSelector(selectCartTotal);

  const onSubmit = async (data: CheckoutFormValues) => {
    if (items.length === 0) return;

    const orderRequest = {
      ...data,
      order_total: orderTotal,
      order_items: items.map((item) => ({
        product_id: item.product_id,
        qty: item.qty,
        item_price: item.price,
        item_total: item.price * item.qty,
      })),
    };

    try {
      const userId = "102";
      const response = await createOrder(userId, orderRequest);

      dispatch(clearCart());
      localStorage.setItem("customer", JSON.stringify(data));
      navigate(`/order/success?orderId=${response.id}`);
    } catch (err: unknown) {
      const error = err as { message?: string };
      toast.error(error?.message ?? "Order failed");
    }
  };

  return (
    <section className="max-w-2xl mx-auto">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 md:mb-8">
        Checkout
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label
              htmlFor="customer_first_name"
              className="block text-sm md:text-base font-medium text-gray-700 mb-2"
            >
              First name
            </label>
            <input
              id="customer_first_name"
              type="text"
              {...register("customer_first_name")}
              className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-base md:text-lg"
            />
            {errors.customer_first_name && (
              <p className="mt-1 text-sm text-red-600">
                {errors.customer_first_name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="customer_last_name"
              className="block text-sm md:text-base font-medium text-gray-700 mb-2"
            >
              Last name
            </label>
            <input
              id="customer_last_name"
              type="text"
              {...register("customer_last_name")}
              className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-base md:text-lg"
            />
            {errors.customer_last_name && (
              <p className="mt-1 text-sm text-red-600">
                {errors.customer_last_name.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="customer_address"
            className="block text-sm md:text-base font-medium text-gray-700 mb-2"
          >
            Address
          </label>
          <input
            id="customer_address"
            type="text"
            {...register("customer_address")}
            className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-base md:text-lg"
          />
          {errors.customer_address && (
            <p className="mt-1 text-sm text-red-600">
              {errors.customer_address.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label
              htmlFor="customer_postcode"
              className="block text-sm md:text-base font-medium text-gray-700 mb-2"
            >
              Postcode
            </label>
            <input
              id="customer_postcode"
              type="text"
              {...register("customer_postcode")}
              className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-base md:text-lg"
            />
            {errors.customer_postcode && (
              <p className="mt-1 text-sm text-red-600">
                {errors.customer_postcode.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="customer_city"
              className="block text-sm md:text-base font-medium text-gray-700 mb-2"
            >
              City
            </label>
            <input
              id="customer_city"
              type="text"
              {...register("customer_city")}
              className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-base md:text-lg"
            />
            {errors.customer_city && (
              <p className="mt-1 text-sm text-red-600">
                {errors.customer_city.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="customer_email"
            className="block text-sm md:text-base font-medium text-gray-700 mb-2"
          >
            Email
          </label>
          <input
            id="customer_email"
            type="email"
            {...register("customer_email")}
            className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-base md:text-lg"
          />
          {errors.customer_email && (
            <p className="mt-1 text-sm text-red-600">
              {errors.customer_email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="customer_phone"
            className="block text-sm md:text-base font-medium text-gray-700 mb-2"
          >
            Phone <span className="text-gray-500">(optional)</span>
          </label>
          <input
            id="customer_phone"
            type="tel"
            {...register("customer_phone")}
            className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-base md:text-lg"
          />
          {errors.customer_phone && (
            <p className="mt-1 text-sm text-red-600">
              {errors.customer_phone.message}
            </p>
          )}
        </div>

        <div className="border-t-2 border-gray-300 pt-6 md:pt-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 md:gap-6 mb-6 md:mb-8">
            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">
              Total: <span className="text-green-600">{orderTotal} kr</span>
            </p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 md:py-4 md:px-8 rounded-lg transition-colors text-base md:text-lg cursor-pointer"
        >
          Place order
        </button>
      </form>
    </section>
  );
}
