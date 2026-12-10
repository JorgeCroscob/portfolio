import { profile } from "../data/profile";

export default function About() {
  return (
    <section className="section" id="sobre">
      <h2 className="section-title">Sobre mim</h2>
      <div className="about-text">
        {profile.about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
