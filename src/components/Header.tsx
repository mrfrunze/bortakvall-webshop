import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";
import { selectCartItems } from "../store/cart/selectors";

export default function Header() {
  const items = useSelector(selectCartItems);
  const cartCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 hover:text-gray-600 transition-colors"
          >
            Bortakväll
          </Link>

          <nav className="flex items-center gap-4 md:gap-6 lg:gap-8">
            <Link
              to="/products"
              className="text-sm md:text-base lg:text-lg text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Products
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-2 text-sm md:text-base lg:text-lg text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              <FaShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
              <span className="hidden sm:inline">Cart</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
