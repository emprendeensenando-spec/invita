
import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';
import { useAppContext } from '../../context/AppContext';

interface ProjectListProps {
  projects: Project[];
}

const ProjectList: React.FC<ProjectListProps> = ({ projects }) => {
  const { deleteProject } = useAppContext();

  const getStatusChip = (status: 'active' | 'draft' | 'expired') => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      expired: 'bg-red-100 text-red-800',
    };
    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{status}</span>;
  };

  const handleDelete = async (projectId: string, projectTitle: string) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar la invitación "${projectTitle}"?`)) {
      await deleteProject(projectId);
    }
  };

  return (
    <Card className="overflow-x-auto">
      <div className="min-w-full">
        {projects.map(project => (
          <div key={project.id} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center p-4 border-b last:border-b-0 hover:bg-gray-50">
            <div className="md:col-span-2">
              <p className="font-bold text-gray-800">{project.title}</p>
              <a href={project.shareUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-600 hover:underline truncate">
                {project.shareUrl}
              </a>
            </div>
            <div className="text-sm text-gray-500">
              <p>Creado: {new Date(project.createdAt).toLocaleDateString()}</p>
              <p>Expira: {new Date(project.expiresAt).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusChip(project.status)}
              <span className="text-sm text-gray-600" title="Views">👁️ {project.views}</span>
            </div>
            <div className="flex justify-start md:justify-end space-x-2">
              <Link
                to={`/editor/${project.id}`}
                className="inline-flex items-center justify-center px-3 py-2 rounded-md font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out text-sm"
              >
                ✏️ Editar
              </Link>
              <Link
                to={`/preview/${project.id}`}
                className="inline-flex items-center justify-center px-3 py-2 rounded-md font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-150 ease-in-out text-sm"
              >
                👁️ Vista Previa
              </Link>
              <a
                href={project.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-3 py-2 rounded-md font-semibold text-green-700 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-150 ease-in-out text-sm"
                title="Abrir invitación pública"
              >
                🔗 Compartir
              </a>
              <Button onClick={() => handleDelete(project.id, project.title)} variant="danger" className="text-sm px-3 py-2">
                🗑️ Eliminar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ProjectList;