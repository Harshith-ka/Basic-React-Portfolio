import { Card } from './ui/Card'
import { ProgressBar } from './ui/ProgressBar'
import { Code, Figma, Users } from 'lucide-react'

interface Skill {
  label: string
  value: number
  icon: React.ReactNode
}

const skills: Skill[] = [
  { label: "JavaScript", value: 90, icon: <Code size={20} className="text-yellow-500" /> },
  { label: "TypeScript", value: 80, icon: <Code size={20} className="text-blue-600" /> },
  { label: "React", value: 85, icon: <Code size={20} className="text-cyan-500" /> },
  { label: "Tailwind CSS", value: 80, icon: <Code size={20} className="text-teal-400" /> },
  { label: "UI/UX Design", value: 75, icon: <Figma size={20} className="text-pink-500" /> },
  { label: "Teamwork", value: 95, icon: <Users size={20} className="text-green-600" /> },
]

export const Skills = () => {
  return (
    <section id="skills" aria-label="Skills Section">
      <Card className="bg-white/70 shadow-lg p-8 rounded-3xl">
        <h3 className="font-bold text-2xl mb-6 text-blue-700">Skills</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map(skill => (
            <div key={skill.label} className="flex flex-col gap-2">
              <div className="flex items-center gap-3 mb-1">
                {skill.icon}
                <span className="font-semibold text-gray-800">{skill.label}</span>
              </div>
              <ProgressBar value={skill.value} />
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}