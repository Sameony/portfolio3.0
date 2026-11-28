export interface ExperienceEntry {
  period: string
  company: string
  role: string
  description: string
}

export const experience: ExperienceEntry[] = [
  {
    period: 'Sep 2024 to Aug 2026',
    company: 'The IT Cart',
    role: 'Lead Software Engineer',
    description:
      'Led a team of 6 across client products, handling client calls, architecture, code review and deployment. Shipped the six-app delivery platform live in Canada and the AI wellness app.',
  },
  {
    period: '2024 to 2026',
    company: 'Part-time, alongside The IT Cart',
    role: 'Freelance Full-Stack Engineer',
    description:
      'Built the systems behind Shelfwise, Maple & Mill and Northline for direct clients, plus a Next.js site and CMS for an architecture and design consultancy.',
  },
  {
    period: 'Jan 2022 to Sep 2024',
    company: 'Nagarro',
    role: 'Engineer',
    description:
      'Built an automotive CRM connected to Twilio, Gmail, Zoho Sign and vehicle data APIs, and React interfaces for internal generative AI tools.',
  },
]
