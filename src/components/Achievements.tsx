import { Card } from './ui/Card'
import { Calendar, Star } from 'lucide-react'

interface Achievement {
  title: string
  description: string
  date: string
  icon: React.ReactNode
}

const achievements: Achievement[] = [
  {
    title: "Graduated with Honors - BSc Computer Science",
    description: "University of California, Berkeley",
    date: "May 2020",
    icon: <Star size={18} className="text-yellow-500" />,
  },
  {
    title: "Awarded Best Web Project",
    description: "SF Tech Conference",
    date: "Nov 2021",
    icon: <Star size={18} className="text-blue-500" />,
  },
  {
    title: "Joined Acme Corp as Frontend Developer",
    description: "Leading UI/UX team for major products",
    date: "Jan 2022",
    icon: <Calendar size={18} className="text-green-500" />,
  },
  {
    title: "Speaker at Bay Area Web Meetup",
    description: "Presented on 'Modern CSS & React Patterns'",
    date: "Mar 2023",
    icon: <Calendar size={18} className="text-purple-500" />,
  },
]

export const Achievements = () => {
  return (
    <section id="achievements" aria-label="Achievements Section">
      <h3 className="font-bold text-2xl mb-6 text-blue-700">Achievements</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((ach, idx) => (
          <Card
            key={ach.title}
            className="bg-white/70 shadow-lg p-6 rounded-2xl flex flex-col gap-2 border-l-4 border-blue-200"
          >
            <div className="flex items-center gap-2 mb-1">
              {ach.icon}
              <span className="font-semibold text-gray-800">{ach.title}</span>
            </div>
            <p className="text-gray-600">{ach.description}</p>
            <span className="text-xs text-gray-400 mt-1">{ach.date}</span>
          </Card>
        ))}
      </div>
    </section>
  )
}