const groups = [
  { label: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'React Native (Expo)', 'MobX, Zustand, Redux', 'Tailwind, Radix UI'] },
  { label: 'Backend', items: ['Node and Express', 'MongoDB and Mongoose', 'REST API design', 'Socket.io', 'Bull and Redis queues', 'Role-based access control'] },
  { label: 'Integrations', items: ['Stripe and Stripe Connect', 'Twilio SMS', 'Gmail OAuth, SendGrid', 'DocuSign, Zoho Sign', 'Google Maps', 'Claude API, RAG'] },
  { label: 'Infrastructure', items: ['AWS EC2, S3, CloudFront', 'Nginx and PM2', 'Vercel', 'MongoDB Atlas', 'App Store and Play releases', 'Domains and DNS'] },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="label">04 / Capabilities</span>
          <h2>What I work with</h2>
        </div>
        <div className="caps">
          {groups.map((group) => (
            <div key={group.label} data-reveal>
              <span className="label">{group.label}</span>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
