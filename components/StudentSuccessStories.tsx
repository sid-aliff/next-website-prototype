"use client";

import { useState } from "react";

interface Student {
  id: number;
  name: string;
  profileImage: string;
  fromCountry: string;
  fromFlag: string;
  toCountry: string;
  toFlag: string;
  quote: string;
  timeline: {
    bachelors: {
      flag: string;
      course: string;
      university: string;
    };
    masters: {
      flag: string;
      course: string;
      university: string;
    };
    professional: {
      flag: string;
      title: string;
      company: string;
    };
    live: {
      flag: string;
      location: string;
    };
  };
  bgColor: string;
}

const students: Student[] = [
  {
    id: 1,
    name: "Priya Sharma",
    profileImage:
      "https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20student%20smiling%20confidently%20in%20graduation%20attire%20with%20clean%20studio%20background%2C%20modern%20portrait%20photography%2C%20bright%20natural%20lighting%2C%20professional%20headshot%20style&width=120&height=120&seq=student1&orientation=squarish",
    fromCountry: "INDIA",
    fromFlag: "IN",
    toCountry: "UK",
    toFlag: "GB",
    quote:
      "Aliff made my study abroad dream simple and stress-free. From applications to visas, their guidance gave me the confidence to succeed in the UK's competitive environment.",
    timeline: {
      bachelors: {
        flag: "IN",
        course: "Computer Science",
        university: "Delhi University",
      },
      masters: {
        flag: "GB",
        course: "Data Science",
        university: "University of Edinburgh",
      },
      professional: {
        flag: "GB",
        title: "Data Analyst",
        company: "Google London",
      },
      live: {
        flag: "GB",
        location: "London, UK",
      },
    },
    bgColor: "bg-blue-50",
  },
  {
    id: 2,
    name: "Rahul Patel",
    profileImage:
      "https://readdy.ai/api/search-image?query=Professional%20Indian%20male%20student%20in%20business%20casual%20attire%20smiling%20warmly%20with%20clean%20studio%20background%2C%20modern%20portrait%20photography%2C%20bright%20natural%20lighting%2C%20professional%20headshot%20style&width=120&height=120&seq=student2&orientation=squarish",
    fromCountry: "INDIA",
    fromFlag: "IN",
    toCountry: "CANADA",
    toFlag: "CA",
    quote:
      "The personalized support from Aliff was incredible. They helped me navigate every step from course selection to landing my dream job in Toronto's tech scene.",
    timeline: {
      bachelors: {
        flag: "IN",
        course: "Mechanical Engineering",
        university: "IIT Mumbai",
      },
      masters: {
        flag: "CA",
        course: "MBA",
        university: "University of Toronto",
      },
      professional: {
        flag: "CA",
        title: "Product Manager",
        company: "Shopify",
      },
      live: {
        flag: "CA",
        location: "Toronto, Canada",
      },
    },
    bgColor: "bg-green-50",
  },
  {
    id: 3,
    name: "Anisha Reddy",
    profileImage:
      "https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20student%20with%20confident%20smile%20wearing%20blazer%20with%20clean%20studio%20background%2C%20modern%20portrait%20photography%2C%20bright%20natural%20lighting%2C%20professional%20headshot%20style&width=120&height=120&seq=student3&orientation=squarish",
    fromCountry: "INDIA",
    fromFlag: "IN",
    toCountry: "AUSTRALIA",
    toFlag: "AU",
    quote:
      "Aliff's guidance was invaluable in helping me secure admission to my dream university and adapt to life in Australia. Now I'm living my best life in Melbourne!",
    timeline: {
      bachelors: {
        flag: "IN",
        course: "Commerce",
        university: "Mumbai University",
      },
      masters: {
        flag: "AU",
        course: "Marketing",
        university: "University of Melbourne",
      },
      professional: {
        flag: "AU",
        title: "Marketing Director",
        company: "Atlassian",
      },
      live: {
        flag: "AU",
        location: "Melbourne, Australia",
      },
    },
    bgColor: "bg-purple-50",
  },
  {
    id: 4,
    name: "Vikram Singh",
    profileImage:
      "https://readdy.ai/api/search-image?query=Professional%20Indian%20male%20student%20with%20warm%20smile%20in%20formal%20shirt%20with%20clean%20studio%20background%2C%20modern%20portrait%20photography%2C%20bright%20natural%20lighting%2C%20professional%20headshot%20style&width=120&height=120&seq=student4&orientation=squarish",
    fromCountry: "INDIA",
    fromFlag: "IN",
    toCountry: "GERMANY",
    toFlag: "DE",
    quote:
      "Thanks to Aliff's expert advice, I successfully transitioned from engineering to finance and now work for one of Europe's leading investment firms in Frankfurt.",
    timeline: {
      bachelors: {
        flag: "IN",
        course: "Electrical Engineering",
        university: "NIT Warangal",
      },
      masters: {
        flag: "DE",
        course: "Finance",
        university: "Frankfurt School",
      },
      professional: {
        flag: "DE",
        title: "Investment Analyst",
        company: "Deutsche Bank",
      },
      live: {
        flag: "DE",
        location: "Frankfurt, Germany",
      },
    },
    bgColor: "bg-orange-50",
  },
  {
    id: 5,
    name: "Kavya Nair",
    profileImage:
      "https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20student%20with%20bright%20smile%20wearing%20professional%20attire%20with%20clean%20studio%20background%2C%20modern%20portrait%20photography%2C%20bright%20natural%20lighting%2C%20professional%20headshot%20style&width=120&height=120&seq=student5&orientation=squarish",
    fromCountry: "INDIA",
    fromFlag: "IN",
    toCountry: "USA",
    toFlag: "US",
    quote:
      "Aliff helped me navigate the complex US admission process and scholarship applications. Now I'm pursuing my PhD at Stanford and couldn't be happier!",
    timeline: {
      bachelors: {
        flag: "IN",
        course: "Biotechnology",
        university: "VIT University",
      },
      masters: {
        flag: "US",
        course: "Biomedical Engineering",
        university: "Stanford University",
      },
      professional: {
        flag: "US",
        title: "Research Scientist",
        company: "Google Health",
      },
      live: {
        flag: "US",
        location: "San Francisco, USA",
      },
    },
    bgColor: "bg-pink-50",
  },
];

export default function StudentSuccessStories() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = students.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const getVisibleStudents = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentSlide + i) % totalSlides;
      visible.push({ ...students[index], position: i });
    }
    return visible;
  };

  return (
    <section className="bg-white py-16 lg:py-20">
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
            Student Success Stories
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Meet students just like you who turned their study abroad goals into
            global careers.
          </p>
        </div>

        {/* Desktop Carousel */}
        <div
          className="hidden lg:block"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="flex justify-center items-center space-x-6 mb-8">
            {getVisibleStudents().map((student, index) => (
              <div
                key={student.id}
                className={`${
                  student.bgColor
                } rounded-xl p-6 transition-all duration-300 ${
                  index === 1
                    ? "w-96 shadow-lg scale-105"
                    : "w-80 shadow-md opacity-75"
                }`}
                data-aos="fade-up"
                data-aos-delay={300 + index * 100}
              >
                <StudentCard student={student} isCenterCard={index === 1} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden mb-8" data-aos="fade-up" data-aos-delay="200">
          <div className="flex justify-center">
            <div
              className={`${students[currentSlide].bgColor} rounded-xl p-6 w-full max-w-sm shadow-lg`}
            >
              <StudentCard
                student={students[currentSlide]}
                isCenterCard={true}
              />
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div
          className="flex justify-center items-center space-x-6 mb-8"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <button
            onClick={prevSlide}
            className="w-12 h-12 bg-[#004C97] text-white rounded-full flex items-center justify-center hover:bg-[#003a75] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#004C97] focus:ring-offset-2"
          >
            <i className="ri-arrow-left-line text-xl"></i>
          </button>

          {/* Pagination Dots */}
          <div className="flex space-x-2">
            {students.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors cursor-pointer focus:outline-none ${
                  index === currentSlide ? "bg-[#004C97]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-12 h-12 bg-[#004C97] text-white rounded-full flex items-center justify-center hover:bg-[#003a75] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#004C97] focus:ring-offset-2"
          >
            <i className="ri-arrow-right-line text-xl"></i>
          </button>
        </div>

        {/* CTA Button */}
        <div className="text-center" data-aos="fade-up" data-aos-delay="500">
          <button className="bg-[#FF6600] text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-[#e55a00] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2">
            See Their Stories
          </button>
        </div>
      </div>
    </section>
  );
}

interface StudentCardProps {
  student: Student;
  isCenterCard: boolean;
}

function StudentCard({ student, isCenterCard }: StudentCardProps) {
  return (
    <div className="space-y-6">
      {/* Student Info */}
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <img
            src={student.profileImage}
            alt={student.name}
            className={`${
              isCenterCard ? "w-16 h-16" : "w-12 h-12"
            } rounded-full object-cover`}
          />
        </div>
        <div>
          <h3
            className={`${
              isCenterCard ? "text-lg" : "text-base"
            } font-semibold text-[#222222]`}
          >
            {student.name}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-[#666666]">
            <span>{student.fromFlag}</span>
            <span className="font-medium">{student.fromCountry}</span>
            <span>to</span>
            <span>{student.toFlag}</span>
            <span className="font-medium">{student.toCountry}</span>
          </div>
        </div>
      </div>

      {/* Quote */}
      <div className="bg-white/70 rounded-lg p-4">
        <p
          className={`${
            isCenterCard ? "text-sm" : "text-xs"
          } text-[#444444] italic leading-relaxed`}
        >
          "{student.quote}"
        </p>
      </div>

      {/* Timeline */}
      <div className="space-y-3">
        <TimelineItem
          icon="ri-graduation-cap-line"
          flag={student.timeline.bachelors.flag}
          title="Bachelors"
          content={`${student.timeline.bachelors.course} • ${student.timeline.bachelors.university}`}
          isCenterCard={isCenterCard}
        />
        <TimelineItem
          icon="ri-graduation-cap-fill"
          flag={student.timeline.masters.flag}
          title="Masters"
          content={`${student.timeline.masters.course} • ${student.timeline.masters.university}`}
          isCenterCard={isCenterCard}
        />
        <TimelineItem
          icon="ri-briefcase-line"
          flag={student.timeline.professional.flag}
          title="Professional"
          content={`${student.timeline.professional.title} • ${student.timeline.professional.company}`}
          isCenterCard={isCenterCard}
        />
        <TimelineItem
          icon="ri-map-pin-line"
          flag={student.timeline.live.flag}
          title="Live"
          content={student.timeline.live.location}
          isCenterCard={isCenterCard}
        />
      </div>
    </div>
  );
}

interface TimelineItemProps {
  icon: string;
  flag: string;
  title: string;
  content: string;
  isCenterCard: boolean;
}

function TimelineItem({
  icon,
  flag,
  title,
  content,
  isCenterCard,
}: TimelineItemProps) {
  return (
    <div className="flex items-start space-x-3">
      <div
        className={`${
          isCenterCard ? "w-6 h-6" : "w-5 h-5"
        } flex items-center justify-center flex-shrink-0 bg-[#004C97] text-white rounded-full mt-0.5`}
      >
        <i className={`${icon} ${isCenterCard ? "text-xs" : "text-xs"}`}></i>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 mb-1">
          <span className={`${isCenterCard ? "text-sm" : "text-xs"}`}>
            {flag}
          </span>
          <span
            className={`${
              isCenterCard ? "text-sm" : "text-xs"
            } font-medium text-[#004C97]`}
          >
            {title}
          </span>
        </div>
        <p
          className={`${
            isCenterCard ? "text-xs" : "text-xs"
          } text-[#666666] leading-tight`}
        >
          {content}
        </p>
      </div>
    </div>
  );
}
