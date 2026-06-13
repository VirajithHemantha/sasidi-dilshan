import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

type ParticleType = 'leaf' | 'petal' | 'sparkle';

interface Particle {
  id: number;
  type: ParticleType;
  top: number;
  left: number;
  size: number;
  dur: number;
  delay: number;
  rotateStart: number;
  rotateEnd: number;
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const types: ParticleType[] = ['leaf', 'petal', 'sparkle'];
    const generated = Array.from({ length: 24 }).map((_, i) => {
      const type = types[i % 3];
      return {
        id: i,
        type,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: type === 'leaf' ? 12 + Math.random() * 8 : type === 'petal' ? 10 + Math.random() * 6 : 4 + Math.random() * 4,
        dur: 15 + Math.random() * 25,
        delay: Math.random() * -20, // Negative delay to start mid-animation
        rotateStart: Math.random() * 360,
        rotateEnd: Math.random() * 360 + 360,
      };
    });
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => {
        let style = {};
        
        if (p.type === 'leaf') {
          // Leaf visual styled with custom border radius
          style = {
            width: `${p.size}px`,
            height: `${p.size / 2}px`,
            backgroundColor: '#5A6344',
            borderRadius: '100% 0 100% 0',
            opacity: 0.18,
          };
        } else if (p.type === 'petal') {
          // Rose petal visual
          style = {
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: '#FFFDF9',
            borderRadius: '50% 50% 50% 10%',
            border: '1px solid rgba(212,175,55,0.05)',
            boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
            opacity: 0.35,
          };
        } else {
          // Tiny gold sparkle
          style = {
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: '#D4AF37',
            borderRadius: '50%',
            filter: 'blur(0.5px)',
            opacity: 0.4,
          };
        }

        return (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              top: `${p.top}%`,
              left: `${p.left}%`,
              ...style,
            }}
            animate={{
              y: [-50, window.innerHeight + 100],
              x: [0, 50 - Math.random() * 100, 0],
              rotate: [p.rotateStart, p.rotateEnd],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              delay: p.delay,
              ease: 'linear',
            }}
          />
        );
      })}
    </div>
  );
}
