
import React from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { motion } from 'framer-motion';

interface CountdownTimerProps {
  targetDate: string;
}

const CountdownItem: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="text-4xl md:text-5xl font-bold">{String(value).padStart(2, '0')}</span>
    <span className="text-xs uppercase tracking-widest">{label}</span>
  </div>
);

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <motion.section 
        className="flex justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
    >
      <div className="bg-purple-800 text-white rounded-lg shadow-lg p-4 sm:p-6">
          <div className="flex justify-center space-x-3 sm:space-x-6">
            <CountdownItem value={days} label="Días" />
            <span className="text-4xl md:text-5xl font-light -mt-1">:</span>
            <CountdownItem value={hours} label="Horas" />
            <span className="text-4xl md:text-5xl font-light -mt-1">:</span>
            <CountdownItem value={minutes} label="Minutos" />
            <span className="text-4xl md:text-5xl font-light -mt-1">:</span>
            <CountdownItem value={seconds} label="Segundos" />
          </div>
      </div>
    </motion.section>
  );
};

export default CountdownTimer;
