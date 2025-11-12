
import React from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';
import ProjectEditor from '../components/admin/ProjectEditor';
import Spinner from '../components/common/Spinner';

const ProjectEditorPage: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();

    if (!projectId) {
        // This case should ideally not be hit if routing is correct
        return <div className="flex items-center justify-center min-h-screen"><Spinner /></div>;
    }

    return (
        <div className="bg-gray-100 min-h-screen flex">
            <Sidebar />
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
                <ProjectEditor projectId={projectId} />
            </main>
        </div>
    );
};

export default ProjectEditorPage;