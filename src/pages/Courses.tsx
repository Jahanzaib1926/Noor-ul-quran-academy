import { Link } from 'react-router-dom';
import { BookOpen, Clock, Users, CheckCircle, Star, GraduationCap, Sparkles, Heart, Globe, Award, BookMarked } from 'lucide-react';
import { motion } from 'framer-motion';
import ImageWithFallback from '../components/ImageWithFallback';
import { imageUrls } from '../utils/imageUrls';

export default function Courses() {
  const courses = [
    {
      id: 1,
      title: 'Qaida Foundation',
      subtitle: 'Learn to Read Arabic',
      description: 'Perfect starting point for beginners. Learn Arabic alphabets, vowels, and basic reading skills with our comprehensive Qaida program.',
      duration: '3-6 months',
      level: 'Beginner',
      students: '200+',
      rating: 4.9,
      icon: BookOpen,
      features: [
        'Arabic alphabet recognition',
        'Vowel movements (Harakat)',
        'Letter joining and forms',
        'Basic reading practice',
        'Weekly assessments',
      ],
      color: 'from-blue-600 to-blue-800',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      id: 2,
      title: 'Quran Recitation with Tajweed',
      subtitle: 'Master Perfect Pronunciation',
      description: 'Learn to recite the Holy Quran with proper Tajweed rules. Focus on Makharij, characteristics of letters, and beautification of recitation.',
      duration: '6-12 months',
      level: 'Intermediate',
      students: '350+',
      rating: 5.0,
      icon: Sparkles,
      features: [
        'Complete Tajweed rules',
        'Makharij (articulation points)',
        'Letter characteristics',
        'Recitation practice',
        'Mistake correction',
      ],
      color: 'from-emerald-600 to-emerald-800',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
    },
    {
      id: 3,
      title: 'Hifz Program',
      subtitle: 'Memorize the Holy Quran',
      description: 'Comprehensive memorization program with proven techniques. Expert guidance for retaining and reviewing Quranic verses.',
      duration: '2-4 years',
      level: 'Advanced',
      students: '150+',
      rating: 5.0,
      icon: Heart,
      features: [
        'Systematic memorization plan',
        'Daily revision schedule',
        'Memory retention techniques',
        'Regular testing',
        'Completion certificate',
      ],
      color: 'from-amber-600 to-amber-800',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
    },
    {
      id: 4,
      title: 'Tafseer & Translation',
      subtitle: 'Understand the Quran',
      description: 'Deep dive into Quranic meanings and interpretations. Learn word-by-word translation and context of revelation.',
      duration: '12-18 months',
      level: 'Intermediate',
      students: '180+',
      rating: 4.8,
      icon: BookMarked,
      features: [
        'Word-by-word translation',
        'Tafseer of selected Surahs',
        'Historical context',
        'Application in daily life',
        'Discussion sessions',
      ],
      color: 'from-purple-600 to-purple-800',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
    {
      id: 5,
      title: 'Islamic Studies for Kids',
      subtitle: 'Fun Learning for Children',
      description: 'Engaging Islamic education designed specifically for children. Interactive lessons covering basics of Islam, Duas, and moral values.',
      duration: '6-9 months',
      level: 'Kids (5-12 years)',
      students: '280+',
      rating: 4.9,
      icon: GraduationCap,
      features: [
        'Basic Islamic knowledge',
        'Daily Duas and prayers',
        'Stories of Prophets',
        'Islamic manners (Adab)',
        'Interactive activities',
      ],
      color: 'from-pink-600 to-pink-800',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200',
    },
    {
      id: 6,
      title: 'Adult Beginner Program',
      subtitle: 'Never Too Late to Learn',
      description: 'Specially designed for adult learners starting their Quranic journey. Patient approach with flexible timings.',
      duration: '4-8 months',
      level: 'Adult Beginner',
      students: '120+',
      rating: 5.0,
      icon: Globe,
      features: [
        'Flexible scheduling',
        'Patient teaching method',
        'From basics to fluency',
        'One-on-one attention',
        'Progress tracking',
      ],
      color: 'from-teal-600 to-teal-800',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">☪</div>
          <div className="absolute bottom-10 right-10 text-7xl">✿</div>
        </div>
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block mb-4 px-4 py-2 bg-emerald-700 rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-amber-400 text-sm font-medium flex items-center gap-2 justify-center">
              <Sparkles className="h-4 w-4" />
              Our Programs
            </span>
          </motion.div>
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Comprehensive Quran Courses
          </motion.h1>
          <motion.p
            className="text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Choose from our expertly designed programs tailored for every age group and learning level. Begin your journey towards Quranic excellence today.
          </motion.p>
        </motion.div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {courses.map((course) => (
            <motion.div
              key={course.id}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all border-2 border-gray-100 group"
            >
              {/* Course Image Header */}
              <div className="relative h-56 overflow-hidden">
                <ImageWithFallback
                  src={course.id === 1 
                    ? imageUrls.courseQaida
                    : course.id === 2
                    ? imageUrls.courseTajweed
                    : course.id === 3
                    ? imageUrls.courseHifz
                    : course.id === 4
                    ? imageUrls.courseTafseer
                    : course.id === 5
                    ? imageUrls.courseKids
                    : imageUrls.courseAdult
                  }
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  fallbackText={course.title}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${course.color} via-${course.color.split(' ')[1]}/80 to-transparent`}></div>
                
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <motion.div
                    className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-900"
                    whileHover={{ scale: 1.1 }}
                  >
                    {course.level}
                  </motion.div>
                  <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold text-gray-900">{course.rating}</span>
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                  <motion.div
                    className="mb-3 inline-block"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                      <course.icon className="h-8 w-8 text-amber-400" />
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
                  <p className="text-sm opacity-90 mb-3">{course.subtitle}</p>
                  
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Users className="h-4 w-4" />
                      <span>{course.students}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 bg-gradient-to-b from-white to-gray-50">
                <p className="text-gray-600 mb-6 leading-relaxed min-h-[60px]">{course.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <BookOpen className="h-5 w-5 text-emerald-600 mr-2" />
                    What You'll Learn
                  </h4>
                  <ul className="space-y-2">
                    {course.features.map((feature, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start space-x-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/enroll"
                    className="block w-full text-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all shadow-lg"
                  >
                    Enroll in This Course
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-3xl p-8 md:p-12 text-white text-center relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 left-4 text-8xl">☪</div>
              <div className="absolute bottom-4 right-4 text-6xl">✿</div>
            </div>
            <motion.h2
              className="text-3xl font-bold mb-4 relative z-10"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Not Sure Which Course to Choose?
            </motion.h2>
            <motion.p
              className="text-emerald-100 mb-8 text-lg max-w-2xl mx-auto relative z-10"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Contact us for a free consultation. We'll help you find the perfect program based on your goals and current level.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="inline-block px-8 py-4 bg-amber-400 text-emerald-900 rounded-lg font-bold hover:bg-amber-300 transition-all shadow-xl relative z-10"
              >
                Get Free Consultation
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

