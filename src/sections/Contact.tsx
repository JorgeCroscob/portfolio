import { profile } from "../data/profile";

export default function Contact() {
  const { email, github, linkedin } = profile.contact;

  return (
    <section className="section" id="contato">
      <h2 className="section-title">Contato</h2>
      <p className="contact-intro">
        Quer conversar sobre uma vaga, estágio ou projeto? Me chama:
      </p>
      <div className="contact-links">
        <a className="btn btn-primary" href={`mailto:${email}`}>
          {email}
        </a>
        <a className="btn btn-ghost" href={github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="btn btn-ghost" href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}
