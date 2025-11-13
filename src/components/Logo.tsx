import { Link } from 'react-router-dom';
import { BookOpen, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Logo() {
  return (
    <Link to="/" className="flex items-center space-x-3 group" aria-label="Noor-ul-Quran Academy Home">
      <motion.div
        className="relative"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-full blur opacity-50 group-hover:opacity-75 transition"></div>
        <div className="relative bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-900 p-2.5 rounded-full shadow-lg">
          <BookOpen className="h-7 w-7 text-amber-400" />
          <motion.div
            className="absolute -top-1 -right-1"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
          </motion.div>
        </div>
      </motion.div>
      <div className="flex flex-col">
        <motion.span
          className="text-2xl font-bold bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 bg-clip-text text-transparent"
          whileHover={{ scale: 1.05 }}
        >
          Noor-ul-Quran
        </motion.span>
        <span className="text-xs text-gray-600 -mt-1 font-medium">Academy</span>
      </div>
    </Link>
  );
}

