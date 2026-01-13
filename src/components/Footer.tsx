export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="text-center text-sm md:text-base">
          <p>© {currentYear} Bortakväll. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
