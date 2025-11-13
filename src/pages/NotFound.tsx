import { Link } from 'react-router-dom';
import { Home, BookOpen, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-block p-6 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-full mb-6">
            <BookOpen className="h-24 w-24 text-amber-400" />
          </div>
          <h1 className="text-9xl font-bold text-emerald-700 mb-4">404</h1>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track with your Quranic learning journey.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all transform hover:scale-105 shadow-lg"
          >
            <Home className="h-5 w-5 mr-2" />
            Go to Homepage
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-700 rounded-lg font-semibold hover:bg-emerald-50 transition-all border-2 border-emerald-700"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Go Back
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/courses"
            className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <h3 className="font-semibold text-gray-900 mb-2">Our Courses</h3>
            <p className="text-sm text-gray-600">Explore our comprehensive Quran courses</p>
          </Link>
          <Link
            to="/about"
            className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <h3 className="font-semibold text-gray-900 mb-2">About Us</h3>
            <p className="text-sm text-gray-600">Learn more about our academy</p>
          </Link>
          <Link
            to="/contact"
            className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <h3 className="font-semibold text-gray-900 mb-2">Contact</h3>
            <p className="text-sm text-gray-600">Get in touch with us</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

