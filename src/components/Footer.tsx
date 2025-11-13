import { Link } from 'react-router-dom';
import { BookOpen, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo Column */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">NOOR-UL-QURAN</h3>
                <p className="text-sm text-emerald-200">Academy</p>
              </div>
            </div>
            <p className="text-emerald-200 text-sm leading-relaxed">
              Professional online Quran education with certified instructors. Learn from anywhere, anytime.
            </p>
          </div>

          {/* Our Courses Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Our Courses</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/courses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Find a Course
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Quran Basics
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Quran & Tajweed
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Quran Recitation
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Arabic Studies
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Islamic Studies
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Kids Program
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Adult Program
                </Link>
              </li>
              <li>
                <Link to="/signin" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Student Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Support Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Help & Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/refund" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Student Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & More Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Resources & More</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/blog" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/dictionary" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Free Arabic Dictionary
                </Link>
              </li>
              <li>
                <Link to="/books" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Recommended Books
                </Link>
              </li>
              <li>
                <Link to="/verses" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Quranic Verses
                </Link>
              </li>
              <li>
                <Link to="/spotlight" className="text-emerald-200 hover:text-amber-400 transition text-sm">
                  Student Spotlight
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-3 text-white">Follow Us</h5>
              <div className="flex space-x-3">
                <a
                  href="#"
                  className="bg-emerald-700 p-2.5 rounded-full hover:bg-amber-400 hover:text-emerald-900 transition"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="bg-emerald-700 p-2.5 rounded-full hover:bg-amber-400 hover:text-emerald-900 transition"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="bg-emerald-700 p-2.5 rounded-full hover:bg-amber-400 hover:text-emerald-900 transition"
                  aria-label="Youtube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="bg-emerald-700 p-2.5 rounded-full hover:bg-amber-400 hover:text-emerald-900 transition"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-700 mt-8 pt-8 text-center">
          <p className="text-emerald-200 text-sm">
            Copyright © {new Date().getFullYear()}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
