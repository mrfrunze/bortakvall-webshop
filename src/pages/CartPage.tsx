import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import type { AppDispatch } from "../store";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../store/cart/cartSlice";
import {
  selectCartItems,
  selectCartTotal,
} from "../store/cart/selectors";

export default function CartPage() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  if (items.length === 0) {
    return (
      <div className="text-center py-12 md:py-16 lg:py-20">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
          Cart
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8">
          Your cart is empty
        </p>
        <Link
          to="/products"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 md:py-4 md:px-8 rounded-lg text-base md:text-lg transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 md:mb-8">
        Cart
      </h1>

      <ul className="space-y-4 md:space-y-6 mb-6 md:mb-8">
        {items.map((item) => (
          <li
            key={item.product_id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 md:p-6"
          >
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <Link
                to={`/products/${item.product_id}`}
                className="flex-shrink-0 self-center sm:self-start"
              >
                <img
                  src={`https://www.bortakvall.se${item.thumbnail}`}
                  alt={item.name}
                  className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 object-cover rounded-lg cursor-pointer"
                />
              </Link>

              <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-1 text-center sm:text-left">
                  <Link
                    to={`/products/${item.product_id}`}
                    className="block mb-2 hover:text-green-600 transition-colors"
                  >
                    <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                      {item.name}
                    </h2>
                  </Link>
                  <p className="text-base md:text-lg font-bold text-gray-900">
                    {item.price} kr
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 w-full sm:w-auto">
                  <div className="flex items-center gap-3 md:gap-4 border border-gray-300 rounded-lg max-[639px]:w-[260px] justify-center">
                    <button
                      onClick={() => dispatch(decreaseQty(item.product_id))}
                      className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-lg md:text-xl font-bold text-gray-700 hover:bg-gray-100 rounded-l-lg transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      –
                    </button>
                    <span className="w-8 md:w-10 text-center text-base md:text-lg font-semibold text-gray-800">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => dispatch(increaseQty(item.product_id))}
                      className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-lg md:text-xl font-bold text-gray-700 hover:bg-gray-100 rounded-r-lg transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => dispatch(removeFromCart(item.product_id))}
                    className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 md:py-2.5 md:px-5 rounded-lg text-sm md:text-base transition-colors cursor-pointer max-[639px]:w-[260px] whitespace-nowrap"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="border-t-2 border-gray-300 pt-6 md:pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 md:gap-6 mb-6 md:mb-8">
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">
            Total: <span className="text-green-600">{total} kr</span>
          </p>
          <Link
            to="/checkout"
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 md:py-4 md:px-8 rounded-lg text-base md:text-lg transition-colors text-center cursor-pointer"
          >
            Gå till kassan
          </Link>
        </div>
      </div>
    </section>
  );
}
