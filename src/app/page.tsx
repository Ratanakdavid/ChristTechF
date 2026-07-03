import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            ChristTech
          </span>
        </h1>
        <p className="text-gray-500 mb-8">
          High-performance computer hardware and accessories.
        </p>
        <Link
          href="/categories"
          className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium px-6 py-3 rounded-lg hover:opacity-90 transition"
        >
          Browse Categories
        </Link>
      </div>
    </div>
  );
}
