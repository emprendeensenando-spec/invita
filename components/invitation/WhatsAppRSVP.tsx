
import React from 'react';

interface WhatsAppRSVPProps {
  rsvp: {
    whatsappNumber: string;
    message: string;
  };
}

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.655 4.398 1.908 6.166l-.96 3.436 3.545-.919z" />
    </svg>
);

const WhatsAppRSVP: React.FC<WhatsAppRSVPProps> = ({ rsvp }) => {
  const { whatsappNumber, message } = rsvp;
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center px-4 py-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-105 transition-transform"
    >
      <WhatsAppIcon />
      <span className="ml-2 font-semibold">Confirmar Asistencia</span>
    </a>
  );
};

export default WhatsAppRSVP;
