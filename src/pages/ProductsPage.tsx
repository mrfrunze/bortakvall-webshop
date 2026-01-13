import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store";
import { Link, useSearchParams } from "react-router-dom";
import { getProducts } from "../services/products.service";
import type { ProductListItem } from "../types/api";
import { addToCart } from "../store/cart/cartSlice";
import { toast } from "react-toastify";
import { getProductsByTag } from "../services/tags.service";

export default function ProductsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const tagId = searchParams.get("tag");

  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const data = tagId
        ? await getProductsByTag(Number(tagId))
        : await getProducts();

      setProducts(data);
    };

    load()
      .catch((err: unknown) => {
        if (err && typeof err === 'object' && 'message' in err) {
          setError((err as { message: string }).message);
        } else {
          setError("Something went wrong");
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [tagId]);

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-gray-600">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-red-600">Error: {error}</p>
      </div>
    );
  }

  return (
    <section>
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 md:mb-8">
        Products
      </h1>

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
        {products.map((product) => (
          <li
            key={product.id}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col"
          >
            <Link
              to={`/products/${product.id}`}
              className="block cursor-pointer flex flex-col flex-1"
            >
              <img
                src={`https://www.bortakvall.se${product.images.thumbnail}`}
                alt={product.name}
                className="w-full h-48 md:h-56 lg:h-64 object-cover"
              />

              <div className="p-4 flex flex-col flex-1">
                <h2 className="text-base md:text-lg font-semibold text-gray-800 line-clamp-2 text-center mb-2">
                  {product.name}
                </h2>

                <p className="text-lg md:text-xl font-bold text-gray-900 mb-4 text-center">
                  {product.price} kr
                </p>
              </div>
            </Link>

            <div className="p-4 pt-0">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  dispatch(
                    addToCart({
                      product_id: product.id,
                      name: product.name,
                      price: product.price,
                      thumbnail: product.images.thumbnail,
                      qty: 1,
                    })
                  );
                  toast.success("Product added to cart");
                }}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm md:text-base cursor-pointer"
              >
                Add to cart
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
