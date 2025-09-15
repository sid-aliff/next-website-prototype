"use client";

const programs = [
  {
    id: 1,
    category: "UG",
    title: "Undergraduate",
    description: "Bachelor's programs worldwide",
    icon: "ri-graduation-cap-line",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
    size: "col-span-2 row-span-1",
    image:
      "https://readdy.ai/api/search-image?query=Modern%20minimalist%20illustration%20of%20young%20diverse%20students%20with%20graduation%20caps%20and%20books%20in%20a%20bright%20university%20campus%20setting%2C%20clean%20vector%20style%20with%20soft%20blue%20tones%20and%20simple%20geometric%20shapes&width=400&height=200&seq=ug1&orientation=landscape",
  },
  {
    id: 2,
    category: "PG",
    title: "Postgraduate",
    description: "Master's & advanced degrees",
    icon: "ri-book-open-line",
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
    size: "col-span-1 row-span-2",
    image:
      "https://readdy.ai/api/search-image?query=Clean%20vector%20illustration%20of%20graduate%20student%20with%20diploma%20and%20academic%20achievement%20symbols%2C%20modern%20flat%20design%20with%20green%20accents%20and%20educational%20icons%20in%20minimalist%20style&width=200&height=300&seq=pg1&orientation=portrait",
  },
  {
    id: 3,
    category: "MBA",
    title: "Business",
    description: "Executive programs",
    icon: "ri-briefcase-line",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    size: "col-span-1 row-span-1",
    image:
      "https://readdy.ai/api/search-image?query=Professional%20business%20illustration%20with%20briefcase%2C%20charts%20and%20corporate%20buildings%20in%20modern%20vector%20style%2C%20purple%20color%20scheme%20with%20clean%20geometric%20shapes%20and%20minimal%20design&width=200&height=200&seq=mba1&orientation=squarish",
  },
  {
    id: 4,
    category: "Design",
    title: "Creative Arts",
    description: "Art & design programs",
    icon: "ri-palette-line",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600",
    size: "col-span-1 row-span-1",
    image:
      "https://readdy.ai/api/search-image?query=Creative%20design%20illustration%20with%20artist%20palette%2C%20design%20tools%20and%20creative%20elements%20in%20modern%20vector%20style%2C%20pink%20color%20scheme%20with%20artistic%20symbols%20and%20minimalist%20geometric%20shapes&width=200&height=200&seq=design1&orientation=squarish",
  },
  {
    id: 8,
    category: "Hospitality",
    title: "Hotel Management",
    description: "Service industry",
    icon: "ri-hotel-line",
    bgColor: "bg-teal-50",
    iconColor: "text-teal-600",
    size: "col-span-1 row-span-1",
    image:
      "https://readdy.ai/api/search-image?query=Hospitality%20industry%20illustration%20with%20hotel%20building%2C%20service%20icons%20and%20hospitality%20symbols%20in%20clean%20vector%20style%2C%20teal%20color%20palette%20with%20modern%20geometric%20design%20elements&width=200&height=200&seq=hospitality1&orientation=squarish",
  },
  {
    id: 5,
    category: "Culinary",
    title: "Culinary Arts",
    description: "Chef programs",
    icon: "ri-restaurant-line",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
    size: "col-span-2 row-span-1",
    image:
      "https://readdy.ai/api/search-image?query=Culinary%20arts%20illustration%20featuring%20chef%20hat%2C%20cooking%20utensils%20and%20kitchen%20elements%20in%20modern%20flat%20design%20style%2C%20warm%20orange%20tones%20with%20clean%20vector%20graphics%20and%20food-related%20icons&width=400&height=200&seq=culinary1&orientation=landscape",
  },
  {
    id: 6,
    category: "MBBS",
    title: "Medicine",
    description: "Medical programs",
    icon: "ri-stethoscope-line",
    bgColor: "bg-red-50",
    iconColor: "text-red-600",
    size: "col-span-1 row-span-1",
    image:
      "https://readdy.ai/api/search-image?query=Medical%20illustration%20with%20stethoscope%2C%20medical%20cross%20and%20healthcare%20symbols%20in%20clean%20vector%20style%2C%20red%20and%20white%20color%20palette%20with%20modern%20minimalist%20design%20elements&width=200&height=200&seq=mbbs1&orientation=squarish",
  },
  {
    id: 9,
    category: "IT",
    title: "Technology",
    description: "Tech programs",
    icon: "ri-computer-line",
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    size: "col-span-1 row-span-1",
    image:
      "https://readdy.ai/api/search-image?query=Technology%20illustration%20with%20computer%2C%20coding%20symbols%20and%20tech%20icons%20in%20clean%20vector%20style%2C%20indigo%20color%20palette%20with%20modern%20digital%20elements%20and%20minimalist%20design%20approach&width=200&height=200&seq=it1&orientation=squarish",
  },
  {
    id: 7,
    category: "More...",
    title: "Explore All",
    description: "View all programs",
    icon: "ri-more-line",
    bgColor: "bg-gray-50",
    iconColor: "text-gray-600",
    size: "col-span-1 row-span-1",
    image:
      "https://readdy.ai/api/search-image?query=Abstract%20illustration%20with%20dots%2C%20plus%20signs%20and%20exploration%20symbols%20in%20minimal%20vector%20style%2C%20neutral%20gray%20tones%20with%20geometric%20patterns%20and%20clean%20modern%20design%20elements&width=200&height=200&seq=more1&orientation=squarish",
  },
];

export default function ChoosePrograms() {
  return (
    <section className="bg-gray-50 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2
            className="text-3xl lg:text-4xl font-bold mb-4 font-['Poppins'] bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent"
            style={{
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Not Sure What to Study? Let's Explore!
          </h2>
          <p className="text-lg text-[#666666] max-w-3xl mx-auto">
            Pick a program that matches your vibe, goals, and budget. We help
            you figure out the right course, not just any course.
          </p>
        </div>

        {/* Desktop Bento Grid */}
        <div
          className="hidden lg:grid lg:grid-cols-4 grid-flow-row-dense gap-6 mb-8 auto-rows-fr"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {programs.map((program, index) => (
            <div
              key={program.id}
              className={`${program.size} ${program.bgColor} rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden`}
              style={{
                // keep only the special cases you truly need:
                gridColumn:
                  program.id === 1
                    ? "span 2" // UG (wide)
                    : program.id === 5
                    ? "span 2" // Culinary (wide)
                    : "span 1", // everything else (incl. IT)
                gridRow: program.id === 2 ? "span 2" : "span 1", // PG (tall)
              }}
              data-aos="fade-up"
              data-aos-delay={300 + index * 100}
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                <img
                  src={program.image}
                  alt={program.category}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div
                    className={`w-12 h-12 ${program.bgColor} rounded-xl flex items-center justify-center shadow-sm border border-white/50`}
                  >
                    <i
                      className={`${program.icon} text-xl ${program.iconColor}`}
                    ></i>
                  </div>
                  {(program.id === 1 || program.id === 5) && (
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#222222] mb-1">
                        {program.category}
                      </div>
                      <div className="text-sm text-[#666666]">
                        {program.description}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-auto">
                  <div className="text-xl font-bold text-[#222222] mb-1">
                    {program.category}
                  </div>
                  {!(program.id === 1 || program.id === 5) && (
                    <div className="text-sm text-[#666666]">
                      {program.description}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet Grid */}
        <div
          className="hidden md:grid lg:hidden md:grid-cols-3 gap-6 mb-8"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {programs.map((program, index) => (
            <div
              key={program.id}
              className={`${program.bgColor} rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden aspect-square`}
              data-aos="fade-up"
              data-aos-delay={300 + index * 100}
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                <img
                  src={program.image}
                  alt={program.category}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div
                  className={`w-12 h-12 ${program.bgColor} rounded-xl flex items-center justify-center shadow-sm border border-white/50 self-start`}
                >
                  <i
                    className={`${program.icon} text-xl ${program.iconColor}`}
                  ></i>
                </div>

                <div className="mt-auto">
                  <div className="text-xl font-bold text-[#222222] mb-1">
                    {program.category}
                  </div>
                  <div className="text-sm text-[#666666]">
                    {program.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Stack */}
        <div
          className="md:hidden space-y-4"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {programs.map((program, index) => (
            <div
              key={program.id}
              className={`${program.bgColor} rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden`}
              data-aos="fade-up"
              data-aos-delay={300 + index * 100}
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                <img
                  src={program.image}
                  alt={program.category}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-12 h-12 ${program.bgColor} rounded-xl flex items-center justify-center shadow-sm border border-white/50`}
                  >
                    <i
                      className={`${program.icon} text-xl ${program.iconColor}`}
                    ></i>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#222222] mb-1">
                      {program.category}
                    </div>
                    <div className="text-sm text-[#666666]">
                      {program.description}
                    </div>
                  </div>
                </div>
                <i className="ri-arrow-right-line text-xl text-[#666666] group-hover:text-[#004C97] transition-colors"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
