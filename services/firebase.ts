import { Project } from '../types';

let mockProjects: Project[] = [
  {
    id: 'quince-luciana-789',
    title: 'Mis 15 Años - Luciana',
    status: 'active',
    template: 'quince-theme',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    autoDelete: true,
    content: {
      pageBackground: 'https://www.toptal.com/designers/subtlepatterns/uploads/watercolor.png',
      fontFamily: 'playfair-display',
      introText: 'A ustedes que formaron parte de tantos sueños e ilusiones, quiero invitarlos a compartir la magia de una noche que será única y sin duda inolvidable.',
      header: {
        title: 'Mis Dulces 15',
        subtitle: 'Luciana Belen',
        date: new Date(Date.now() + 108 * 24 * 60 * 60 * 1000).toISOString(),
        mainImage: 'https://picsum.photos/800/1000?random=1'
      },
      music: {
        enabled: true,
        fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        autoPlay: false,
      },
      countdown: {
        enabled: true,
        targetDate: new Date(Date.now() + 108 * 24 * 60 * 60 * 1000).toISOString(),
      },
      saveTheDate: {
        enabled: true,
      },
      timeline: [
        { id: '1', time: '7:00 P.M.', title: 'Llegada de Invitados', description: '', icon: 'Guests' },
        { id: '2', time: '8:00 P.M.', title: 'Protocolo', description: '', icon: 'Protocol' },
        { id: '3', time: '8:30 P.M.', title: 'Salida de Quinceañera', description: '', icon: 'Dress' },
        { id: '4', time: '9:10 P.M.', title: 'Cena', description: '', icon: 'Dinner' },
      ],
      location: {
        title: "Recepción",
        address: 'Av. Abancay cdra. 2, Lima',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Abancay+2,Lima,Peru',
        showMap: true,
      },
      gallery: {
        photos: [
          'https://picsum.photos/800/600?random=2',
          'https://picsum.photos/800/600?random=3',
        ],
        layout: 'stacked-circles',
      },
      rsvp: {
        enabled: true,
        whatsappNumber: '+51987654321',
        message: '¡Hola! Confirmo mi asistencia a los 15 de Luciana.',
      },
      additionalInfo: {
        parents: "Carlos García\nElena Rodríguez",
        godparents: "Ernesto Rodriguez\nCamila Fernandez",
        dressCode: "Se reserva el color lila solo para la quinceañera",
      }
    },
    createdBy: 'adminUser',
    views: 196,
    rsvpCount: 112,
    shareUrl: `#/invitation/quince-luciana-789`,
  },
  {
    id: 'boda-ana-carlos-123',
    title: 'Boda de Ana y Carlos',
    status: 'active',
    template: 'elegant-wedding',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000).toISOString(),
    autoDelete: true,
    content: {
      pageBackground: 'https://www.toptal.com/designers/subtlepatterns/uploads/lightpaperfibers.png',
      fontFamily: 'playfair-display',
      introText: 'Con la bendición de Dios y nuestros padres, tenemos el honor de invitarlos a celebrar nuestro matrimonio.',
      header: {
        title: 'Nuestra Boda',
        subtitle: 'Ana & Carlos',
        date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        mainImage: 'https://picsum.photos/800/1000?image=1041'
      },
      music: {
        enabled: true,
        fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        autoPlay: false,
      },
      countdown: {
        enabled: true,
        targetDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      },
      saveTheDate: {
        enabled: true,
      },
      timeline: [
        { id: '1', time: '19:00', title: 'Recepción', description: 'Recepción de invitados y cocktail de bienvenida.', icon: 'Cocktail' },
        { id: '2', time: '20:00', title: 'Ceremonia', description: 'Ceremonia religiosa en la iglesia principal.', icon: 'Church' },
        { id: '3', time: '21:00', title: 'Cena', description: 'Disfruta de una deliciosa cena preparada por nuestro chef.', icon: 'Dinner' },
        { id: '4', time: '23:00', title: 'Fiesta', description: '¡A bailar toda la noche con la mejor música!', icon: 'Party' },
      ],
      location: {
        title: "Salón de Eventos 'El Paraíso'",
        address: 'Av. Abancay 2, Lima, Perú',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Abancay+2,Lima,Peru',
        showMap: true,
      },
      gallery: {
        photos: [
          'https://picsum.photos/800/600?image=1062',
          'https://picsum.photos/800/600?image=1074',
          'https://picsum.photos/800/600?image=29',
        ],
        layout: 'carousel',
      },
      rsvp: {
        enabled: true,
        whatsappNumber: '+51987654321',
        message: '¡Hola! Confirmo mi asistencia a la boda de Ana y Carlos. ¡Nos vemos allí!',
      },
      additionalInfo: {
        parents: "Juan Pérez y María Rodriguez\nLuis Gonzáles y Elena Torres",
        dressCode: "Formal (Traje y vestido de noche)",
      }
    },
    createdBy: 'adminUser',
    views: 245,
    rsvpCount: 89,
    shareUrl: `#/invitation/boda-ana-carlos-123`,
  },
];

export const getProjects = async (): Promise<Project[]> => {
  console.log('Mock API: Fetching all projects...');
  return new Promise(resolve => setTimeout(() => resolve([...mockProjects]), 500));
};

export const getProjectById = async (id: string): Promise<Project | undefined> => {
  console.log(`Mock API: Fetching project with id ${id}...`);
  return new Promise(resolve => setTimeout(() => resolve(mockProjects.find(p => p.id === id)), 300));
};

export const updateProject = async (updatedProject: Project): Promise<Project> => {
   console.log(`Mock API: Updating project with id ${updatedProject.id}...`);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = mockProjects.findIndex(p => p.id === updatedProject.id);
      if (index !== -1) {
        mockProjects[index] = updatedProject;
        resolve(updatedProject);
      } else {
        reject(new Error("Project not found"));
      }
    }, 500);
  });
};

export const createProject = async (newProjectData: Omit<Project, 'id' | 'createdAt' | 'shareUrl' | 'views' | 'rsvpCount'>): Promise<Project> => {
    console.log(`Mock API: Creating new project titled "${newProjectData.title}"...`);
    return new Promise(resolve => {
        setTimeout(() => {
            const newId = newProjectData.title.toLowerCase().replace(/\s+/g, '-') + '-' + Math.random().toString(36).substr(2, 5);
            const newProject: Project = {
                ...newProjectData,
                id: newId,
                createdAt: new Date().toISOString(),
                shareUrl: `#/invitation/${newId}`,
                views: 0,
                rsvpCount: 0,
            };
            mockProjects.unshift(newProject);
            resolve(newProject);
        }, 500);
    });
};

export const deleteProject = async (projectId: string): Promise<void> => {
  console.log(`Mock API: Deleting project with id ${projectId}...`);
  return new Promise(resolve => {
      setTimeout(() => {
          mockProjects = mockProjects.filter(p => p.id !== projectId);
          resolve();
      }, 500);
  });
};