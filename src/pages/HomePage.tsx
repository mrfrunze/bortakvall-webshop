import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto text-center py-12 md:py-16 lg:py-20">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 md:mb-8">
        Welcome to Bortakväll
      </h1>
      <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 md:mb-12">
        Discover our amazing selection of products
      </p>
      <Link
        to="/products"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 md:py-4 md:px-12 rounded-lg text-lg md:text-xl transition-colors shadow-lg hover:shadow-xl"
      >
        View Products
      </Link>
    </div>
  );
}
