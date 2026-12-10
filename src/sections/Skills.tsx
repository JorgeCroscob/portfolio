import { profile } from "../data/profile";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <h2 className="section-title">Habilidades</h2>
      <div className="skills-grid">
        {profile.skillGroups.map((group) => (
          <div key={group.title} className="skill-card">
            <h3 className="skill-card-title">{group.title}</h3>
            <ul className="skill-chips">
              {group.items.map((item) => (
                <li key={item} className="chip">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
