import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import slider1 from '@/assets/slider1.jpg';
import slider2 from '@/assets/slider2.jpg';
import slider3 from '@/assets/slider3.jpg';
import slider4 from '@/assets/slider4.jpg';

const slides = [
  {
    image: slider1,
    headline: 'Building Namibia\'s Future',
    description: 'The Construction Industries Federation of Namibia — your trusted partner in developing world-class infrastructure since 1952. Uniting contractors, suppliers, and professionals to build a prosperous nation.',
  },
  {
    image: slider2,
    headline: 'Excellence in Construction',
    description: 'Our members construct industrial, commercial, civil, institutional, and residential projects across Namibia. From multi-national contractors to specialized trades — we represent the entire construction ecosystem.',
  },
  {
    image: slider3,
    headline: 'Empowering Industry Professionals',
    description: 'Through comprehensive training programs, industry-specific courses, and professional development, we equip Namibian construction professionals with the skills to excel in a competitive global market.',
  },
  {
    image: slider4,
    headline: 'Advocating for Our Members',
    description: 'As the national voice of Namibia\'s construction industry, we represent our members\' interests with government, negotiate collective agreements, and ensure fair business practices across the sector.',
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating]);

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 600);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  return (
    <section
      className="relative h-[90vh] min-h-[600px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 slider-transition ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image with Ken Burns effect */}
          <div
            className={`absolute inset-0 bg-cover bg-center ${
              index === currentSlide ? 'animate-ken-burns' : ''
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 hero-overlay" />

          {/* Content */}
          <div className="relative z-20 h-full flex items-center">
            <div className="section-container">
              <div className="max-w-3xl">
                {index === currentSlide && (
                  <>
                    <h1
                      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 opacity-0 animate-slide-up font-display"
                      style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
                    >
                      {slide.headline}
                    </h1>
                    <p
                      className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 leading-relaxed opacity-0 animate-slide-up font-light"
                      style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
                    >
                      {slide.description}
                    </p>
                    <div
                      className="flex flex-wrap gap-4 opacity-0 animate-slide-up"
                      style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}
                    >
                      <a
                        href="/membership"
                        className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-primary/90 transition-all hover:scale-105"
                      >
                        Become a Member
                      </a>
                      <a
                        href="/about"
                        className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-md border border-white/30 hover:bg-white/20 transition-all"
                      >
                        Learn More
                      </a>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-500 ${
              index === currentSlide
                ? 'w-12 h-2 bg-primary rounded-full'
                : 'w-2 h-2 bg-white/50 rounded-full hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-8 right-8 z-30 text-white/60 text-sm font-medium">
        <span className="text-white text-lg">{String(currentSlide + 1).padStart(2, '0')}</span>
        <span className="mx-2">/</span>
        <span>{String(slides.length).padStart(2, '0')}</span>
      </div>
    </section>
  );
};

export default HeroSlider;
