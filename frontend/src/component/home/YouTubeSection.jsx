import React from 'react';
import { Youtube, Play, ArrowRight } from 'lucide-react';

export default function YouTubeSection() {
  // Replace with your actual video IDs and titles
  const videos = [
    {
      id: 'dQw4w9WgXcQ', // ← example (replace with real ones)
      title: 'How to Build a Scalable React App in 2025',
      duration: '14:32',
    },
    {
      id: '3JluqTohcdE', // ← example
      title: 'Mobile App Testing – Full Beginner to Pro Guide',
      duration: '28:45',
    },
    {
      id: 'fJ8r2r9wH', // ← example – Unity / game dev style
      title: 'Unity 6 Game Development Tutorial for Beginners',
      duration: '39:18',
    },
  ];

  const channelUrl = 'https://www.youtube.com/watch?v=3P55wEA2BY0'; // ← replace with your real channel

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-5">
            <div className="p-3 rounded-full bg-red-600/10 ring-8 ring-red-600/5">
              <Youtube className="w-10 h-10 sm:w-12 sm:h-12 text-red-600" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
              Learn & Grow With Us
            </h2>
          </div>

          <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Free in-depth tutorials, app testing masterclasses, game development guides and the latest tech updates — all on our YouTube channel.
          </p>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-100"
          >
            <Youtube className="w-6 h-6" />
            Subscribe & Watch Free
          </a>
        </div>

        {/* Video Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {videos.map((video) => (
            <a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 overflow-hidden border border-gray-100"
            >
              {/* Thumbnail + Play overlay */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  // Fallback to lower quality if maxres not available
                  onError={(e) => {
                    e.target.src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
                  }}
                />

                {/* Overlay gradient + play button */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 flex items-center justify-center shadow-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1.5" fill="white" />
                  </div>
                </div>

                {/* Duration badge */}
                <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs sm:text-sm font-medium px-2.5 py-1 rounded-md">
                  {video.duration}
                </div>
              </div>

              {/* Title */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2">
                  {video.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Footer link */}
        <div className="text-center mt-12 sm:mt-16">
          <a
            href={`${channelUrl}/videos`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium text-lg hover:underline"
          >
            See All Videos
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}