import React from 'react';
import { motion } from 'framer-motion';

const Timeline = () => {
  const memories = [
    { year: 'Childhood', text: 'Born with a fierce spirit, grew up discovering the world with curiosity.' },
    { year: 'Youth', text: 'Finding passion, forming unbreakable bonds, and learning life\'s deep lessons.' },
    { year: 'Adulthood', text: 'Striving for excellence, protecting the family, and building a legacy.' },
    { year: 'Today', text: 'A beacon of strength. Celebrating an incredible journey and an amazing year ahead.' }
  ];

  return (
    <section className="section-full" style={{ padding: '5rem 1rem' }}>
      <h2 className="text-gold text-center" style={{ fontSize: '3rem', marginBottom: '4rem' }}>
        A Journey to Remember
      </h2>
      
      <div style={{ maxWidth: '800px', width: '100%', margin: '0 auto', position: 'relative' }}>
        {/* Timeline Center Line */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '0',
          bottom: '0',
          width: '4px',
          background: 'var(--secondary-color)',
          transform: 'translateX(-50%)',
          borderRadius: '2px',
          opacity: 0.6
        }}></div>

        {memories.map((mem, index) => {
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true, margin: '-100px' }}
              style={{
                display: 'flex',
                justifyContent: isLeft ? 'flex-start' : 'flex-end',
                width: '100%',
                marginBottom: '4rem',
                position: 'relative'
              }}
            >
              <div 
                className="glass-panel" 
                style={{ 
                  width: '45%', 
                  padding: '2rem',
                  borderTop: '2px solid var(--secondary-color)'
                }}
              >
                <h3 className="text-gold" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{mem.year}</h3>
                <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>{mem.text}</p>
              </div>

              {/* Center Dot */}
              <div style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '20px',
                height: '20px',
                backgroundColor: 'var(--primary-color)',
                border: '4px solid var(--secondary-color)',
                borderRadius: '50%',
                zIndex: 2,
                boxShadow: '0 0 15px var(--secondary-color)'
              }}></div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Timeline;
