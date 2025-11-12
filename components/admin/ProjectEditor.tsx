import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Project, TimelineEvent } from '../../types';
import { useAppContext } from '../../context/AppContext';
import Spinner from '../common/Spinner';
import Button from '../common/Button';
import Input from '../common/Input';
import Card from '../common/Card';
import InvitationPage from '../../pages/InvitationPage';
import { MOCK_AUDIO_URL, FONT_OPTIONS } from '../../constants';

// Funciones de utilidad eliminadas - ya no se necesita verificación de fuentes

interface ProjectEditorProps {
    projectId: string;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <Card className="mb-6">
        <details open>
            <summary className="font-bold text-xl cursor-pointer">{title}</summary>
            <div className="mt-4 space-y-4">{children}</div>
        </details>
    </Card>
);

const ProjectEditor: React.FC<ProjectEditorProps> = ({ projectId }) => {
    const { getProject, updateProject, loading: contextLoading } = useAppContext();
    const navigate = useNavigate();
    const [project, setProject] = useState<Project | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved' | 'error'>('saved');
    
    const [previewKey, setPreviewKey] = useState(Date.now());

    useEffect(() => {
        const projectData = getProject(projectId);
        if (projectData) {
            setProject(JSON.parse(JSON.stringify(projectData))); // Deep copy
        }
    }, [projectId, getProject]);

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        setProject(prev => {
            if (!prev) return null;
            const isCheckbox = type === 'checkbox';
            const checked = (e.target as HTMLInputElement).checked;
            
            let newProject = JSON.parse(JSON.stringify(prev));
            const keys = name.split('.');
            
            if (keys.length === 1) {
                (newProject as any)[keys[0]] = value;
                return newProject;
            }

            let current = newProject.content;
            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]] = isCheckbox ? checked : value;
            
            // Si es un cambio de fuente, NO forzar re-render inmediatamente
            // El preview se actualizará automáticamente con el cambio de estado
            
            // Marcar como cambios no guardados
            setHasUnsavedChanges(true);
            setSaveStatus('unsaved');
            
            return newProject;
        });
    }, []);

    const handlePhotoChange = (index: number, value: string) => {
        setProject(prev => {
            if (!prev) return null;
            const newPhotos = [...prev.content.gallery.photos];
            newPhotos[index] = value;
            // Ensure array has at least 3 elements for the inputs
            while (newPhotos.length < 3) {
                newPhotos.push('');
            }
            return { ...prev, content: { ...prev.content, gallery: { ...prev.content.gallery, photos: newPhotos } } };
        });
        setHasUnsavedChanges(true);
        setSaveStatus('unsaved');
    };

    const handleTimelineChange = (index: number, field: keyof TimelineEvent, value: string) => {
        setProject(prev => {
            if (!prev) return null;
            const newTimeline = [...prev.content.timeline];
            (newTimeline[index] as any)[field] = value;
            return { ...prev, content: { ...prev.content, timeline: newTimeline } };
        });
        setHasUnsavedChanges(true);
        setSaveStatus('unsaved');
    };
    
    const addTimelineEvent = () => {
        setProject(prev => {
            if (!prev) return null;
            const newEvent: TimelineEvent = { id: Date.now().toString(), time: '00:00', title: 'Nuevo Evento', description: '', icon: 'Party' };
            return { ...prev, content: { ...prev.content, timeline: [...prev.content.timeline, newEvent] }};
        });
    };

    const removeTimelineEvent = (index: number) => {
        setProject(prev => {
             if (!prev) return null;
             const newTimeline = prev.content.timeline.filter((_, i) => i !== index);
             return { ...prev, content: { ...prev.content, timeline: newTimeline } };
        });
    };

    const handleSave = async () => {
        if (!project) return;
        setIsSaving(true);

        // Filter out empty photos before saving
        const finalProject = JSON.parse(JSON.stringify(project));
        finalProject.content.gallery.photos = finalProject.content.gallery.photos.filter((p: string) => p && p.trim() !== '');

        try {
            setSaveStatus('saving');
            await updateProject(finalProject);
            setIsSaving(false);
            setHasUnsavedChanges(false);
            setSaveStatus('saved');
            alert('Proyecto guardado!');
            // Forzar actualización del preview después del guardado exitoso
            setPreviewKey(Date.now());
        } catch (error) {
            setIsSaving(false);
            setSaveStatus('error');
            alert('Error al guardar el proyecto. Inténtalo de nuevo.');
            console.error('Save error:', error);
        }
    };

    if (contextLoading) return <Spinner />;
    if (!project) return <div>Project not found.</div>;

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-4rem)]">
            {/* Editor Panel */}
            <div className="lg:w-1/2 overflow-y-auto pr-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-800">Editar Invitación</h2>
                    <div className="flex space-x-2">
                        <Button onClick={() => navigate('/')} variant="secondary">Dashboard</Button>
                        <Button 
                            onClick={() => navigate(`/preview/${projectId}`)} 
                            variant="secondary"
                            className="bg-gray-500 hover:bg-gray-600"
                        >
                            👁️ Vista Previa
                        </Button>
                        <div className="flex items-center space-x-2">
                            <Button onClick={handleSave} isLoading={isSaving}>
                                💾 {hasUnsavedChanges ? 'Guardar*' : 'Guardar'}
                            </Button>
                            {saveStatus === 'unsaved' && <span className="text-orange-600 text-sm">●</span>}
                            {saveStatus === 'saved' && <span className="text-green-600 text-sm">●</span>}
                            {saveStatus === 'error' && <span className="text-red-600 text-sm">●</span>}
                        </div>
                    </div>
                </div>

                <Section title="Configuración General">
                    <Input label="Título del Proyecto (Admin)" name="title" value={project.title} onChange={handleInputChange} />
                     <div>
                        <label htmlFor="fontFamily" className="block text-sm font-medium text-gray-700 mb-1">Tipo de Letra Principal</label>
                        <select
                            id="fontFamily"
                            name="content.fontFamily"
                            value={project.content.fontFamily || 'playfair-display'}
                            onChange={handleInputChange}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        >
                            {FONT_OPTIONS.map(font => (
                                <option key={font.value} value={font.value}>{font.label}</option>
                            ))}
                        </select>
                    </div>
                    <Input label="URL Fondo de Página" name="content.pageBackground" value={project.content.pageBackground} onChange={handleInputChange} />
                    <label className="block text-sm font-medium text-gray-700 mb-1">Texto de Introducción</label>
                    <textarea name="content.introText" value={project.content.introText} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" rows={4}></textarea>
                </Section>

                <Section title="Encabezado">
                    <Input label="Título Principal" name="header.title" value={project.content.header.title} onChange={handleInputChange} />
                    <Input label="Subtítulo (Nombres)" name="header.subtitle" value={project.content.header.subtitle} onChange={handleInputChange} />
                     <Input label="URL Imagen Principal" name="header.mainImage" value={project.content.header.mainImage} onChange={handleInputChange} />
                    <Input label="Fecha del Evento" name="header.date" type="datetime-local" value={project.content.header.date.substring(0, 16)} onChange={handleInputChange} />
                </Section>
                
                <Section title="Música">
                    <label className="flex items-center space-x-2"><input type="checkbox" name="music.enabled" checked={project.content.music.enabled} onChange={handleInputChange} /><span>Habilitar música</span></label>
                    <Input label="URL del Archivo de Música (MP3)" name="music.fileUrl" value={project.content.music.fileUrl} onChange={handleInputChange} disabled={!project.content.music.enabled} placeholder={MOCK_AUDIO_URL} />
                </Section>

                <Section title="Contador y Calendario">
                     <label className="flex items-center space-x-2"><input type="checkbox" name="countdown.enabled" checked={project.content.countdown.enabled} onChange={handleInputChange} /><span>Habilitar contador</span></label>
                     <label className="flex items-center space-x-2"><input type="checkbox" name="saveTheDate.enabled" checked={project.content.saveTheDate.enabled} onChange={handleInputChange} /><span>Habilitar calendario 'Save the Date'</span></label>
                </Section>

                <Section title="Itinerario">
                    {project.content.timeline.map((event, index) => (
                        <div key={event.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 border p-2 rounded-md">
                            <Input label="Hora" value={event.time} onChange={e => handleTimelineChange(index, 'time', e.target.value)} />
                            <Input label="Título" value={event.title} onChange={e => handleTimelineChange(index, 'title', e.target.value)} />
                            <Input label="Icono" value={event.icon} onChange={e => handleTimelineChange(index, 'icon', e.target.value)} />
                            <Button onClick={() => removeTimelineEvent(index)} variant="danger" className="self-end">X</Button>
                        </div>
                    ))}
                    <Button onClick={addTimelineEvent} variant="secondary">Añadir Evento</Button>
                </Section>

                <Section title="Galería de Fotos">
                    <label htmlFor="gallery.layout" className="block text-sm font-medium text-gray-700 mb-1">Diseño de Galería</label>
                    <select id="gallery.layout" name="gallery.layout" value={project.content.gallery.layout} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                        <option value="carousel">Carrusel</option>
                        <option value="grid">Cuadrícula</option>
                        <option value="stacked-circles">Círculos Apilados</option>
                    </select>
                     <Input label="URL de Imagen 1" value={project.content.gallery.photos[0] || ''} onChange={e => handlePhotoChange(0, e.target.value)} />
                     <Input label="URL de Imagen 2" value={project.content.gallery.photos[1] || ''} onChange={e => handlePhotoChange(1, e.target.value)} />
                     <Input label="URL de Imagen 3" value={project.content.gallery.photos[2] || ''} onChange={e => handlePhotoChange(2, e.target.value)} />
                </Section>
                
                <Section title="Ubicación">
                     <label className="flex items-center space-x-2"><input type="checkbox" name="location.showMap" checked={project.content.location.showMap} onChange={handleInputChange} /><span>Mostrar sección de ubicación</span></label>
                     <Input label="Título Lugar" name="location.title" value={project.content.location.title} onChange={handleInputChange}/>
                     <Input label="Dirección" name="location.address" value={project.content.location.address} onChange={handleInputChange}/>
                     <Input label="URL Google Maps" name="location.mapsUrl" value={project.content.location.mapsUrl} onChange={handleInputChange}/>
                </Section>
                
                 <Section title="RSVP (WhatsApp)">
                     <label className="flex items-center space-x-2"><input type="checkbox" name="rsvp.enabled" checked={project.content.rsvp.enabled} onChange={handleInputChange} /><span>Habilitar RSVP</span></label>
                     <Input label="Número WhatsApp (con código país)" name="rsvp.whatsappNumber" value={project.content.rsvp.whatsappNumber} onChange={handleInputChange}/>
                     <Input label="Mensaje Pre-escrito" name="rsvp.message" value={project.content.rsvp.message} onChange={handleInputChange}/>
                </Section>
                
                 <Section title="Información Adicional">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Padres</label>
                    <textarea name="additionalInfo.parents" value={project.content.additionalInfo.parents || ''} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" rows={3} placeholder="Juan Pérez y María Rodriguez&#10;Luis Gonzáles y Elena Torres"></textarea>
                    
                    <label className="block text-sm font-medium text-gray-700 mb-1">Padrinos</label>
                    <textarea name="additionalInfo.godparents" value={project.content.additionalInfo.godparents || ''} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" rows={3} placeholder="Ernesto Rodriguez&#10;Camila Fernandez"></textarea>
                    
                    <label className="block text-sm font-medium text-gray-700 mb-1">Código de Vestimenta</label>
                    <textarea name="additionalInfo.dressCode" value={project.content.additionalInfo.dressCode || ''} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" rows={2}></textarea>
                </Section>

            </div>

            {/* Preview Panel */}
            <div className="lg:w-1/2 bg-gray-100 p-2 rounded-lg">
                <div className="w-full h-full border-4 border-gray-300 rounded-lg overflow-hidden bg-white shadow-inner">
                    <div className="w-full h-full overflow-y-auto">
                       <div key={previewKey}>
                            <InvitationPage previewProject={project} />
                       </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default ProjectEditor;