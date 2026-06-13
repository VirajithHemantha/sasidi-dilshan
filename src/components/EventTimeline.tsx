import { motion } from 'motion/react';
import { Heart, MapPin, Utensils, Sparkles, Clock } from 'lucide-react';

const events = [
  {
    time: '10.40 am',
    title: 'Arrival & Welcome',
    description: 'Guests gather at the Royal Palms Beach Hotel for a warm welcome.',
    icon: MapPin,
  },
  {
    time: '11.00 am',
    title: 'Poruwa Ceremony',
    description: 'The traditional and sacred Poruwa ceremony where we unite our lives in front of our loved ones.',
    icon: Heart,
  },
  {
    time: '11.45 am',
    title: 'Wedding Reception',
    description: 'Celebration begins with our family & friends',
    icon: Utensils,
  },
  {
    time: '12.45 pm - 2.45 pm',
    title: 'Lunch Buffet',
    description: 'A banquet lunch for all our esteemed guests to celebrate our marriage.',
    icon: Utensils,
  },
  {
    time: '3.30 pm',
    title: 'Farewell',
    description: 'Thank you for joining us as we begin our beautiful journey together. Safe travels home.',
    icon: Sparkles,
  },
];

export function EventTimeline() {
  return (
    <div className="relative max-w-4xl mx-auto px-4 py-8">
      {/* Central Line */}
      <div className="absolute left-[24px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#D4AF37]/0 via-[#D4AF37]/60 to-[#D4AF37]/0" />

      <div className="space-y-12 relative">
        {events.map((event, index) => {
          const Icon = event.icon;
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex items-center justify-between md:justify-normal group ${
                isEven ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Dot on timeline */}
              <div className="absolute left-[14px] md:left-1/2 md:-translate-x-1/2 top-1/2 -translate-y-1/2 z-20">
                <motion.div
                  whileInView={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="w-5 h-5 rounded-full bg-white border-2 border-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.3)] flex items-center justify-center"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover:scale-150 transition-transform" />
                </motion.div>
              </div>

              {/* Side Content: Time for Desktop */}
              <div className="hidden md:flex w-1/2 px-8 justify-end group-even:justify-start">
                <motion.div
                  whileHover={{ x: isEven ? 6 : -6 }}
                  className="flex items-center gap-2 px-5 py-1.5 rounded-full border border-[#D4AF37]/35 bg-[#FCFAF7] shadow-sm"
                >
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-serif text-gray-700 font-bold text-base">{event.time}</span>
                </motion.div>
              </div>

              {/* Card Content */}
              <div className="w-full md:w-1/2 pl-[52px] md:pl-0">
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="relative p-5 sm:p-6 rounded-2xl bg-[#FCFAF7] shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-[#D4AF37]/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.18)] transition-all duration-300"
                >
                  {/* Gold linear detail */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/10 to-transparent rounded-bl-[60px] pointer-events-none" />

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[#5A6344] to-[#4A5D4E] text-[#FCFAF7] shadow-md shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1">
                      {/* Mobile Time */}
                      <div className="md:hidden flex items-center gap-1.5 text-gray-700 font-serif font-bold text-base mb-1 tracking-widest">
                        <Clock className="w-4 h-4" />
                        {event.time}
                      </div>

                      <h3 className="text-xl font-serif text-[#4A5D4E] mb-2 group-hover:text-[#D4AF37] transition-colors font-semibold">
                        {event.title}
                      </h3>

                      <p className="text-gray-600 leading-relaxed font-serif text-base italic">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Line Accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
