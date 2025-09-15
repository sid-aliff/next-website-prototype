
'use client';

interface StatItem {
  id: number;
  statistic: string;
  label: string;
  subtext?: string;
}

const stats: StatItem[] = [
  {
    id: 1,
    statistic: "₹36+",
    label: "Cr of Scholarships Secured",
    subtext: "Partnered with QS-Ranked Universities"
  },
  {
    id: 2,
    statistic: "17+",
    label: "Years of Guidance", 
    subtext: "Partnered with QS-Ranked Universities"
  },
  {
    id: 3,
    statistic: "41+",
    label: "India & Abroad",
    subtext: "Partnered with QS-Ranked Universities"
  },
  {
    id: 4,
    statistic: "19+",
    label: "Study Destinations",
    subtext: "Partnered with QS-Ranked Universities"
  },
  {
    id: 5,
    statistic: "98%",
    label: "Visa Success Rate",
    subtext: "Partnered with QS-Ranked Universities"
  }
];

export default function AboutAliffStats() {
  return (
    <section className="bg-gray-50 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header with CTA */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-16" data-aos="fade-up">
          <div className="mb-8 lg:mb-0">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-['Poppins'] bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent" style={{WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
              About Aliff – Quick Stats
            </h2>
            <p className="text-lg text-[#666666] max-w-md">
              We don't just guide, we deliver results.
            </p>
          </div>
          
          {/* CTA Button */}
          <div className="flex-shrink-0">
            <button className="bg-[#FF6600] text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-[#e55a00] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2">
              See Their Stories
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12" data-aos="fade-up" data-aos-delay="200">
          {stats.map((stat, index) => (
            <div key={stat.id} className="text-left" data-aos="fade-up" data-aos-delay={300 + (index * 100)}>
              {/* Large Statistic */}
              <div className="text-4xl lg:text-5xl font-bold text-[#222222] mb-3 leading-none">
                {stat.statistic}
              </div>
              
              {/* Label */}
              <div className="text-base lg:text-lg font-semibold text-[#222222] mb-2">
                {stat.label}
              </div>
              
              {/* Optional Subtext */}
              {stat.subtext && (
                <div className="text-sm text-[#666666] leading-relaxed">
                  {stat.subtext}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
