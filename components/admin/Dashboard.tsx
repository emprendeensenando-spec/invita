

import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import Spinner from '../common/Spinner';
import Card from '../common/Card';
import ProjectList from './ProjectList';
import Input from '../common/Input';
import Button from '../common/Button';
import { Project } from '../../types';
import { FONT_OPTIONS } from '../../constants';

const StatCard: React.FC<{ title: string; value: number | string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <Card>
        <div className="flex items-center">
            <div className="p-3 rounded-full bg-indigo-100 text-indigo-600 mr-4">
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    </Card>
);


const CreateProjectForm: React.FC = () => {
    const { createProject } = useAppContext();
    const [title, setTitle] = useState('');
    const [names, setNames] = useState('');
    const [address, setAddress] = useState('');
    const [pageBackgroundUrl, setPageBackgroundUrl] = useState('');
    const [mainPhoto, setMainPhoto] = useState('');
    const [galleryPhoto1, setGalleryPhoto1] = useState('');
    const [galleryPhoto2, setGalleryPhoto2] = useState('');
    const [galleryPhoto3, setGalleryPhoto3] = useState('');
    const [musicUrl, setMusicUrl] = useState('');
    const [whatsappNumber, setWhatsappNumber] = useState('');
    const [fontFamily, setFontFamily] = useState('montserrat');
    const [isCreating, setIsCreating] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !names) {
            alert('Por favor, completa el título y los nombres.');
            return;
        }

        setIsCreating(true);

        const newProjectData: Omit<Project, 'id' | 'createdAt' | 'shareUrl' | 'views' | 'rsvpCount'> = {
            title,
            status: 'draft',
            template: 'quince-theme',
            expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
            autoDelete: true,
            createdBy: 'adminUser',
            content: {
                pageBackground: pageBackgroundUrl || 'https://www.toptal.com/designers/subtlepatterns/uploads/watercolor.png',
                fontFamily: fontFamily,
                introText: 'A ustedes que formaron parte de tantos sueños e ilusiones, quiero invitarlos a compartir la magia de una noche que será única y sin duda inolvidable.',
                header: {
                    title: title.split('-')[0].trim() || 'El Evento',
                    subtitle: names,
                    date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                    mainImage: mainPhoto,
                },
                music: {
                    enabled: !!musicUrl,
                    fileUrl: musicUrl,
                    autoPlay: false,
                },
                countdown: {
                    enabled: true,
                    targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                },
                saveTheDate: {
                    enabled: true,
                },
                timeline: [],
                location: {
                    title: "Recepción",
                    address: address,
                    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
                    showMap: !!address,
                },
                gallery: {
                    photos: [galleryPhoto1, galleryPhoto2, galleryPhoto3].filter(Boolean),
                    layout: 'stacked-circles',
                },
                rsvp: {
                    enabled: !!whatsappNumber,
                    whatsappNumber: whatsappNumber,
                    message: `Confirmo mi asistencia a ${title}`,
                },
                additionalInfo: {},
            },
        };

        await createProject(newProjectData);
        
        setTitle('');
        setNames('');
        setAddress('');
        setPageBackgroundUrl('');
        setMainPhoto('');
        setGalleryPhoto1('');
        setGalleryPhoto2('');
        setGalleryPhoto3('');
        setMusicUrl('');
        setWhatsappNumber('');
        setFontFamily('montserrat');
        setIsCreating(false);
        alert('¡Invitación creada con éxito! Ahora puedes editarla desde la lista de proyectos.');
    };

    return (
        <Card title="Crear Nueva Invitación">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Título de la Invitación" placeholder="Ej: Mis 15 Años - Luciana" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    <Input label="Nombres (Subtítulo)" placeholder="Ej: Luciana Belen" value={names} onChange={(e) => setNames(e.target.value)} required />
                </div>
                <div>
                    <label htmlFor="fontFamily" className="block text-sm font-medium text-gray-700 mb-1">Tipo de Letra</label>
                    <select
                        id="fontFamily"
                        value={fontFamily}
                        onChange={(e) => setFontFamily(e.target.value)}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    >
                        {FONT_OPTIONS.map(font => (
                            <option key={font.value} value={font.value}>{font.label}</option>
                        ))}
                    </select>
                </div>
                <Input label="Dirección del Evento" placeholder="Av. Siempre Viva 123, Springfield" value={address} onChange={(e) => setAddress(e.target.value)} />
                <Input label="URL Fondo de Página (Cloud Storage)" placeholder="https://storage.googleapis.com/..." value={pageBackgroundUrl} onChange={(e) => setPageBackgroundUrl(e.target.value)} />
                <Input label="URL Foto Principal (Cloud Storage)" placeholder="https://storage.googleapis.com/..." value={mainPhoto} onChange={(e) => setMainPhoto(e.target.value)} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input label="URL Foto para Galería 1 (Cloud Storage)" placeholder="https://storage.googleapis.com/..." value={galleryPhoto1} onChange={(e) => setGalleryPhoto1(e.target.value)} />
                    <Input label="URL Foto para Galería 2 (Cloud Storage)" placeholder="https://storage.googleapis.com/..." value={galleryPhoto2} onChange={(e) => setGalleryPhoto2(e.target.value)} />
                    <Input label="URL Foto para Galería 3 (Cloud Storage)" placeholder="https://storage.googleapis.com/..." value={galleryPhoto3} onChange={(e) => setGalleryPhoto3(e.target.value)} />
                </div>
                 <Input label="URL Música (Cloud Storage)" placeholder="https://storage.googleapis.com/..." value={musicUrl} onChange={(e) => setMusicUrl(e.target.value)} />
                 <Input label="Número WhatsApp para RSVP" placeholder="+51987654321" value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} />
                <div className="flex justify-end">
                    <Button type="submit" isLoading={isCreating}>Crear Invitación</Button>
                </div>
            </form>
        </Card>
    );
};

const Dashboard: React.FC = () => {
    const { projects, loading } = useAppContext();

    if (loading) {
        return <Spinner />;
    }

    const activeProjects = projects.filter(p => p.status === 'active').length;
    const expiringSoon = projects.filter(p => {
        const expires = new Date(p.expiresAt).getTime();
        const now = new Date().getTime();
        const sevenDays = 7 * 24 * 60 * 60 * 1000;
        return p.status === 'active' && expires - now < sevenDays && expires > now;
    }).length;

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Proyectos Activos" value={activeProjects} icon={<CheckCircleIcon />} />
                <StatCard title="Proyectos por Vencer" value={expiringSoon} icon={<ClockIcon />} />
                <StatCard title="Plantillas Disponibles" value={8} icon={<TemplateIcon />} />
            </div>
            <CreateProjectForm />
            <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Proyectos Recientes</h3>
                <ProjectList projects={projects.slice(0, 5)} />
            </div>
        </div>
    );
};

// SVG Icons
const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const TemplateIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
);

export default Dashboard;