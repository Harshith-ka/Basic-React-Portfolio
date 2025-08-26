import { Card } from './ui/Card'

export const About = () => {
  return (
    <section
      id="about"
      className="flex flex-col md:flex-row items-center gap-8"
      aria-label="About Me Section"
    >
      <div className="flex-shrink-0">
        <img
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop"
          alt="John Doe headshot"
          className="w-40 h-40 md:w-52 md:h-52 rounded-3xl shadow-2xl object-cover border-4 border-blue-100"
          onError={e => {
            e.currentTarget.src =
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%236366f1'/%3E%3Ctext x='150' y='160' font-family='Arial' font-size='36' fill='white' text-anchor='middle'%3EJD%3C/text%3E%3C/svg%3E"
          }}
        />
      </div>
      <Card className="flex-1 bg-white/70 shadow-lg p-8 rounded-3xl text-gray-800">
        <h3 className="font-bold text-2xl mb-3 text-blue-700">About Me</h3>
        <p className="text-lg leading-relaxed mb-2">
          Hi! I&apos;m John Doe, a passionate web developer and designer based in San Francisco. I love creating clean, user-friendly digital experiences that make a real impact. With a background in both front-end and design, I blend creativity and technical skills to deliver high-quality results for clients and teams.
        </p>
        <p className="text-base text-gray-600">
          When I&apos;m not coding, you&apos;ll find me exploring new tech, hiking the California trails, or sketching ideas for my next project.
        </p>
      </Card>
    </section>
  )
}