import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, User, Mail, Phone, Calendar, BookOpen, Clock } from 'lucide-react';

export default function Enroll() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    studentName: '',
    age: '',
    gender: '',
    email: '',
    phone: '',
    country: '',
    course: '',
    preferredTime: '',
    experience: '',
    goals: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      alert('Enrollment submitted successfully! We will contact you within 24 hours.');
      setFormData({
        studentName: '',
        age: '',
        gender: '',
        email: '',
        phone: '',
        country: '',
        course: '',
        preferredTime: '',
        experience: '',
        goals: '',
      });
      setCurrentStep(1);
    }
  };

  const courses = [
    'Qaida Foundation',
    'Quran Recitation with Tajweed',
    'Hifz Program',
    'Tafseer & Translation',
    'Islamic Studies for Kids',
    'Adult Beginner Program',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-emerald-700 rounded-full">
            <span className="text-amber-400 text-sm font-medium">Join Us Today</span>
          </div>
          <h1 className="text-5xl font-bold mb-6">Enrollment Form</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed">
            Begin your journey towards Quranic excellence. Complete the form below and we'll get in touch within 24 hours
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full font-bold transition-all ${
                    currentStep >= step
                      ? 'bg-gradient-to-br from-emerald-600 to-emerald-800 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {currentStep > step ? <CheckCircle className="h-6 w-6" /> : step}
                </div>
                {step < 3 && (
                  <div
                    className={`w-24 h-1 mx-2 ${
                      currentStep > step ? 'bg-emerald-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-2xl mx-auto mt-4 text-sm">
            <span className={currentStep >= 1 ? 'text-emerald-700 font-semibold' : 'text-gray-500'}>
              Personal Info
            </span>
            <span className={currentStep >= 2 ? 'text-emerald-700 font-semibold' : 'text-gray-500'}>
              Course Selection
            </span>
            <span className={currentStep >= 3 ? 'text-emerald-700 font-semibold' : 'text-gray-500'}>
              Additional Details
            </span>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {currentStep === 1 && (
              <>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <User className="h-8 w-8 text-emerald-600 mr-3" />
                  Personal Information
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Student's Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Age *</label>
                    <input
                      type="number"
                      required
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                      placeholder="Enter age"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Gender *</label>
                    <select
                      required
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Country *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                      placeholder="Enter country"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                      placeholder="+92 300 1234567"
                    />
                  </div>
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <BookOpen className="h-8 w-8 text-emerald-600 mr-3" />
                  Course Selection
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Select Course *
                    </label>
                    <select
                      required
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                    >
                      <option value="">Choose a course</option>
                      {courses.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Class Time *
                    </label>
                    <select
                      required
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                    >
                      <option value="">Select preferred time</option>
                      <option value="morning">Morning (6AM - 12PM)</option>
                      <option value="afternoon">Afternoon (12PM - 6PM)</option>
                      <option value="evening">Evening (6PM - 12AM)</option>
                      <option value="flexible">Flexible / Discuss Later</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Previous Quran Learning Experience *
                    </label>
                    <select
                      required
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition"
                    >
                      <option value="">Select experience level</option>
                      <option value="none">Complete Beginner</option>
                      <option value="basic">Basic Reading (Qaida completed)</option>
                      <option value="intermediate">Can read Quran with some mistakes</option>
                      <option value="advanced">Can read fluently, want to improve Tajweed</option>
                      <option value="hafiz">Already memorized some portions</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {currentStep === 3 && (
              <>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Calendar className="h-8 w-8 text-emerald-600 mr-3" />
                  Additional Details
                </h2>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Learning Goals & Expectations *
                  </label>
                  <textarea
                    required
                    value={formData.goals}
                    onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition resize-none"
                    placeholder="Tell us about your goals, expectations, and any specific requirements..."
                  />
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-amber-50 border-2 border-emerald-200 rounded-2xl p-6">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="h-6 w-6 text-emerald-600 mr-2" />
                    What Happens Next?
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">1.</span>
                      <span>We'll review your application within 24 hours</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">2.</span>
                      <span>You'll receive a confirmation email with further details</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">3.</span>
                      <span>We'll schedule a free trial class at your convenience</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">4.</span>
                      <span>After the trial, you can decide to continue with enrollment</span>
                    </li>
                  </ul>
                </div>
              </>
            )}

            <div className="flex justify-between pt-6">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                  Previous
                </button>
              )}
              <button
                type="submit"
                className="ml-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all transform hover:scale-105 shadow-lg"
              >
                {currentStep < 3 ? 'Continue' : 'Submit Enrollment'}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8 text-center text-gray-600">
          <p>
            Have questions? <Link to="/contact" className="text-emerald-600 font-semibold hover:underline">Contact us</Link> for assistance
          </p>
        </div>
      </div>
    </div>
  );
}
