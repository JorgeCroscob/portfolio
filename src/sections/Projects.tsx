import { useEffect, useState } from "react";
import { profile } from "../data/profile";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
};

export default function Projects() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=updated`
    )
      .then((r) => {
        if (!r.ok) throw new Error("GitHub API error");
        return r.json();
      })
      .then((data: Repo[]) => {
        const top = data
          .filter((r) => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6);
        setRepos(top);
      })
      .catch(() => setFailed(true));
  }, []);

  // Enquanto carrega ou se a API falhar, mostra a lista estática do profile.ts
  const useFallback = failed || repos === null || repos.length === 0;

  const items = useFallback
    ? profile.projects.map((p) => ({
        key: p.name,
        name: p.name,
        description: p.description,
        link: p.link,
        tags: p.tags,
      }))
    : repos!.map((repo) => ({
        key: String(repo.id),
        name: repo.name,
        description: repo.description ?? "Sem descrição.",
        link: repo.html_url,
        tags: [
          ...(repo.language ? [repo.language] : []),
          ...(repo.stargazers_count > 0 ? [`★ ${repo.stargazers_count}`] : []),
        ],
      }));

  return (
    <section className="section" id="projetos">
      <h2 className="section-title">Projetos</h2>
      <div className="projects-grid">
        {items.map((item) => (
          <a
            key={item.key}
            className="project-card"
            href={item.link}
            target="_blank"
            rel="noreferrer"
          >
            <h3 className="project-name">{item.name}</h3>
            <p className="project-desc">{item.description}</p>
            <ul className="project-tags">
              {item.tags.map((tag) => (
                <li key={tag} className="tag">{tag}</li>
              ))}
            </ul>
          </a>
        ))}
      </div>
    </section>
  );
}
