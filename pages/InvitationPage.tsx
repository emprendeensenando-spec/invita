import React, { useEffect, useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Project } from '../types';
import { getProjectById } from '../services/firebase';
import Spinner from '../components/common/Spinner';

import InvitationHeader from '../components/invitation/InvitationHeader';
import CountdownTimer from '../components/invitation/CountdownTimer';
import MusicPlayer from '../components/invitation/MusicPlayer';
import Timeline from '../components/invitation/Timeline';
import LocationMap from '../components/invitation/LocationMap';
import PhotoGallery from '../components/invitation/PhotoGallery';
import WhatsAppRSVP from '../components/invitation/WhatsAppRSVP';
import AdditionalInfo from '../components/invitation/AdditionalInfo';
import SaveTheDate from '../components/invitation/SaveTheDate';

interface InvitationPageProps {
  previewProject?: Project | null;
}

const fontClassMap: { [key: string]: string } = {
  'montserrat': 'font-montserrat',
  'lato': 'font-lato',
  'roboto': 'font-roboto',
  'poppins': 'font-poppins',
  'open-sans': 'font-open-sans',
  'raleway': 'font-raleway',
  'nunito-sans': 'font-nunito-sans',
  'playfair-display': 'font-playfair-display',
  'merriweather': 'font-merriweather',
  'lora': 'font-lora',
  'cormorant-garamond': 'font-cormorant-garamond',
  'eb-garamond': 'font-eb-garamond',
  'great-vibes': 'font-great-vibes',
  'dancing-script': 'font-dancing-script',
  'pacifico': 'font-pacifico',
  'caveat': 'font-caveat',
  'sacramento': 'font-sacramento',
  'tangerine': 'font-tangerine',
  'allura': 'font-allura',
  'oswald': 'font-oswald',
  'cinzel-decorative': 'font-cinzel-decorative',
  'lobster': 'font-lobster',
  'unica-one': 'font-unica-one',
  'bebas-neue': 'font-bebas-neue',
  'anton': 'font-anton',
  'josefin-sans': 'font-josefin-sans',
  'source-code-pro': 'font-source-code-pro',
  'inconsolata': 'font-inconsolata',
  'quicksand': 'font-quicksand',
  'amatic-sc': 'font-amatic-sc',
};

const InvitationPage: React.FC<InvitationPageProps> = ({ previewProject }) => {
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If a previewProject is provided, use it directly for the editor preview.
    if (previewProject) {
      setProject(previewProject);
      setLoading(false);
      return;
    }

    if (!projectId) {
      setError("No project ID provided.");
      setLoading(false);
      return;
    }

    const fetchProject = async () => {
      try {
        setLoading(true);
        const projectData = await getProjectById(projectId);
        if (projectData) {
          setProject(projectData);
        } else {
          setError("Invitation not found.");
        }
      } catch (e) {
        setError("Failed to load invitation.");
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [projectId, previewProject]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <Spinner />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 text-red-500">
        {error || "Could not load invitation."}
      </div>
    );
  }

  // This handles the case where the editor is open but no project is loaded yet
  if (!project) {
     return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <Spinner />
      </div>
    );
  }
  
  // Memoize fontClass to prevent unnecessary recalculations on every render
  const fontClass = useMemo(() => {
    return fontClassMap[project.content.fontFamily || 'playfair-display'] || 'font-serif';
  }, [project.content.fontFamily]);

  return (
    <div 
      className={`text-gray-700 ${fontClass}`}
      style={{
          backgroundImage: `url(${project.content.pageBackground})`,
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover'
      }}
    >
      <div className="bg-white/70 backdrop-blur-sm min-h-screen">
          <InvitationHeader
            title={project.content.header.title}
            subtitle={project.content.header.subtitle}
            mainImage={project.content.header.mainImage}
          />
          <main className="container mx-auto px-4 py-12 md:py-20 space-y-16 md:space-y-24">
            
            <p className="text-center text-lg max-w-2xl mx-auto text-purple-900">
              {project.content.introText}
            </p>

            {project.content.countdown.enabled && <CountdownTimer targetDate={project.content.countdown.targetDate} />}
            
            {project.content.saveTheDate.enabled && <SaveTheDate targetDate={project.content.header.date} />}
            
            <AdditionalInfo info={project.content.additionalInfo} />
            
            {project.content.timeline.length > 0 && <Timeline events={project.content.timeline} />}
            
            {project.content.gallery.photos.length > 0 && <PhotoGallery photos={project.content.gallery.photos} layout={project.content.gallery.layout} />}
            
            {project.content.location.showMap && <LocationMap location={project.content.location} eventDate={project.content.header.date} />}

          </main>
          <footer className="text-center py-8 text-purple-900/70 text-sm">
                <p>Creado con ❤️ por Invita.</p>
          </footer>
      </div>
        {/* Floating elements are moved outside the backdrop-filter container to ensure correct 'fixed' positioning */}
        {project.content.music.enabled && <MusicPlayer audioUrl={project.content.music.fileUrl} autoPlay={project.content.music.autoPlay} />}
        {project.content.rsvp.enabled && <WhatsAppRSVP rsvp={project.content.rsvp} />}
    </div>
  );
};

export default InvitationPage;