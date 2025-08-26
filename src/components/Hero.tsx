import { Button } from './ui/Button'
import { Sparkles } from 'lucide-react'

export const Hero = () => {
  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6"
      aria-label="Hero Section"
    >
      <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-700 leading-tight mb-2">
        Harry K
      </h1>
      <h2 className="text-xl sm:text-2xl font-medium text-gray-800 mb-3">
        Web Developer & Designer
      </h2>
      <p className="text-base sm:text-lg text-gray-600 max-w-lg mb-6">
        Crafting beautiful, performant web experiences with modern technologies. Let&apos;s build something amazing together!
      </p>
      <Button
        as="a"
        href="/cv.pdf"
        download
        className="inline-flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-2xl shadow-lg hover:bg-blue-800 transition font-semibold text-lg"
        aria-label="Download CV"
      >
        <Sparkles size={20} />
        Download CV
      </Button>
    </section>
  )
}