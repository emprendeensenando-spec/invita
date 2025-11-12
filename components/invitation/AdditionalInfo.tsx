import React from 'react';
import { motion } from 'framer-motion';

interface AdditionalInfoProps {
  info: {
    parents?: string;
    godparents?: string;
    dressCode?: string;
  };
}

const InfoCard: React.FC<{ title: string; content?: string; titleClassName?: string; contentClassName?: string }> = ({ title, content, titleClassName, contentClassName }) => {
    if (!content) return null;
    return (
        <div className="p-6 text-center">
            <h3 className={`font-display text-4xl text-custom-gold-dark mb-3 ${titleClassName}`}>{title}</h3>
            <div className={`text-purple-900 whitespace-pre-line ${contentClassName}`}>
              {content}
            </div>
        </div>
    );
}

const AdditionalInfo: React.FC<AdditionalInfoProps> = ({ info }) => {
  const hasInfo = info.parents || info.godparents || info.dressCode;
  if (!hasInfo) {
    return null;
  }

  return (
    <motion.section 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
    >
        <div className="flex flex-col md:flex-row justify-center items-start gap-8 max-w-5xl mx-auto">
            <InfoCard title="Mis Padres" content={info.parents} />
            <InfoCard title="Mis Padrinos" content={info.godparents} />
            {info.dressCode && <InfoCard title="Código de Vestimenta" content={info.dressCode} titleClassName="text-2xl !font-heading" contentClassName="bg-purple-100/50 p-3 rounded-lg" />}
        </div>
    </motion.section>
  );
};

export default AdditionalInfo;