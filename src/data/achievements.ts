export type Kind = 'Certification' | 'Award' | 'Hackathon'

export interface Achievement {
  title: string
  detail: string
  kind: Kind
  image: string
  certificateActionLabel?: string
  fullScreenLightbox?: boolean
}

const img = (n: string) => `/images/certificate-${n}.png`

export const achievements: Achievement[] = [
  {
    kind: 'Award',
    title: 'Innovator of the Year Award (2025–2026)',
    detail:
      'Department of Computer Science and Design, Sethu Institute of Technology. Recognized for outstanding creativity, innovative ideas, and contributions to research and development.',
    image: '/images/innovator-certificate.png',
    certificateActionLabel: 'View Certificate',
    fullScreenLightbox: true,
  },
  { kind: 'Award', title: 'Winner, Best AI-Powered Solution', detail: 'Inter-Departmental Tech Competition', image: img('competition') },
  { kind: 'Award', title: 'Student Innovator', detail: 'Nimirndhu Nil Hackathon, EDII-TN, Regional Level', image: img('edii') },
  { kind: 'Certification', title: 'NPTEL Silver', detail: 'Human-Computer Interaction', image: img('nptel') },
  { kind: 'Certification', title: 'Python Course Completion', detail: 'Course completion certificate', image: img('python') },
  { kind: 'Hackathon', title: 'Ramnad Hackathon', detail: 'TN Startup', image: img('ramnad') },
  { kind: 'Hackathon', title: '24-Hour Hackathon', detail: 'AIC RAISE, Coimbatore', image: img('aic') },
  { kind: 'Hackathon', title: 'Clash of Commits', detail: 'VIT Chennai', image: img('vit') },
]

/** Nimirndhu Nil counts as a hackathon even though it is listed as an award. */
export const hackathonCount =
  achievements.filter((a) => a.kind === 'Hackathon' || a.detail.includes('Hackathon')).length

