import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  MessageCircleHeart,
  UtensilsCrossed,
  Laugh,
  HeartHandshake,
  Infinity,
  Heart,
  MapPin,
  Calendar
} from 'lucide-react';

const iconMap = {
  Sparkles,
  MessageCircleHeart,
  UtensilsCrossed,
  Laugh,
  HeartHandshake,
  Infinity
};

export default function LoveStoryTimeline({ milestones, onSelectImage }) {
  return (
    <section id="story" style={{ padding: '6rem 1.5rem', position: 'relative' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '999px',
              background: '#fdf2f8',
              border: '1px solid #fbcfe8',
              color: '#db2777',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '1rem'
            }}
          >
            <Heart size={14} fill="#db2777" />
            <span>Chapter by Chapter</span>
          </div>

          <h2
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: 'clamp(2.8rem, 6vw, 4rem)',
              color: '#831843',
              lineHeight: 1.15,
              marginBottom: '1rem'
            }}
          >
            Our Love Story ❤️
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              color: '#83526a',
              maxWidth: '580px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            From the very first glance to forever. Every memory with you is a treasure I hold close to my heart.
          </p>
        </div>

        {/* Timeline Container */}
        <div
          style={{
            position: 'relative',
            padding: '2rem 0'
          }}
        >
          {/* Central Romantic Gradient Line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              width: '4px',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(180deg, #f472b6 0%, #ec4899 50%, #c084fc 100%)',
              borderRadius: '999px',
              opacity: 0.6
            }}
            className="timeline-central-line"
          />

          {/* Timeline Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
            {milestones.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Heart;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isEven ? 'flex-start' : 'flex-end',
                    position: 'relative',
                    width: '100%'
                  }}
                  className={`timeline-row ${isEven ? 'row-even' : 'row-odd'}`}
                >
                  {/* Central Node Heart Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #f43f5e, #ec4899)',
                      border: '4px solid #fff5f8',
                      boxShadow: '0 0 16px rgba(236, 72, 153, 0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      zIndex: 10
                    }}
                    className="timeline-node"
                  >
                    <IconComponent size={20} />
                  </div>

                  {/* The Milestone Card */}
                  <div
                    className="glass-panel timeline-card"
                    style={{
                      width: '45%',
                      padding: '1.8rem',
                      borderRadius: '24px',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      border: '1.5px solid rgba(251, 207, 232, 0.6)'
                    }}
                  >
                    {/* Header Tag & Date */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        marginBottom: '1rem',
                        flexWrap: 'wrap'
                      }}
                    >
                      <span
                        style={{
                          background: '#fce7f3',
                          color: '#be185d',
                          padding: '4px 12px',
                          borderRadius: '999px',
                          fontSize: '0.8rem',
                          fontWeight: 700
                        }}
                      >
                        {item.tag}
                      </span>
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: '#9d174d',
                          fontSize: '0.85rem',
                          fontWeight: 600
                        }}
                      >
                        <Calendar size={13} />
                        {item.date}
                      </span>
                    </div>

                    {/* Milestone Image Placeholder */}
                    <div
                      onClick={() => onSelectImage && onSelectImage(item.image, item.title, item.description)}
                      style={{
                        width: '100%',
                        height: '190px',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        marginBottom: '1.2rem',
                        cursor: 'pointer',
                        position: 'relative',
                        boxShadow: '0 6px 16px rgba(0,0,0,0.06)'
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.5s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '8px',
                          right: '8px',
                          background: 'rgba(0,0,0,0.5)',
                          backdropFilter: 'blur(4px)',
                          color: 'white',
                          padding: '4px 8px',
                          borderRadius: '8px',
                          fontSize: '0.75rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <span>Click to view</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontFamily: "'Dancing Script', cursive",
                        fontSize: '1.8rem',
                        color: '#831843',
                        marginBottom: '0.6rem',
                        lineHeight: 1.2
                      }}
                    >
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        color: '#5c2d43',
                        fontSize: '0.95rem',
                        lineHeight: 1.6,
                        marginBottom: '1rem'
                      }}
                    >
                      {item.description}
                    </p>

                    {/* Romantic Quote Card */}
                    <div
                      style={{
                        borderLeft: '3px solid #f472b6',
                        paddingLeft: '12px',
                        color: '#9d174d',
                        fontStyle: 'italic',
                        fontSize: '0.92rem',
                        fontFamily: "'Caveat', cursive",
                        fontSize: '1.2rem',
                        lineHeight: 1.3
                      }}
                    >
                      "{item.quote}"
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Responsive styling for Mobile */}
      <style>{`
        @media (max-width: 768px) {
          .timeline-central-line {
            left: 24px !important;
          }
          .timeline-node {
            left: 24px !important;
            transform: translate(-50%, 0) !important;
            top: 24px !important;
          }
          .timeline-card {
            width: calc(100% - 60px) !important;
            margin-left: 60px !important;
          }
          .timeline-row {
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}
