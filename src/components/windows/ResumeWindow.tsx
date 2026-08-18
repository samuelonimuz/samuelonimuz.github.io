import { profile, projects, education, languages, images } from '../../data/portfolio'

export default function ResumeWindow() {
  return (
    <div className="resume">
      <div className="resume-head">
        <div className="resume-name">{profile.name}</div>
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
        {profile.cv && (
          <a className="post-link" href={profile.cv} download>
            ↓ Download as PDF
          </a>
        )}
      </div>

      <hr className="resume-rule" />

      <div className="section-h">Skills</div>
      <div>Java (Spring Boot), C# / .NET, TypeScript, Kotlin, Vue.js, React</div>
      <div>Kubernetes, OpenShift, Terraform, Ansible, Docker, ArgoCD, Azure</div>
      <div>MySQL, PostgreSQL, SQL Server, MongoDB, Redis, Neo4J</div>

      <div className="section-h">Internship</div>
      <div>
        <strong>Federal Pension Service (SFPD)</strong> · Brussels, BE · Feb 2026 — May 2026
        <div className="resume-role">Core Infrastructure team — DevOps Intern</div>
        <ul className="resume-list">
          <li>Contributed to the internal Backstage-based developer platform.</li>
          <li>Terraform IaC deploying an Azure Red Hat OpenShift cluster.</li>
          <li>ArgoCD + Kustomize setup to automate OpenShift deployments.</li>
          <li>Integrated infra automation with CI/CD and version control.</li>
        </ul>
      </div>

      <div className="section-h">Projects</div>
      {projects.map((p) => (
        <div key={p.title} className="resume-item">
          <strong>{p.title}</strong> · {p.period}
          <div>{p.summary}</div>
        </div>
      ))}

      <div className="section-h">Education</div>
      <div>
        <strong>{education.school}</strong> · {education.city} · {education.period}
        <div className="resume-role">{education.degree}</div>
      </div>

      <div className="section-h">Languages</div>
      <div>{languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</div>

      {images.resume && (
        <img className="photo-img photo-img--photo" src={images.resume} alt="" />
      )}
    </div>
  )
}
