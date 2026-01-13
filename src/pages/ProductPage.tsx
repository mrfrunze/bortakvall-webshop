import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store";
import { Link } from "react-router-dom";
import { getProduct } from "../services/products.service";
import type { ProductDetails } from "../types/api";
import { addToCart } from "../store/cart/cartSlice";
import { toast } from "react-toastify";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();

  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    getProduct(Number(id))
      .then((data) => {
        setProduct(data);
      })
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
  }, [id]);

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-gray-600">Loading product...</p>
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

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-gray-600">Product not found</p>
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
        <div className="flex justify-center md:justify-start">
          <img
            src={`https://www.bortakvall.se${product.images.large}`}
            alt={product.name}
            className="w-full max-w-md md:max-w-lg lg:max-w-xl rounded-lg shadow-lg object-cover"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
            {product.name}
          </h1>

          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 md:mb-8">
            {product.price} kr
          </p>

          <div
            className="text-gray-700 mb-6 md:mb-8 prose prose-sm md:prose-base max-w-none"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />

          {product.tags && product.tags.length > 0 && (
            <div className="mb-6 md:mb-8">
              <h2 className="text-sm md:text-base font-semibold text-gray-600 mb-3">
                Tags:
              </h2>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {product.tags.map((tag) => (
                  <Link
                    key={tag.id}
                    to={`/products?tag=${tag.id}`}
                    className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 px-3 py-1 md:px-4 md:py-2 rounded-full text-sm md:text-base font-medium transition-colors cursor-pointer"
                  >
                    {tag.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => {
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
            className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 md:py-4 md:px-8 rounded-lg transition-colors text-base md:text-lg cursor-pointer mt-auto"
          >
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
}
