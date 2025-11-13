import { useState, useEffect } from 'react';
import { Clock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface PrayerTime {
  name: string;
  time: string;
  azan: string;
}

export default function PrayerTimes() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const prayers: PrayerTime[] = [
    { name: 'Fajr', time: '5:00 AM', azan: '4:30 AM' },
    { name: 'Chouruk', time: '6:15 AM', azan: '6:00 AM' },
    { name: 'Zuhr', time: '12:30 PM', azan: '12:15 PM' },
    { name: 'Asr', time: '4:00 PM', azan: '3:45 PM' },
    { name: 'Maghrib', time: '6:45 PM', azan: '6:30 PM' },
    { name: 'Isha', time: '8:00 PM', azan: '7:45 PM' },
    { name: 'Jumah', time: '1:00 PM', azan: '12:45 PM' },
  ];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour12: false });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const getCurrentPrayer = () => {
    // Simple logic to determine current prayer (can be enhanced with actual calculation)
    const hour = currentTime.getHours();
    if (hour >= 5 && hour < 6) return 'Fajr';
    if (hour >= 6 && hour < 12) return 'Chouruk';
    if (hour >= 12 && hour < 16) return 'Zuhr';
    if (hour >= 16 && hour < 18) return 'Asr';
    if (hour >= 18 && hour < 20) return 'Maghrib';
    return 'Isha';
  };

  const currentPrayer = getCurrentPrayer();

  return (
    <div className="relative">
      <div className="relative bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-900 rounded-3xl p-8 shadow-2xl overflow-hidden">
        {/* Mosque silhouette background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64">
            <div className="w-full h-full flex items-end justify-center">
              <div className="w-32 h-32 bg-white rounded-t-full"></div>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-6">
            <h3 className="text-white text-xl font-semibold mb-2">Noor-ul-Quran Academy</h3>
            <div className="flex items-center justify-center gap-4 text-white">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span className="text-3xl font-bold">{formatTime(currentTime)}</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 mt-2 text-emerald-100">
              <Calendar className="h-4 w-4" />
              <span className="text-sm">{formatDate(currentDate)}</span>
            </div>
          </div>

          {/* Prayer Times Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {prayers.map((prayer, index) => {
              const isActive = prayer.name === currentPrayer;
              return (
                <motion.div
                  key={prayer.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`rounded-xl p-4 ${
                    isActive
                      ? 'bg-white text-emerald-900 shadow-lg scale-105'
                      : 'bg-emerald-900/50 text-white'
                  } transition-all`}
                >
                  <div className="text-center">
                    <h4 className="font-bold text-sm mb-2">{prayer.name}</h4>
                    <p className="text-xs mb-1">{prayer.time}</p>
                    <p className="text-xs opacity-80">Azan: {prayer.azan}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

