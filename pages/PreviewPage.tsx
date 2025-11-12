import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Project } from '../types';
import { getProjectById } from '../services/firebase';
import Spinner from '../components/common/Spinner';
import Button from '../components/common/Button';
import InvitationPage from './InvitationPage';

const PreviewPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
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
  }, [projectId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <Spinner />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <div className="text-red-500 text-center mb-4">
          {error || "Could not load invitation."}
        </div>
        <Button onClick={() => navigate('/')} variant="secondary">
          Volver al Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header con controles de navegación */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-800">Vista Previa</h1>
              <span className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full">
                {project.title}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <Button 
                onClick={() => navigate('/')} 
                variant="secondary"
                className="text-sm"
              >
                Dashboard
              </Button>
              <Button 
                onClick={() => navigate(`/editor/${projectId}`)}
                className="text-sm"
              >
                Editar
              </Button>
              <a
                href={project.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition duration-150 ease-in-out"
              >
                Abrir en nueva pestaña ↗️
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Contenedor de la vista previa */}
      <div className="py-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="border-4 border-gray-200">
              <InvitationPage previewProject={project} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewPage;