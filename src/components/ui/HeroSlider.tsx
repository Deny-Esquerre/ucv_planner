'use client';

import React, { useState, useEffect } from 'react';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
    title: 'Transformación digital en la',
    highlight: 'gestión de talleres',
    description: 'Plataforma web que centraliza la programación académica de forma eficiente.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
    title: 'Control y disponibilidad en',
    highlight: 'tiempo real',
    description: 'Administra aforos y evita conflictos de horarios para estudiantes y docentes.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1515169067868-5387ec356754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
    title: 'Automatización para maximizar',
    highlight: 'la participación',
    description: 'Automatiza recordatorios y notificaciones para asegurar la asistencia al campus.',
  }
];

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section">
      {slides.map((slide, index) => (
        <div 
          key={slide.id} 
          className={`hero-background-image ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      <div className="hero-overlay-gradient"></div>
      
      <div className="hero-content">
        <div className="hero-text-wrapper" key={currentSlide}>
          <h2 className="hero-title">
            {slides[currentSlide].title}<br/>
            <span>{slides[currentSlide].highlight}</span>
          </h2>
          <p className="hero-description">
            {slides[currentSlide].description}
          </p>
        </div>

        <div className="slider-nav">
           <div className="slider-progress-bars">
             {slides.map((_, index) => (
               <span 
                 key={index} 
                 className={`progress-bar ${index === currentSlide ? 'active' : ''}`}
                 onClick={() => setCurrentSlide(index)}
                 style={{ cursor: 'pointer' }}
               >
                 {index === currentSlide && <span className="progress-fill"></span>}
               </span>
             ))}
           </div>
           <p className="slider-label">Campus Piura 2026</p>
        </div>
      </div>
    </section>
  );
};
