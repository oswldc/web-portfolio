export interface Project {
  id: string
  title: string
  category: string
  description: string
  year: string
  technologies: string[]
  image: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'hris-mobile',
    title: 'HRIS Mobile',
    category: 'Full-stack Development',
    description:
      'An employee management platform with attendance and face verification features.',
    year: '2026',
    technologies: ['Flutter', 'NestJS', 'React'],
    image: '/images/projects/hris.webp',
    featured: true,
  },
  {
    id: 'pos-service',
    title: 'POS & Service Center',
    category: 'Business Application',
    description:
      'A business application for sales, repair tracking, and inventory management.',
    year: '2026',
    technologies: ['Laravel', 'PHP', 'MySQL'],
    image: '/images/projects/pos.webp',
    featured: true,
  },
  {
    id: 'gencara',
    title: 'Gencara',
    category: 'Cloud Computing',
    description:
      'A sign language learning application powered by machine learning.',
    year: '2024',
    technologies: ['Express.js', 'Firestore', 'Google Cloud'],
    image: '/images/projects/gencara.webp',
    featured: true,
  },
  {
    id: 'codex',
    title: 'Codex',
    category: 'Personal Project',
    description:
      'An offline-first comic reader for organizing and reading digital comics.',
    year: '2026',
    technologies: ['Flutter', 'Dart'],
    image: '/images/projects/codex.webp',
    featured: false,
  },
]