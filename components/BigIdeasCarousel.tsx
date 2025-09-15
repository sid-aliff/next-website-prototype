
'use client';

import { useEffect, useRef, useState } from 'react';

const ideas = [
  {
    id: 1,
    title: "How to Choose the Right Country",
    description: "Frameworks for shortlisting countries by fit.",
    icon: "ri-earth-line"
  },
  {
    id: 2,
    title: "Writing the Perfect SOP",
    description: "Structure, tone, and proof tactics that work.",
    icon: "ri-file-text-line"
  },
  {
    id: 3,
    title: "Scholarships You Never Knew Existed",
    description: "Hidden grants and how to qualify fast.",
    icon: "ri-award-line"
  },
  {
    id: 4,
    title: "Life as an International Student",
    description: "Campus, housing, work—what real life looks like.",
    icon: "ri-backpack-line"
  },
  {
    id: 5,
    title: "What Visa Officers Really Want",
    description: "Evidence, intent, and interview clarity.",
    icon: "ri-passport-line"
  }
];

export default function BigIdeasCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3.5);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationFrameId: number;
    let currentTranslateX = 0;
    const speed = 0.5;
    const cardWidth = track.scrollWidth / (ideas.length * 3); // Total width divided by total cards (original + 2 duplicates)
    const resetPoint = cardWidth * ideas.length; // When to reset position
    
    const animate = () => {
      if (!isPaused) {
        currentTranslateX -= speed;
        
        // Reset position for seamless loop
        if (Math.abs(currentTranslateX) >= resetPoint) {
          currentTranslateX = 0;
        }
        
        track.style.transform = `translateX(${currentTranslateX}px)`;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isPaused]);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  const allCards = [
    ...ideas,
    ...ideas,
    ...ideas
  ];

  return (
    <section className="bg-gray-50 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-['Poppins'] bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent" style={{WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
            Big Ideas. Global Vision. Lifelong Skills.
          </h2>
        </div>

        {/* Carousel Viewport */}
        <div 
          className="overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {/* Carousel Track */}
          <div
            ref={trackRef}
            className="flex gap-6 will-change-transform"
            style={{ 
              width: `${(100 / cardsPerView) * allCards.length}%`
            }}
          >
            {allCards.map((idea, index) => (
              <div
                key={`${idea.id}-${index}`}
                className="flex-shrink-0 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer border border-gray-100 flex flex-col"
                style={{ 
                  width: `${100 / allCards.length}%`,
                  minHeight: '240px',
                  aspectRatio: '16/9'
                }}
              >
                {/* Card Content */}
                <div className="p-6 h-full flex flex-col">
                  {/* Icon Container */}
                  <div className="w-12 h-12 bg-gradient-to-br from-[#5367ff] to-[#00d09c] rounded-xl flex items-center justify-center mb-4 flex-shrink-0">
                    <i className={`${idea.icon} text-xl text-white`} aria-label={`${idea.icon.replace('ri-', '').replace('-line', '')} icon`}></i>
                  </div>
                  
                  {/* Title - Allow 2 lines with wrap */}
                  <h3 className="text-lg font-bold text-[#222222] mb-3 leading-tight flex-shrink-0" style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    wordBreak: 'break-word'
                  }}>
                    {idea.title}
                  </h3>
                  
                  {/* Description - Single line with ellipsis */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-shrink-0 truncate">
                    {idea.description}
                  </p>
                  
                  {/* CTA - Pinned to bottom */}
                  <div className="mt-auto">
                    <span className="text-sm font-semibold hover:opacity-80 transition-opacity cursor-pointer bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent">
                      Watch & Learn
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
