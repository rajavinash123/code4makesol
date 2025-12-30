// src/components/home/TrustSignals.jsx
import React from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Star, Youtube, Users, Zap } from 'lucide-react';

const TrustSignals = () => {
  // Quick icon signals (your version)
  const quickSignals = [
    { icon: Star, text: '5+ Projects Delivered', color: 'text-amber-500' },
    { icon: Youtube, text: 'YouTube Tech Channel', color: 'text-red-500' },
    { icon: Users, text: '3+ Years Experienced Developers', color: 'text-blue-500' },
    { icon: Zap, text: 'Fast & Reliable Delivery', color: 'text-orange-500' },
  ];

  // Big animated stats (slow count-up)
  const stats = [
    { end: 1024, label: 'Total Orders', color: 'from-blue-500 to-cyan-500' },
    { end: 986, label: 'Projects Completed', color: 'from-green-500 to-emerald-500' },
    { end: 38, label: 'Currently Working', color: 'from-purple-500 to-pink-500' },
  ];

  // Count-up hook for each number
  const useCountUp = (end, duration = 3) => {
    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);

    React.useEffect(() => {
      const controls = animate(count, end, {
        duration,
        ease: "easeOut", // slow start, smooth finish
      });
      return controls.stop;
    }, [end]);

    return rounded;
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quick Signals */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 mb-12 lg:mb-16">
          {quickSignals.map((signal, index) => (
            <motion.div
              key={signal.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-5 sm:p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <signal.icon className={`w-10 h-10 sm:w-12 sm:h-12 ${signal.color} mb-3`} />
              <p className="text-gray-700 font-medium text-sm sm:text-base">{signal.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Animated Stats Cards */}
        <div className="relative">
          {/* Top badges */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8 md:mb-12">
            {[
              { text: "14 Days Continue Work", color: "from-cyan-500/20 to-blue-500/20", textColor: "text-cyan-700" },
              { text: "Using Real Devices", color: "from-pink-500/20 to-rose-500/20", textColor: "text-pink-700" },
              { text: "Publishing Guaranteed", color: "from-purple-500/20 to-violet-500/20", textColor: "text-purple-700" },
            ].map((badge, i) => (
              <motion.div
                key={badge.text}
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className={`px-5 py-2.5 rounded-full bg-gradient-to-r ${badge.color} border border-white/20 ${badge.textColor} font-medium text-sm backdrop-blur-sm shadow-sm`}
              >
                {badge.text}
              </motion.div>
            ))}
          </div>

          {/* Big Numbers with Slow Count-Up */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, idx) => {
              const animatedNumber = useCountUp(stat.end, 3.5 + idx * 0.4); // slower for larger numbers

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, duration: 0.7 }}
                  className="relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl overflow-hidden group hover:shadow-3xl transition-all duration-500"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity duration-700`} />

                  <div className="relative z-10 text-center">
                    <motion.div
                      className="text-5xl sm:text-6xl md:text-7xl font-black text-yellow-300 mb-3 tracking-tight"
                    >
                      {animatedNumber}
                    </motion.div>
                    <p className="text-lg sm:text-xl font-medium text-gray-300">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;