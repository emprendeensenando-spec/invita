
import React from 'react';
import { motion } from 'framer-motion';

interface SaveTheDateProps {
  targetDate: string;
}

const SaveTheDate: React.FC<SaveTheDateProps> = ({ targetDate }) => {
  const eventDate = new Date(targetDate);
  const year = eventDate.getFullYear();
  const month = eventDate.getMonth();
  const day = eventDate.getDate();

  const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  const dayNames = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  // Adjust so Sunday is 0, Monday is 1, etc.
  const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth -1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const renderCalendar = () => {
    const blanks = Array.from({ length: startingDay }, (_, i) => <div key={`blank-${i}`} className="text-center p-2"></div>);
    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const dayNumber = i + 1;
      const isEventDay = dayNumber === day;
      return (
        <div 
          key={`day-${dayNumber}`}
          className={`text-center p-2 relative ${isEventDay ? 'font-bold' : ''}`}
        >
          {dayNumber}
          {isEventDay && (
            <div className="absolute inset-0 flex items-center justify-center">
                 <svg className="w-10 h-10 text-custom-gold-dark" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 32.3281C27.1875 32.3281 32.9688 26.5469 32.9688 19.3594C32.9688 12.1719 27.1875 6.39062 20 6.39062C12.8125 6.39062 7.03125 12.1719 7.03125 19.3594C7.03125 26.5469 12.8125 32.3281 20 32.3281Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M25.4375 24.8281L18.0938 20.6875V11.25" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
          )}
        </div>
      );
    });
    return [...blanks, ...days];
  };

  return (
    <motion.section
      className="text-center max-w-md mx-auto"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="font-display text-5xl md:text-7xl text-custom-gold-dark mb-2">Save the Date</h2>
       <p className="font-heading tracking-widest text-purple-800 mb-4">{`${day} . ${monthNames[month].toUpperCase()} . ${year}`}</p>

      <div className="bg-white/50 p-4 rounded-lg shadow-md">
        <div className="text-center font-bold text-xl text-purple-800 mb-4">{monthNames[month].toUpperCase()}</div>
        <div className="grid grid-cols-7 gap-1 text-purple-900">
          {dayNames.map(d => <div key={d} className="font-bold text-center p-2">{d}</div>)}
          {renderCalendar()}
        </div>
      </div>
    </motion.section>
  );
};

export default SaveTheDate;
