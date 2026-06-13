import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Heart } from 'lucide-react';
import { toast } from 'sonner';

interface BlessingData {
  name: string;
  message: string;
}

export function BlessingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<BlessingData>();
  const scriptUrl = "https://script.google.com/macros/s/AKfycby4sADVyWhSB8CQ6n263vPi5tv4-Ruz75sYDCH9hPacjOSxoRbKtLuAYoY9V6RDmvZs/exec";

  const onSubmit = async (data: BlessingData) => {
    setIsSubmitting(true);

    try {
      if (!scriptUrl) {
        throw new Error('Google Apps Script URL is not configured.');
      }

      const payload = new FormData();
      payload.append('sheet', 'WISH');
      payload.append('name', data.name);
      payload.append('message', data.message);

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
      });

      toast.success('Your beautiful blessing has been shared!');
      reset();
    } catch (error) {
      console.error('Wishes submit failed:', error);
      toast.error('Could not send your wishes. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-lg mx-auto bg-white/40 backdrop-blur rounded-2xl p-6 sm:p-8 shadow-md border border-[#D4AF37]/35 relative"
    >
      <div className="absolute top-2 left-2 w-6 h-6 border-l border-t border-[#D4AF37]/40" />
      <div className="absolute top-2 right-2 w-6 h-6 border-r border-t border-[#D4AF37]/40" />
      <div className="absolute bottom-2 left-2 w-6 h-6 border-l border-b border-[#D4AF37]/40" />
      <div className="absolute bottom-2 right-2 w-6 h-6 border-r border-b border-[#D4AF37]/40" />

      <div className="space-y-5 relative z-10">
        <div>
          <label className="block text-sm font-serif text-[#4A5D4E] mb-1 font-semibold">
            Your Name
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            className="w-full px-4 py-2.5 rounded-xl border border-[#D4AF37]/30 bg-white/90 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/35 text-sm"
            placeholder="Name"
          />
          {errors.name && (
            <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-serif text-[#4A5D4E] mb-1 font-semibold">
            Your Wishes
          </label>
          <textarea
            {...register('message', { required: 'Please leave a message' })}
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-[#D4AF37]/30 bg-white/90 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/35 resize-none text-sm"
            placeholder="Share your blessings and advice for the couple..."
          />
          {errors.message && (
            <p className="text-red-600 text-xs mt-1">{errors.message.message}</p>
          )}
        </div>
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="w-full py-3 bg-gradient-to-r from-[#5A6344] to-[#4A5D4E] text-[#FCFAF7] rounded-xl font-serif text-base font-bold shadow hover:shadow-md flex items-center justify-center gap-2 mt-2"
        >
          {isSubmitting ? 'Sending Love...' : (
            <>
              <Heart className="w-4 h-4 fill-current" />
              <span>Send Blessing</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.form>
  );
}
