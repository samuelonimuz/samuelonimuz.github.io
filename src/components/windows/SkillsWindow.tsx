import { skills } from '../../data/portfolio'

export default function SkillsWindow() {
  return (
    <>
      <div style={{ fontSize: 11, marginBottom: 10, color: '#444' }}>
        Self-rated · honest, not optimistic.
      </div>
      {skills.map((cat) => (
        <div className="skills-cat" key={cat.name}>
          <div className="section-h">{cat.name}</div>
          {cat.items.map((s) => (
            <div className="skill-bar-row" key={s.label}>
              <div>{s.label}</div>
              <div className="skill-bar">
                <div
                  className="skill-bar-fill"
                  style={{ ['--w' as never]: `${s.level}%` }}
                />
              </div>
              <div className="skill-bar-val">{s.level}</div>
            </div>
          ))}
        </div>
      ))}
    </>
  )
}
