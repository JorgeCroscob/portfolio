import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <p className="hero-greeting">Olá, eu sou</p>
      <h1 className="hero-name">{profile.name}</h1>
      <p className="hero-role">{profile.role}</p>
      <p className="hero-location">{profile.location}</p>
      <div className="hero-cta">
        <a href="#projetos" className="btn btn-primary">Ver projetos</a>
        <a href="#contato" className="btn btn-ghost">Contato</a>
      </div>
    </section>
  );
}
