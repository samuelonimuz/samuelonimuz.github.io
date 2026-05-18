import { profile, projects, education, languages } from '../../data/portfolio'

export default function ResumeWindow() {
  return (
    <div
      style={{
        fontFamily: 'var(--font-geneva)',
        fontSize: 16,
        lineHeight: 1.45,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 8 }}>
        <div style={{ fontFamily: 'var(--font-chicago)', fontSize: 18 }}>
          {profile.name}
        </div>
        <div>
          {profile.phone} · {profile.email}
        </div>
        <div>
          <a href={profile.github} target="_blank" rel="noreferrer">
            {profile.github.replace('https://', '')}
          </a>
          {' · '}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <hr style={{ borderTop: '1px solid #000', borderBottom: 0 }} />

      <div className="section-h" style={{ fontFamily: 'var(--font-chicago)' }}>
        Skills
      </div>
      <div>Java (Spring Boot), C# / .NET, TypeScript, Kotlin, Vue.js, React</div>
      <div>Kubernetes, OpenShift, Terraform, Ansible, Docker, ArgoCD, Azure</div>
      <div>MySQL, PostgreSQL, SQL Server, MongoDB, Redis, Neo4J</div>

      <div className="section-h" style={{ fontFamily: 'var(--font-chicago)' }}>
        Internship
      </div>
      <div>
        <strong>Federal Pension Service (SFPD)</strong> · Brussels, BE · Feb 2023 — present
        <div style={{ fontStyle: 'italic' }}>Core Infrastructure team — DevOps Intern</div>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          <li>Contributed to the internal Backstage-based developer platform.</li>
          <li>Terraform IaC deploying an Azure Red Hat OpenShift cluster.</li>
          <li>ArgoCD + Kustomize setup to automate OpenShift deployments.</li>
          <li>Integrated infra automation with CI/CD and version control.</li>
        </ul>
      </div>

      <div className="section-h" style={{ fontFamily: 'var(--font-chicago)' }}>
        Projects
      </div>
      {projects.map((p) => (
        <div key={p.title} style={{ marginBottom: 8 }}>
          <strong>{p.title}</strong> · {p.period}
          <div>{p.summary}</div>
        </div>
      ))}

      <div className="section-h" style={{ fontFamily: 'var(--font-chicago)' }}>
        Education
      </div>
      <div>
        <strong>{education.school}</strong> · {education.city} · {education.period}
        <div style={{ fontStyle: 'italic' }}>{education.degree}</div>
      </div>

      <div className="section-h" style={{ fontFamily: 'var(--font-chicago)' }}>
        Languages
      </div>
      <div>{languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</div>
    </div>
  )
}
