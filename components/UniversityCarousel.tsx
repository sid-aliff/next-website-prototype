
'use client';

const logos = [
  'Logo 01', 'Logo 02', 'Logo 03', 'Logo 04', 'Logo 05', 'Logo 06',
  'Logo 07', 'Logo 08', 'Logo 09', 'Logo 10', 'Logo 11', 'Logo 12',
  'Logo 13', 'Logo 14', 'Logo 15', 'Logo 16'
];

export default function UniversityCarousel() {
  return (
    <section className="bg-white py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2
            className="text-3xl lg:text-4xl font-bold mb-4 font-['Poppins'] bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent"
            style={{
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Top Global Universities Trust Aliff
          </h2>
          <p className="text-lg text-[#666666] max-w-3xl mx-auto">
            From Ivy League names to emerging global innovators, we partner with the best to bring you world-class options.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="space-y-8" data-aos="fade-up" data-aos-delay="200">
          {/* Row 1 - Left to Right */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-left">
              {/* First set of logos */}
              {logos.map((logo, index) => (
                <div
                  key={`row1-first-${index}`}
                  className="flex-shrink-0 w-32 lg:w-40 h-20 lg:h-24 mx-4 lg:mx-6 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200"
                >
                  <div className="text-sm lg:text-base font-medium text-gray-600">
                    {logo}
                  </div>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {logos.map((logo, index) => (
                <div
                  key={`row1-second-${index}`}
                  className="flex-shrink-0 w-32 lg:w-40 h-20 lg:h-24 mx-4 lg:mx-6 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200"
                >
                  <div className="text-sm lg:text-base font-medium text-gray-600">
                    {logo}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Right to Left */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-right">
              {/* First set of logos */}
              {logos.map((logo, index) => (
                <div
                  key={`row2-first-${index}`}
                  className="flex-shrink-0 w-32 lg:w-40 h-20 lg:h-24 mx-4 lg:mx-6 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200"
                >
                  <div className="text-sm lg:text-base font-medium text-gray-600">
                    {logo}
                  </div>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {logos.map((logo, index) => (
                <div
                  key={`row2-second-${index}`}
                  className="flex-shrink-0 w-32 lg:w-40 h-20 lg:h-24 mx-4 lg:mx-6 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200"
                >
                  <div className="text-sm lg:text-base font-medium text-gray-600">
                    {logo}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right 35s linear infinite;
        }
      `}</style>
    </section>
  );
}
