export interface Project {
  slug: string
  title: string
  tagline: string
  description: string
  image: string
  features: string[]
  /** Only list technologies you actually used. */
  technologies: string[]
  /** Full repository URL. Empty shows the button as "not added yet". */
  github: string
}

export const projects: Project[] = [
  {
    slug: 'visual-stock-ai',
    title: 'Visual Stock AI (VSI)',
    tagline: 'Hyperlocal retail discovery platform',
    description:
      'A platform connecting shoppers with nearby retailers through text-based and AI-powered image search, displaying product availability and prices.',
    image: '/images/visual-stock-ai.png',
    features: [
      'AI-powered image search',
      'Hyperlocal product discovery',
      'Customer application',
      'OTP login',
      'Restock alerts',
      'Retailer dashboard',
      'Inventory management',
    ],
    technologies: [],
    github: '',
  },
  {
    slug: 'pulseguard-ai',
    title: 'PulseGuard AI',
    tagline: 'AI emergency wristband concept',
    description:
      'An AI-powered health monitoring wristband concept designed for heart patients using PPG, ECG, motion, voice, and GPS sensing.',
    image: '/images/pulseguard-ai.png',
    features: [
      'Health monitoring',
      'Abnormal activity detection',
      'Voice-based user confirmation',
      'Emergency alert functionality',
      'GPS-based emergency assistance concept',
    ],
    technologies: ['PPG sensing', 'ECG sensing', 'Motion sensing', 'Voice input', 'GPS'],
    github: '',
  },
]
