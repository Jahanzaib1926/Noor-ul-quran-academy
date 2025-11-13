import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import ImageWithFallback from '../components/ImageWithFallback';
import PrayerTimes from '../components/PrayerTimes';
import { imageUrls } from '../utils/imageUrls';

export default function Home() {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const activities = [
    {
      id: 1,
      title: 'Daily Prayers',
      description: 'Join us for daily congregational prayers and strengthen your connection with Allah.',
      image: imageUrls.dailyPrayers,
    },
    {
      id: 2,
      title: "Children's Teaching",
      description: 'Comprehensive Islamic education for children with age-appropriate learning methods.',
      image: imageUrls.childrenTeaching,
    },
    {
      id: 3,
      title: 'Quran Memorization',
      description: 'Structured Hifz program with expert guidance for memorizing the Holy Quran.',
      image: imageUrls.quranMemorization,
    },
  ];

  const mosqueActivities = [
    { image: imageUrls.kaaba, title: 'Hajj & Umrah Guidance' },
    { image: imageUrls.mosquePrayer, title: 'Congregational Prayer' },
    { image: imageUrls.mosqueSunset, title: 'Mosque Prayer' },
    { image: imageUrls.quranReading, title: 'Quran Study' },
    { image: imageUrls.groupPrayer, title: 'Community Prayer' },
    { image: imageUrls.prayerBeads, title: 'Dhikr & Tasbih' },
  ];

  const testimonials = [
    {
      name: 'John Doe',
      text: 'I am truly grateful for the incredible learning experience I\'ve had on the Al Quran website. The platform has not only deepened my understanding of the Quran but has also allowed me to connect with the teachings of Islam on a profound level.',
      image: imageUrls.testimonial1,
    },
    {
      name: 'Sarah M.',
      text: 'The teaching method is exceptional. My children have improved tremendously in their Quran recitation and Islamic knowledge.',
      image: imageUrls.testimonial2,
    },
    {
      name: 'Ahmed Khan',
      text: 'Flexible timings and professional approach. Best decision I made for my Quranic education.',
      image: imageUrls.testimonial3,
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Mosque Illustration */}
      <section className="relative bg-gradient-to-br from-sky-100 via-blue-50 to-amber-50 py-16 md:py-24 overflow-hidden">
        {/* Mosque Illustration Background */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={imageUrls.mosqueHero}
            alt="Beautiful Mosque"
            className="w-full h-full object-cover opacity-20"
            fallbackText=""
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-200/40 via-transparent to-amber-100/40"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-2xl md:text-6xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Where Hearts Find Solace:{' '}
                <span className="text-emerald-700">Welcome To</span>{' '}
                <span className="text-amber-600">Noor-ul-Quran</span>
              </h4>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Comprehensive Arabic, Quran, and Islamic studies courses suitable for all ages and skill levels online. 
                Learn from certified instructors in a supportive and spiritual environment.
              </p>
              <Link
                to="/courses"
                className="inline-block px-8 py-4 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-all shadow-lg"
              >
                Discover More
              </Link>
            </motion.div>

            {/* Right Side - Mosque Illustration */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px] bg-gradient-to-br from-emerald-50 to-amber-50 flex items-center justify-center">
                <img
                  src={imageUrls.mosqueIllustration}
                  alt="Holy Quran Book"
                  className="w-full h-full object-cover rounded-2xl"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = '<div class="text-center p-8"><div class="text-6xl mb-4">📖</div><p class="text-gray-600">Holy Quran</p></div>';
                    }
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Prayer Times Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Prayer Times</h2>
              <p className="text-gray-600 leading-relaxed">
                Stay connected with your daily prayers. Join us for congregational prayers and strengthen your spiritual journey.
              </p>
            </div>
            <div className="lg:col-span-2">
              <PrayerTimes />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What We Do</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive programs are designed to help you learn and connect with the Holy Quran and Islamic teachings.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
              {activities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={activity.image}
                      alt={activity.title}
                      className="w-full h-full object-cover"
                      fallbackText={activity.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{activity.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{activity.description}</p>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* Activities of the Mosque Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Activities Of The Academy</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore the various activities and programs we offer to strengthen your Islamic knowledge and connection.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {mosqueActivities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group overflow-hidden rounded-xl aspect-square"
              >
                <ImageWithFallback
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  fallbackText={activity.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-emerald-800/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-lg">{activity.title}</h3>
                </div>
                {activity.title === 'Vaxjo Mosque Prayer' && (
                  <div className="absolute top-4 right-4 bg-emerald-700/90 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {activity.title}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Testimonials</h2>
            <p className="text-lg text-gray-600">
              Hear from our students about their learning journey with us.
            </p>
          </motion.div>

          <div className="relative">
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white hover:bg-emerald-50 p-3 rounded-full shadow-lg transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6 text-emerald-700" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white hover:bg-emerald-50 p-3 rounded-full shadow-lg transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6 text-emerald-700" />
            </button>

            <motion.div
              key={currentTestimonialIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <Quote className="h-12 w-12 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="text-lg text-gray-700 leading-relaxed mb-6 italic">
                    "{testimonials[currentTestimonialIndex].text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-emerald-100 flex items-center justify-center">
                      <ImageWithFallback
                        src={testimonials[currentTestimonialIndex].image}
                        alt={testimonials[currentTestimonialIndex].name}
                        className="w-full h-full object-cover"
                        fallbackText={testimonials[currentTestimonialIndex].name}
                      />
                    </div>
                    <div>
                      <p className="text-emerald-700 font-semibold text-lg">
                        {testimonials[currentTestimonialIndex].name}
                      </p>
                      <p className="text-gray-600 text-sm">Student</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonialIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentTestimonialIndex
                      ? 'bg-emerald-600 w-8'
                      : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-xl text-emerald-100 mb-8">
            Sign-up with your email address for our new courses and events!
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
              required
            />
            <button
              type="submit"
              className="px-8 py-4 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-500 transition-all shadow-lg"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
