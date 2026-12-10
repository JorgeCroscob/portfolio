import { profile } from "../data/profile";

export default function Certifications() {
  return (
    <section className="section" id="certificacoes">
      <h2 className="section-title">Certificações &amp; Aprendizado</h2>
      <ul className="cert-list">
        {profile.certifications.map((cert) => (
          <li key={cert.name} className="cert-item">
            <div className="cert-main">
              <span className="cert-name">{cert.name}</span>
              <span className="cert-issuer">{cert.issuer}</span>
            </div>
            <div className="cert-meta">
              <span className="cert-status">{cert.status}</span>
              <span className="cert-year">{cert.year}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
