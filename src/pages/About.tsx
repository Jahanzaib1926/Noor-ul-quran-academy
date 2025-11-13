import { Link } from 'react-router-dom';
import { Award, BookOpen, Heart, Users, Globe, Clock, Shield, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import ImageWithFallback from '../components/ImageWithFallback';
import { imageUrls } from '../utils/imageUrls';

export default function About() {
  const achievements = [
    { icon: Users, value: '500+', label: 'Students Taught' },
    { icon: Globe, value: '15+', label: 'Countries Reached' },
    { icon: Award, value: '10+', label: 'Years Experience' },
    { icon: Star, value: '4.9/5', label: 'Average Rating' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passionate Teaching',
      description: 'Every lesson is taught with love, patience, and dedication to Islamic education.',
    },
    {
      icon: Shield,
      title: 'Authentic Knowledge',
      description: 'Teaching based on authentic Islamic sources and proper Tajweed methodology.',
    },
    {
      icon: Users,
      title: 'Student-Centered',
      description: 'Personalized approach tailored to each student\'s learning pace and needs.',
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Convenient scheduling to accommodate students from different time zones.',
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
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
              About Us
            </span>
          </motion.div>
          <motion.h1
            className="text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Our Story & Mission
          </motion.h1>
          <motion.p
            className="text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Dedicated to spreading the light of Quranic knowledge across the world with excellence and compassion
          </motion.p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About Noor-ul-Quran Academy</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Noor-ul-Quran Academy was founded with a singular vision: to make quality Quranic education accessible to Muslims around the world. Our name, meaning "Light of the Quran," reflects our commitment to illuminating hearts and minds with divine knowledge.
              </p>
              <p>
                We believe that learning the Holy Quran is not just about reading words, but understanding the depth, beauty, and wisdom contained within. Through proper Tajweed, careful memorization, and heartfelt understanding, we guide our students on a transformative spiritual journey.
              </p>
              <p>
                Our online platform breaks down geographical barriers, allowing students from any corner of the world to learn from qualified instructors in a comfortable, flexible environment. Whether you're a complete beginner or seeking to perfect your recitation, we provide personalized attention to help you achieve your goals.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-amber-400 rounded-3xl blur-2xl opacity-20"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-emerald-100">
              <div className="aspect-square bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 text-6xl">☪</div>
                  <div className="absolute bottom-4 right-4 text-4xl">✿</div>
                </div>
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <BookOpen className="h-32 w-32 text-amber-400 relative z-10" />
                </motion.div>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide authentic, accessible, and excellent Quranic education that transforms lives and strengthens faith.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl font-bold text-gray-900 text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Achievements
          </motion.h2>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <motion.div
                  className="inline-block p-4 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <achievement.icon className="h-8 w-8 text-amber-400" />
                </motion.div>
                <p className="text-3xl font-bold text-emerald-900 mb-2">{achievement.value}</p>
                <p className="text-gray-600 font-medium">{achievement.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl font-bold text-gray-900 text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Meet Your Instructor
          </motion.h2>
          <motion.p
            className="text-center text-gray-600 mb-12 text-lg max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Learn from a dedicated and experienced Hafiza committed to your success
          </motion.p>

          <motion.div
            className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.01 }}
          >
            <div className="md:grid md:grid-cols-5">
              <div className="md:col-span-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-emerald-800"></div>
                <div className="relative h-full min-h-[400px] flex items-center justify-center p-8">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 left-4 text-8xl">☪</div>
                    <div className="absolute bottom-4 right-4 text-6xl">✿</div>
                  </div>
                  <div className="relative z-10 text-center">
                    <motion.div
                      className="mb-6"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden ring-4 ring-white/30 shadow-2xl">
                        <ImageWithFallback
                          src={imageUrls.instructor}
                          alt="Hafiza Zaib Un Nisa"
                          className="w-full h-full object-cover"
                          fallbackText="Instructor"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent"></div>
                      </div>
                    </motion.div>
                    <motion.div
                      className="inline-block p-4 bg-white bg-opacity-20 rounded-full mb-4 backdrop-blur-sm"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Award className="h-12 w-12 text-amber-400" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2 text-white">Hafiza Zaib Un Nisa</h3>
                    <p className="text-emerald-100">Certified Instructor</p>
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 p-8 md:p-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Hafiza Zaib Un Nisa</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  With over 10 years of teaching experience, Hafiza Zaib Un Nisa has dedicated her life to Quranic education. She completed her Hifz at a young age and went on to master Tajweed under renowned scholars.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Her patient teaching style and deep understanding of both traditional and modern teaching methods make her uniquely qualified to guide students of all ages and backgrounds.
                </p>
                <div className="space-y-3">
                  {[
                    { icon: Award, text: "Certified in Tajweed & Qira'at" },
                    { icon: BookOpen, text: 'Complete Hifz with Ijazah' },
                    { icon: Users, text: '10+ Years Teaching Experience' },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <item.icon className="h-5 w-5 text-emerald-700" />
                      </div>
                      <span className="text-gray-700">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl font-bold text-gray-900 text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Core Values
          </motion.h2>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <motion.div
                  className="inline-block p-3 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-xl mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <value.icon className="h-8 w-8 text-amber-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white py-20 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">☪</div>
          <div className="absolute bottom-10 right-10 text-7xl">✿</div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            className="text-4xl font-bold mb-6"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Join Our Growing Community
          </motion.h2>
          <motion.p
            className="text-xl text-emerald-100 mb-8 leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Become part of a global family dedicated to learning and living by the teachings of the Holy Quran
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
              to="/enroll"
              className="inline-block px-10 py-4 bg-amber-400 text-emerald-900 rounded-lg font-bold text-lg hover:bg-amber-300 transition-all shadow-2xl"
            >
              Start Learning Today
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
