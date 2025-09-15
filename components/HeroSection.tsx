
'use client';

export default function HeroSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#222222] leading-tight">
              <div>Study Abroad Made <span className="bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent">Simple</span>.</div>
              <div>Dreams Made <span className="bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent">Real</span>.</div>
            </h1>
            
            <p className="text-base lg:text-lg text-[#666666] leading-relaxed max-w-xl">
              Confused about courses, colleges, or countries? Let Aliff guide you—without breaking your bank or your confidence. Whether you're chasing an MBA in London, MBBS in Russia, or Hospitality in Switzerland, we've got you covered.
            </p>
            
            {/* Search Row */}
            <div className="flex w-full max-w-xl">
              <input
                type="text"
                placeholder="Type your dream course, country, or university..."
                className="flex-1 px-4 py-3 text-base border-2 border-gray-200 rounded-l-lg focus:border-[#004C97] focus:outline-none transition-colors text-[#222222] bg-white"
              />
              <button className="bg-[#004C97] text-white px-6 py-3 rounded-r-lg text-base font-medium hover:bg-[#003a75] transition-colors cursor-pointer whitespace-nowrap border-2 border-[#004C97] focus:outline-none focus:ring-2 focus:ring-[#004C97] focus:ring-offset-2">
                Search
              </button>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl">
              <button className="bg-[#FF6600] text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-[#e55a00] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2">
                Take Your First Step
              </button>
              <button className="border-2 border-[#004C97] text-[#004C97] px-8 py-3 rounded-lg text-base font-semibold hover:bg-[#004C97] hover:text-white transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#004C97] focus:ring-offset-2">
                Start your journey now
              </button>
            </div>
          </div>
          
          {/* Right Column - Video */}
          <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="https://www.aliff.in/media/promo-video.c06a253.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
