
'use client';

export default function PartnerSection() {
  return (
    <section className="bg-gray-50 py-16 lg:py-20">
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
            Want to Guide Students Like We Do?
          </h2>
          <p className="text-lg text-[#666666] max-w-4xl mx-auto leading-relaxed">
            If you're passionate about education and want to join us in the mission to bring study abroad within the common man's reach, let's team up. Join our growing partner network across the world.
          </p>
        </div>

        {/* Enhanced Logo Cards Row */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 lg:gap-12 mb-12" data-aos="fade-up" data-aos-delay="200">
          {/* Aliff Franchise Card */}
          <div className="group flex flex-col items-center text-center max-w-xs w-full md:w-80 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 p-8 border border-gray-100" data-aos="fade-right" data-aos-delay="300">
            <div className="mb-6 relative">
              {/* Building + Handshake Graphic */}
              <div className="w-32 h-32 relative">
                {/* Building Base */}
                <div className="absolute bottom-0 left-4 w-16 h-20 bg-gradient-to-t from-[#004C97] to-[#0066CC] rounded-t-lg"></div>
                <div className="absolute bottom-0 left-6 w-3 h-3 bg-white rounded-sm mb-2"></div>
                <div className="absolute bottom-4 left-6 w-3 h-3 bg-white rounded-sm"></div>
                <div className="absolute bottom-8 left-6 w-3 h-3 bg-white rounded-sm"></div>
                <div className="absolute bottom-0 left-10 w-3 h-3 bg-white rounded-sm mb-2"></div>
                <div className="absolute bottom-4 left-10 w-3 h-3 bg-white rounded-sm"></div>
                <div className="absolute bottom-8 left-10 w-3 h-3 bg-white rounded-sm"></div>
                
                {/* Handshake Elements */}
                <div className="absolute top-4 right-2 w-12 h-8">
                  {/* Left Hand */}
                  <div className="absolute left-0 top-2 w-5 h-4 bg-[#FF6600] rounded-full transform rotate-12"></div>
                  {/* Right Hand */}
                  <div className="absolute right-0 top-2 w-5 h-4 bg-[#004C97] rounded-full transform -rotate-12"></div>
                  {/* Connection */}
                  <div className="absolute left-4 top-3 w-4 h-2 bg-gradient-to-r from-[#FF6600] to-[#004C97] rounded-full"></div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#222222]">
              Aliff Franchise
            </h3>
          </div>

          {/* Aliff Channel Partner Card */}
          <div className="group flex flex-col items-center text-center max-w-xs w-full md:w-80 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 p-8 border border-gray-100" data-aos="fade-left" data-aos-delay="300">
            <div className="mb-6 relative">
              {/* Network/Connection Nodes Graphic */}
              <div className="w-32 h-32 relative">
                {/* Central Node */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-[#FF6600] to-[#FF8533] rounded-full shadow-lg"></div>
                
                {/* Surrounding Nodes */}
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-[#004C97] rounded-full"></div>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-[#004C97] rounded-full"></div>
                <div className="absolute top-1/2 left-2 transform -translate-y-1/2 w-5 h-5 bg-[#004C97] rounded-full"></div>
                <div className="absolute top-1/2 right-2 transform -translate-y-1/2 w-5 h-5 bg-[#004C97] rounded-full"></div>
                
                {/* Corner Nodes */}
                <div className="absolute top-4 left-4 w-4 h-4 bg-[#28A745] rounded-full"></div>
                <div className="absolute top-4 right-4 w-4 h-4 bg-[#28A745] rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-4 h-4 bg-[#28A745] rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-4 h-4 bg-[#28A745] rounded-full"></div>
                
                {/* Connection Lines */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="absolute w-16 h-0.5 bg-gradient-to-r from-[#FF6600] to-[#004C97] transform rotate-0 -translate-x-8"></div>
                  <div className="absolute w-16 h-0.5 bg-gradient-to-r from-[#FF6600] to-[#004C97] transform rotate-90 -translate-y-8"></div>
                  <div className="absolute w-12 h-0.5 bg-gradient-to-r from-[#FF6600] to-[#28A745] transform rotate-45 -translate-x-6 -translate-y-6"></div>
                  <div className="absolute w-12 h-0.5 bg-gradient-to-r from-[#FF6600] to-[#28A745] transform -rotate-45 translate-x-6 -translate-y-6"></div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#222222]">
              Aliff Channel Partner
            </h3>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center" data-aos="fade-up" data-aos-delay="400">
          <button className="bg-[#FF6600] text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-[#e55a00] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2">
            Become an Aliff Partner
          </button>
        </div>
      </div>
    </section>
  );
}
