import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rahul Sharma',
      service: 'App Development',
      feedback: 'Outstanding work! They delivered a high-quality app that exceeded our expectations. Professional team with excellent communication.',
      rating: 5,
    },
    {
      name: 'Priya Patel',
      service: 'App Testing',
      feedback: 'Their testing services caught critical bugs before launch. Thorough, detailed reports and great turnaround time.',
      rating: 5,
    },
    {
      name: 'Amit Kumar',
      service: 'Game Development',
      feedback: 'Created an amazing game for us! The Unity expertise and creative approach made our vision come to life perfectly.',
      rating: 5,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Real feedback from real projects
          </p>
        </div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide">
          <div className="flex gap-6 md:grid md:grid-cols-3 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 sm:w-96 md:w-auto 
                           bg-gradient-to-br from-blue-50 to-cyan-50 
                           rounded-3xl p-6 sm:p-8 
                           shadow-lg hover:shadow-xl 
                           transition-all duration-300 transform hover:-translate-y-2"
              >
                <Quote className="w-10 h-10 text-blue-500 mb-4 opacity-80" />

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-500 fill-amber-500"
                    />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed text-base sm:text-lg">
                  "{testimonial.feedback}"
                </p>

                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600 mt-1">{testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hide scrollbar cross-browser */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}