import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import { toast } from 'sonner';

interface RSVPFormData {
  name: string;
  attendance: 'yes' | 'no';
  dietaryRestrictions: string;
}

interface RSVPFormProps {
  defaultName?: string;
}

export function RSVPForm({ defaultName }: RSVPFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<RSVPFormData>({
    defaultValues: {
      name: defaultName || ''
    }
  });
  const scriptUrl = "https://script.google.com/macros/s/AKfycby4sADVyWhSB8CQ6n263vPi5tv4-Ruz75sYDCH9hPacjOSxoRbKtLuAYoY9V6RDmvZs/exec";

  const onSubmit = async (data: RSVPFormData) => {
    setIsSubmitting(true);

    try {
      if (!scriptUrl) {
        throw new Error('Google Apps Script URL is not configured.');
      }

      const payload = new FormData();
      payload.append('sheet', 'RSVP');
      payload.append('name', data.name);
      payload.append('attendance', data.attendance);
      payload.append('dietaryRestrictions', data.dietaryRestrictions || '');

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
      });

      toast.success('Thank you! Your RSVP has been received.');
      reset();
    } catch (error) {
      console.error('RSVP submit failed:', error);
      toast.error('Could not send RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-xl mx-auto bg-white/40 backdrop-blur rounded-2xl p-6 sm:p-8 shadow-md border border-[#D4AF37]/35 relative overflow-hidden"
    >
      {/* Decorative corners */}
      <div className="absolute top-2 left-2 w-6 h-6 border-l border-t border-[#D4AF37]/40" />
      <div className="absolute top-2 right-2 w-6 h-6 border-r border-t border-[#D4AF37]/40" />
      <div className="absolute bottom-2 left-2 w-6 h-6 border-l border-b border-[#D4AF37]/40" />
      <div className="absolute bottom-2 right-2 w-6 h-6 border-r border-b border-[#D4AF37]/40" />

      <div className="space-y-5 relative z-10">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-serif text-[#4A5D4E] mb-1 font-semibold">
            Full Name *
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            className="w-full px-4 py-2.5 rounded-xl border border-[#D4AF37]/30 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 focus:outline-none transition-all bg-white/90 text-sm"
            placeholder="Enter your name"
          />
          {errors.name && (
            <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>



        {/* Attendance */}
        <div>
          <label className="block text-sm font-serif text-[#4A5D4E] mb-2 font-semibold">
            Will you be attending? *
          </label>
          <div className="flex gap-4">
            <label className="flex-1 relative">
              <input
                {...register('attendance', { required: 'Please select an option' })}
                type="radio"
                value="yes"
                className="peer sr-only"
              />
              <div className="px-4 py-2.5 rounded-xl border border-[#D4AF37]/35 text-center cursor-pointer peer-checked:border-[#D4AF37] peer-checked:bg-[#D4AF37]/10 transition-all">
                <span className="font-serif text-sm font-bold text-[#4A5D4E]">Joyfully Accept</span>
              </div>
            </label>
            <label className="flex-1 relative">
              <input
                {...register('attendance', { required: 'Please select an option' })}
                type="radio"
                value="no"
                className="peer sr-only"
              />
              <div className="px-4 py-2.5 rounded-xl border border-[#D4AF37]/35 text-center cursor-pointer peer-checked:border-[#D4AF37] peer-checked:bg-[#D4AF37]/10 transition-all">
                <span className="font-serif text-sm font-bold text-[#4A5D4E]">Regretfully Decline</span>
              </div>
            </label>
          </div>
          {errors.attendance && (
            <p className="text-red-600 text-xs mt-1">{errors.attendance.message}</p>
          )}
        </div>

        {/* Message for the Couple */}
        <div>
          <label className="block text-sm font-serif text-[#4A5D4E] mb-1 font-semibold">
            Message for the Couple
          </label>
          <textarea
            {...register('dietaryRestrictions')}
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-[#D4AF37]/30 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 focus:outline-none transition-all resize-none bg-white/90 text-sm"
            placeholder="Share your love with us"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#AA8220] text-white rounded-xl font-serif text-base font-bold shadow hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
        >
          {isSubmitting ? (
            <span>Sending...</span>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send RSVP</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.form>
  );
}
