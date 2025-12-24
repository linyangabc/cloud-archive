
import { Project, Category, ProjectsState } from './types';

export const INITIAL_DATA: ProjectsState = {
  Commercial: [
    { id: 'c1', theme: 'Fashion 2024', title: 'Urban Silence', preview: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800', images: ['https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200'], videos: [], desc: 'Explore the quiet moments in a bustling metropolis through high-fashion minimalism.' },
    { id: 'c2', theme: 'Tech Brand', title: 'Lumina Core', preview: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800', images: [], videos: [], desc: 'Visual identity for a next-gen hardware startup focusing on organic technology.' },
    { id: 'c3', theme: 'Automotive', title: 'Velocity Noir', preview: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800', images: [], videos: [], desc: 'Dark aesthetics for performance luxury cars, emphasizing shadow and speed.' },
  ],
  Wedding: [
    { id: 'w1', theme: 'Eternal', title: 'Lake Como Love', preview: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', images: [], videos: [], desc: 'A cinematic wedding capture in Italy, focusing on natural light and intimacy.' },
    { id: 'w2', theme: 'Minimalist', title: 'Pure White', preview: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', images: [], videos: [], desc: 'Simplifying the celebration of love with monochromatic elegance.' },
  ],
  Installation: [
    { id: 'i1', theme: 'Interactive', title: 'Mist & Light', preview: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800', images: [], videos: [], desc: 'A multi-sensory experience in London using lasers and water vapor.' },
    { id: 'i2', theme: 'Public Art', title: 'The Prism Tower', preview: 'https://images.unsplash.com/photo-1551820171-6f84623c9325?auto=format&fit=crop&q=80&w=800', images: [], videos: [], desc: 'Light refraction across the city skyline utilizing dichroic glass.' },
  ],
  AI: [
    { id: 'a1', theme: 'Generative', title: 'Neural Garden', preview: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800', images: [], videos: [], desc: 'Flowers grown in latent space using custom trained LoRA models.' },
    { id: 'a2', theme: 'Algorithm', title: 'Deep Soul', preview: 'https://images.unsplash.com/photo-1678283749133-146059632890?auto=format&fit=crop&q=80&w=800', images: [], videos: [], desc: 'Capturing human emotions through generative adversarial networks.' },
  ]
};

export const CATEGORIES: Category[] = [
  { id: 'Commercial', label: 'Commercial' },
  { id: 'Wedding', label: 'Wedding' },
  { id: 'Installation', label: 'Installation' },
  { id: 'AI', label: 'AI Projects' },
];
