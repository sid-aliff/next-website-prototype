
'use client';

const freebies = [
  {
    id: 1,
    title: "eBooks for Success",
    description: "Step-by-step eBooks on admissions, visas, and student life abroad.",
    icon: "ri-book-open-line",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
    cta: "Download"
  },
  {
    id: 2,
    title: "Pro Tips & Checklists",
    description: "Smart checklists to help you prepare documents, SOPs, and applications.",
    icon: "ri-checkbox-line",
    iconColor: "text-green-600",
    iconBg: "bg-green-100",
    cta: "View"
  },
  {
    id: 3,
    title: "Country Guides",
    description: "Detailed guides covering top study destinations, costs, and student culture.",
    icon: "ri-global-line",
    iconColor: "text-purple-600",
    iconBg: "bg-purple-100",
    cta: "Download"
  },
  {
    id: 4,
    title: "Scholarship Lists",
    description: "Curated scholarships you can apply for—filtered by program and country.",
    icon: "ri-graduation-cap-line",
    iconColor: "text-orange-600",
    iconBg: "bg-orange-100",
    cta: "View"
  }
];

export default function FreebiesSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-['Poppins'] bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent" style={{WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
            Freebies That Actually Help. No Strings Attached.
          </h2>
          <p className="text-lg text-[#666666] max-w-3xl mx-auto mb-8">
            From checklists to eBooks, get pro tips, country guides, scholarship lists & everything in between—totally free.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12" data-aos="fade-up" data-aos-delay="200">
          {freebies.map((freebie, index) => (
            <div
              key={freebie.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer group h-full flex flex-col"
              data-aos="fade-up"
              data-aos-delay={300 + (index * 100)}
            >
              {/* Icon Container */}
              <div className={`w-16 h-16 ${freebie.iconBg} rounded-xl flex items-center justify-center mb-4 flex-shrink-0`}>
                <i className={`${freebie.icon} text-2xl ${freebie.iconColor}`}></i>
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-[#222222] mb-3 leading-tight flex-shrink-0">
                {freebie.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                {freebie.description}
              </p>
              
              {/* CTA Link */}
              <div className="mt-auto">
                <span className="text-sm font-semibold text-[#004C97] hover:text-[#003a75] transition-colors cursor-pointer inline-flex items-center group-hover:underline">
                  {freebie.cta}
                  <i className="ri-arrow-right-line ml-1 text-xs"></i>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Primary CTA Button - Now Below Cards */}
        <div className="text-center" data-aos="fade-up" data-aos-delay="400">
          <button className="bg-[#FF6600] text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-[#e55a00] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2">
            Download Now
          </button>
        </div>
      </div>
    </section>
  );
}
