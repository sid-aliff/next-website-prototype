
'use client';

import { useState, useEffect } from 'react';

interface Mentor {
  id: number;
  name: string;
  specialization: string;
  photo: string;
  experience: string;
  blurb: string;
}

const mentors: Mentor[] = [
  {
    id: 1,
    name: "Priya Sharma",
    specialization: "STEM Programs • UK",
    photo: "https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20education%20counselor%20with%20confident%20smile%20in%20business%20attire%2C%20clean%20studio%20background%20with%20gradient%20lighting%2C%20modern%20executive%20portrait%20style%20for%20study%20abroad%20consulting&width=320&height=400&seq=mentor1&orientation=portrait",
    experience: "8+ years • 400+ admits",
    blurb: "Specializes in engineering and computer science programs across UK universities."
  },
  {
    id: 2,
    name: "Rahul Patel",
    specialization: "MBA Programs • USA",
    photo: "https://readdy.ai/api/search-image?query=Professional%20Indian%20male%20education%20consultant%20with%20warm%20smile%20wearing%20formal%20shirt%2C%20clean%20studio%20background%20with%20gradient%20lighting%2C%20modern%20executive%20portrait%20style%20for%20MBA%20counseling&width=320&height=400&seq=mentor2&orientation=portrait",
    experience: "12+ years • 600+ admits",
    blurb: "Expert in top-tier MBA admissions and scholarship strategies for US business schools."
  },
  {
    id: 3,
    name: "Anisha Reddy",
    specialization: "Medical Programs • Europe",
    photo: "https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20medical%20education%20advisor%20with%20confident%20expression%20in%20blazer%2C%20clean%20studio%20background%20with%20gradient%20lighting%2C%20modern%20executive%20portrait%20style%20for%20MBBS%20counseling&width=320&height=400&seq=mentor3&orientation=portrait",
    experience: "10+ years • 350+ admits",
    blurb: "MBBS admission specialist for European medical universities and licensing guidance."
  },
  {
    id: 4,
    name: "Vikram Singh",
    specialization: "Scholarships & Admissions",
    photo: "https://readdy.ai/api/search-image?query=Professional%20Indian%20male%20scholarship%20counselor%20with%20approachable%20smile%20in%20business%20casual%20attire%2C%20clean%20studio%20background%20with%20gradient%20lighting%2C%20modern%20executive%20portrait%20style&width=320&height=400&seq=mentor4&orientation=portrait",
    experience: "15+ years • 800+ admits",
    blurb: "Scholarship strategist helping students secure funding across multiple countries."
  },
  {
    id: 5,
    name: "Kavya Nair",
    specialization: "Hospitality Programs • Switzerland",
    photo: "https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20hospitality%20education%20consultant%20with%20bright%20smile%20wearing%20professional%20attire%2C%20clean%20studio%20background%20with%20gradient%20lighting%2C%20modern%20executive%20portrait%20style&width=320&height=400&seq=mentor5&orientation=portrait",
    experience: "7+ years • 250+ admits",
    blurb: "Hospitality and tourism program expert specializing in Swiss institutions."
  },
  {
    id: 6,
    name: "Arjun Gupta",
    specialization: "Design Programs • Canada",
    photo: "https://readdy.ai/api/search-image?query=Professional%20Indian%20male%20design%20education%20advisor%20with%20creative%20confident%20expression%20in%20modern%20attire%2C%20clean%20studio%20background%20with%20gradient%20lighting%2C%20modern%20executive%20portrait%20style&width=320&height=400&seq=mentor6&orientation=portrait",
    experience: "9+ years • 300+ admits",
    blurb: "Creative programs specialist for design, architecture, and arts in Canadian universities."
  },
  {
    id: 7,
    name: "Meera Joshi",
    specialization: "Research Programs • Australia",
    photo: "https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20research%20education%20counselor%20with%20intellectual%20confident%20smile%20in%20formal%20blazer%2C%20clean%20studio%20background%20with%20gradient%20lighting%2C%20modern%20executive%20portrait%20style&width=320&height=400&seq=mentor7&orientation=portrait",
    experience: "11+ years • 450+ admits",
    blurb: "PhD and research program expert for Australian universities and funding opportunities."
  },
  {
    id: 8,
    name: "Rohit Kumar",
    specialization: "Engineering Programs • Germany",
    photo: "https://readdy.ai/api/search-image?query=Professional%20Indian%20male%20engineering%20education%20consultant%20with%20technical%20expertise%20expression%20in%20business%20shirt%2C%20clean%20studio%20background%20with%20gradient%20lighting%2C%20modern%20executive%20portrait%20style&width=320&height=400&seq=mentor8&orientation=portrait",
    experience: "13+ years • 550+ admits",
    blurb: "Engineering and technical programs specialist for German universities and work permits."
  }
];

export default function AliffMentors() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % mentors.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + mentors.length) % mentors.length);
  };

  const getVisibleMentors = () => {
    const visible = [];
    for (let i = 0; i < 4; i++) {
      const index = (currentIndex + i) % mentors.length;
      visible.push(mentors[index]);
    }
    return visible;
  };

  const getMobileVisibleMentors = () => {
    const visible = [];
    for (let i = 0; i < 2; i++) {
      const index = (currentIndex + i) % mentors.length;
      visible.push(mentors[index]);
    }
    return visible;
  };

  return (
    <section className="bg-white py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-['Poppins'] bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent" style={{WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
            Meet Your Aliff Mentor – SAT-Certified & Proud
          </h2>
          <p className="text-lg text-[#666666] max-w-4xl mx-auto leading-relaxed">
            Our Aliff Mentors aren't just counselors—they're your personal guides, SAT-certified through intensive training led by Mr. Asslam Shaikh himself. These franchise experts eat, sleep, and breathe study-abroad success—and they've got the creds to prove it.
          </p>
        </div>

        {/* Desktop Carousel */}
        <div className="hidden lg:block relative" data-aos="fade-up" data-aos-delay="200">
          <div className="flex justify-center items-center space-x-6 mb-8">
            {getVisibleMentors().map((mentor, index) => (
              <div key={mentor.id} data-aos="fade-up" data-aos-delay={300 + (index * 100)}>
                <MentorCard
                  mentor={mentor}
                  isHovered={hoveredCard === mentor.id}
                  onHover={() => setHoveredCard(mentor.id)}
                  onLeave={() => setHoveredCard(null)}
                />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-100 text-[#222222] rounded-full flex items-center justify-center hover:bg-gray-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <i className="ri-arrow-left-line text-xl"></i>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-100 text-[#222222] rounded-full flex items-center justify-center hover:bg-gray-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <i className="ri-arrow-right-line text-xl"></i>
          </button>
        </div>

        {/* Tablet Carousel */}
        <div className="hidden md:block lg:hidden relative" data-aos="fade-up" data-aos-delay="200">
          <div className="flex justify-center items-center space-x-6 mb-8">
            {getMobileVisibleMentors().map((mentor, index) => (
              <div key={mentor.id} data-aos="fade-up" data-aos-delay={300 + (index * 100)}>
                <MentorCard
                  mentor={mentor}
                  isHovered={hoveredCard === mentor.id}
                  onHover={() => setHoveredCard(mentor.id)}
                  onLeave={() => setHoveredCard(null)}
                />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-100 text-[#222222] rounded-full flex items-center justify-center hover:bg-gray-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <i className="ri-arrow-left-line text-xl"></i>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-100 text-[#222222] rounded-full flex items-center justify-center hover:bg-gray-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <i className="ri-arrow-right-line text-xl"></i>
          </button>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative" data-aos="fade-up" data-aos-delay="200">
          <div className="flex justify-center mb-8">
            <MentorCard
              mentor={mentors[currentIndex]}
              isHovered={hoveredCard === mentors[currentIndex].id}
              onHover={() => setHoveredCard(mentors[currentIndex].id)}
              onLeave={() => setHoveredCard(null)}
            />
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-100 text-[#222222] rounded-full flex items-center justify-center hover:bg-gray-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <i className="ri-arrow-left-line text-lg"></i>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-100 text-[#222222] rounded-full flex items-center justify-center hover:bg-gray-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <i className="ri-arrow-right-line text-lg"></i>
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-12" data-aos="fade-up" data-aos-delay="400">
          <div className="w-32 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg,#5367ff,#00d09c)',
                width: `${((currentIndex + 1) / mentors.length) * 100}%`
              }}
            />
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center" data-aos="fade-up" data-aos-delay="500">
          <button className="border-2 border-[#FF6600] text-[#FF6600] px-8 py-3 rounded-lg text-base font-semibold hover:bg-[#FF6600] hover:text-white transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2">
            Book My Free Mentorship Call
          </button>
        </div>
      </div>
    </section>
  );
}

interface MentorCardProps {
  mentor: Mentor;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function MentorCard({ mentor, isHovered, onHover, onLeave }: MentorCardProps) {
  const [isTapped, setIsTapped] = useState(false);

  const handleMobileToggle = () => {
    setIsTapped(!isTapped);
  };

  const showReveal = isHovered || isTapped;

  return (
    <div
      className="relative w-64 lg:w-72 h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl cursor-pointer group"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={handleMobileToggle}
    >
      {/* Mentor Photo */}
      <img
        src={mentor.photo}
        alt={mentor.name}
        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
      />

      {/* Name and Specialization */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="text-xl font-bold text-white mb-1">
          {mentor.name}
        </h3>
        <p className="text-sm text-white/80">
          {mentor.specialization}
        </p>
      </div>

      {/* Hover/Tap Reveal Panel */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/60 backdrop-blur-sm transition-all duration-300 ease-in-out ${
          showReveal ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}
      >
        <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              {mentor.name}
            </h3>
            <p className="text-sm text-blue-300 mb-3">
              {mentor.specialization}
            </p>
            <p className="text-sm font-medium text-orange-300 mb-2">
              {mentor.experience}
            </p>
            <p className="text-sm text-white/90 leading-relaxed">
              {mentor.blurb}
            </p>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex-1 bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-white/30">
              View Profile
            </button>
            <button className="flex-1 bg-[#FF6600] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#e55a00] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF6600]/30">
              Book Mentorship
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
