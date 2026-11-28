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
      'Led delivery on five client platforms, including the six-app delivery system running in Canada and Australia. Owned architecture, deployment and releases.',
  },
  {
    period: 'Jan 2022 to Sep 2024',
    company: 'Nagarro',
    role: 'Software Engineer',
    description:
      'Built logistics, inventory and CRM systems for enterprise clients, including an automotive CRM that ties together eight external APIs.',
  },
  {
    period: '2021 to 2022',
    company: 'Independent',
    role: 'Developer and consultant',
    description: "Built and rescued sites for direct clients. Cut one live site's load time from 38 seconds to 5.",
  },
]
