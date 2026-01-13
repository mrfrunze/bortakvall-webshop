import { useSearchParams, Link } from "react-router-dom";

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <section className="max-w-2xl mx-auto text-center py-6 md:py-8">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
          Tack för din beställning!
        </h1>

        {orderId && (
          <div className="mb-6 md:mb-8">
            <p className="text-lg md:text-xl text-gray-700 mb-2">
              Ditt ordernummer är:
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-green-600">
              {orderId}
            </p>
          </div>
        )}

        <Link
          to="/products"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 md:py-4 md:px-8 rounded-lg transition-colors text-base md:text-lg cursor-pointer"
        >
          Tillbaka till produkter
        </Link>
      </div>
    </section>
  );
}
