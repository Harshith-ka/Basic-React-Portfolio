import { useState } from 'react'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Mail, Send } from 'lucide-react'

interface ContactFormState {
  name: string
  email: string
  message: string
}

export const Contact = () => {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>("")
  const [success, setSuccess] = useState<string>("")
  const submitContactMessage = useMutation(api.contact_messages.submitContactMessage_age)

  const validate = (): string | null => {
    if (!form.name.trim()) return "Name is required."
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      return "Please enter a valid email address."
    if (!form.message.trim()) return "Message is required."
    return null
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    const validation = validate()
    if (validation) {
      setError(validation)
      return
    }
    setLoading(true)
    try {
      await submitContactMessage(form)
      setSuccess("Your message has been sent! Thank you.")
      setForm({ name: "", email: "", message: "" })
    } catch {
      setError("Something went wrong. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" aria-label="Contact Me Section">
      <Card className="bg-white/70 shadow-lg p-8 rounded-3xl max-w-xl mx-auto">
        <h3 className="font-bold text-2xl mb-4 text-blue-700 flex items-center gap-2">
          <Mail size={22} /> Contact Me
        </h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <Input
            label="Name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
            autoComplete="name"
            placeholder="Your name"
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
          <label className="font-medium text-gray-700">
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              placeholder="Your message"
              rows={4}
              className="mt-1 block w-full rounded-xl border border-gray-300 p-3 text-gray-900 bg-white/80 shadow focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 resize-none transition"
              aria-label="Message"
              maxLength={500}
            />
          </label>
          {error && (
            <div className="text-red-600 text-sm bg-red-50 px-3 py-2 rounded-xl">{error}</div>
          )}
          {success && (
            <div className="text-green-600 text-sm bg-green-50 px-3 py-2 rounded-xl">{success}</div>
          )}
          <Button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-xl shadow hover:bg-blue-800 transition flex items-center justify-center gap-2 font-semibold"
            disabled={loading}
            aria-label="Send message"
          >
            <Send size={18} />
            {loading ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </Card>
    </section>
  )
}