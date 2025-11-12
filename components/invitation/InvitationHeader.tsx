
import React from 'react';
import { motion } from 'framer-motion';

interface InvitationHeaderProps {
  title: string;
  subtitle: string;
  mainImage: string;
}

const InvitationHeader: React.FC<InvitationHeaderProps> = ({ title, subtitle, mainImage }) => {
  return (
    <header className="relative w-full flex flex-col items-center justify-center text-center pt-20 pb-10">
      <motion.div 
        className="relative z-10 p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <img src={mainImage} alt={subtitle} className="w-64 h-auto mx-auto object-contain" />
        <h2 className="text-xl md:text-2xl text-custom-gold-dark tracking-widest uppercase font-heading mt-4">{title}</h2>
        <h1 className="font-display text-6xl md:text-8xl my-2 text-custom-gold-dark">{subtitle}</h1>
      </motion.div>
    </header>
  );
};

export default InvitationHeader;
