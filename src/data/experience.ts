export interface Job {
  company: string
  role: string
  place: string
  period?: string
  grade?: string
  points: string[]
  certificate: string
}

export const jobs: Job[] = [
  {
    company: 'Duhzine IT Solutions Pvt. Ltd.',
    role: 'UI/UX Design Intern',
    place: 'Chennai',
    period: 'September 2026 – December 2026',
    grade: 'A Grade',
    points: [
      'Completed a three-month internship with an A Grade.',
      'Worked on UI/UX design, wireframing, prototyping, and user-centered design.',
      'Gained practical experience in creating intuitive and visually engaging interfaces.',
    ],
    certificate: '/images/certificate-duhzine.png',
  },
  {
    company: 'Zetspire Technologies Pvt. Ltd.',
    role: 'Robotics Intern, Level 1 and 2',
    place: 'Madurai',
    points: [],
    certificate: '/images/certificate-zetspire.png',
  },
]
