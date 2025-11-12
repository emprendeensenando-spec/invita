
import React from 'react';
import { TimelineEvent } from '../../types';
import { motion } from 'framer-motion';


const GuestsIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);
const DressIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l-4 4-1 6 3 3 2-6 2 6 3-3-1-6-4-4z"/><path d="M12 2v7.5"/><path d="M9 14.5a2.5 2.5 0 0 0 5 0V12h-5v2.5z"/><path d="M9 18a2.5 2.5 0 0 0 5 0V15h-5v3z"/><path d="M9 22a2.5 2.5 0 0 0 5 0V19h-5v3z"/></svg>);
const ProtocolIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>);
const DinnerIconSvg = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V2"/><path d="M4 12h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8z"/><path d="M12 12V2"/></svg>);
const DefaultIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>);


const iconMap: { [key: string]: React.ReactNode } = {
  Guests: <GuestsIcon />,
  Dress: <DressIcon />,
  Protocol: <ProtocolIcon />,
  Dinner: <DinnerIconSvg />,
  Default: <DefaultIcon />,
};

const Timeline: React.FC<{ events: TimelineEvent[] }> = ({ events }) => {
  return (
    <section className="text-center">
        <h2 className="font-display text-5xl md:text-7xl text-custom-gold-dark mb-16">Itinerario</h2>
        <div className="relative max-w-xl mx-auto py-8">
            <div className="absolute left-1/2 w-0.5 h-full bg-gradient-to-b from-purple-200 to-purple-400 -translate-x-1/2"></div>
            {events.map((event, index) => (
                <motion.div 
                    key={event.id} 
                    className="relative mb-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                    <div className={`flex items-center w-full ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                        <div className="w-1/2">
                           <div className={`flex items-center ${index % 2 === 0 ? 'justify-end pr-8' : 'justify-start pl-8'}`}>
                                <p className="font-bold text-purple-800 text-lg">{event.time}</p>
                           </div>
                        </div>
                    </div>
                     <div className="w-10 h-10 bg-white rounded-full absolute left-1/2 -translate-x-1/2 flex items-center justify-center border-2 border-purple-400 text-purple-700 z-10">
                        {iconMap[event.icon] || iconMap.Default}
                    </div>
                     <div className={`flex items-center w-full ${index % 2 !== 0 ? 'justify-start' : 'justify-end'}`}>
                        <div className="w-1/2">
                           <div className={`flex items-center ${index % 2 !== 0 ? 'justify-start pl-8' : 'justify-end pr-8'}`}>
                               <p className="font-heading text-purple-900 text-xl font-semibold">{event.title}</p>
                           </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    </section>
  );
};

export default Timeline;