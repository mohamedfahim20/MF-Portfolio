import { Code2, MonitorSmartphone, Database, PenTool, Cpu, Users, type LucideIcon } from 'lucide-react'

export interface SkillGroup {
  title: string
  icon: LucideIcon
  skills: { name: string; note?: string }[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'Programming', icon: Code2, skills: [{ name: 'Java' }, { name: 'Python' }, { name: 'JavaScript' }] },
  { title: 'Frontend', icon: MonitorSmartphone, skills: [{ name: 'HTML5' }, { name: 'CSS3' }, { name: 'JavaScript' }] },
  { title: 'Backend and database', icon: Database, skills: [{ name: 'PHP', note: 'Basic' }, { name: 'SQL' }] },
  { title: 'UI/UX and design', icon: PenTool, skills: [{ name: 'Figma' }, { name: 'Adobe Illustrator' }, { name: 'Photoshop' }, { name: 'Canva' }] },
  { title: 'IoT and hardware', icon: Cpu, skills: [{ name: 'Arduino' }, { name: 'ESP32' }, { name: 'Arduino IDE' }] },
  { title: 'Professional skills', icon: Users, skills: ['Quick Learning', 'Adaptability', 'Problem Solving', 'Communication', 'Teamwork', 'Leadership'].map((name) => ({ name })) },
]
